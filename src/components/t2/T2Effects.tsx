"use client";

import { useEffect } from "react";

// MeasurementSpec v3 vocabulary only (enums; no free text, no PII).
// Transport lands with the M0 CORS lane; until then events queue locally.
type T2Event =
  | "scene_completed"
  | "signature_moment_completed"
  | "proof_interaction"
  | "proof_completed"
  | "install_info_opened"
  | "chrome_store_click"
  | "mobile_handoff"
  | "share_initiated";

declare global {
  interface Window {
    __t2q?: Array<{ e: T2Event; p?: Record<string, string> }>;
  }
}

export function track(e: T2Event, p?: Record<string, string>) {
  (window.__t2q ??= []).push({ e, p });
}

/**
 * Progressive enhancement layer — the page is fully readable with JS off
 * (scenes render composed static frames). This component only adds:
 * scene activation (IO), the SM-1 lock choreography, proof Q&A wiring,
 * share handlers, and the desktop-CTA tri-state handshake stub.
 */
export function T2Effects() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".t2");
    if (!root) return;
    root.classList.add("t2-fx");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // --- scene activation -------------------------------------------------
    const scenes = Array.from(root.querySelectorAll<HTMLElement>(".t2-scene"));
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          en.target.classList.add("is-on");
          const id = (en.target as HTMLElement).dataset.scene;
          if (id && !seen.has(id)) {
            seen.add(id);
            track("scene_completed", { scene: id });
          }
        }
      },
      { threshold: 0.35 },
    );
    scenes.forEach((s) => io.observe(s));

    // --- SM-1 choreography: chaos → locked → carded -----------------------
    const sm1 = root.querySelector<HTMLElement>(".t2-sm1-stage");
    let sm1Done = false;
    const sm1Io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!sm1 || !en.isIntersecting) continue;
          const step = (en.target as HTMLElement).dataset.sm1;
          if (reduced) return; // composed static frame is the experience
          if (step === "lock") sm1.classList.add("is-locked");
          if (step === "card") {
            sm1.classList.add("is-carded");
            if (!sm1Done) {
              sm1Done = true;
              track("signature_moment_completed");
            }
          }
        }
      },
      { threshold: 0.6 },
    );
    root
      .querySelectorAll<HTMLElement>("[data-sm1]")
      .forEach((el) => sm1Io.observe(el));

    // --- proof: question chips → answer → citation jump -------------------
    const chips = Array.from(
      root.querySelectorAll<HTMLButtonElement>("[data-qa]"),
    );
    const answers = Array.from(
      root.querySelectorAll<HTMLElement>("[data-answer]"),
    );
    let proofDone = false;
    const selectQA = (id: string) => {
      chips.forEach((c) =>
        c.setAttribute("aria-pressed", String(c.dataset.qa === id)),
      );
      answers.forEach((a) => {
        a.hidden = a.dataset.answer !== id;
      });
      track("proof_interaction", { question_id: id });
    };
    chips.forEach((c) =>
      c.addEventListener("click", () => selectQA(c.dataset.qa!)),
    );
    root.querySelectorAll<HTMLButtonElement>("[data-cite]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const t = btn.dataset.cite!;
        const row = root.querySelector<HTMLElement>(
          `[data-quote-t="${CSS.escape(t)}"]`,
        );
        if (!row) return;
        root
          .querySelectorAll(".t2-quote-row.is-hit")
          .forEach((r) => r.classList.remove("is-hit"));
        row.classList.add("is-hit");
        row.scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
          block: "center",
        });
        const prompt = root.querySelector<HTMLElement>("[data-proof-share]");
        if (prompt) prompt.hidden = false;
        if (!proofDone) {
          proofDone = true;
          track("proof_completed");
        }
      }),
    );

    // --- share kit --------------------------------------------------------
    const SHARE_TEXT: Record<string, string> = {
      story:
        "ראיתי משהו ששווה למי שמקליטה הרצאות — כל משפט מקבל את הרגע המדויק שלו: https://bnotes.ai/t2?ctx=story#signature",
      proof:
        "תראי את זה — שואלים שאלה על הרצאה ומקבלים תשובה עם ציטוט שקופץ לרגע המדויק: https://bnotes.ai/t2?ctx=proof#proof",
      insight:
        "הבלגן נהיה חומר — B Notes מבית B You: https://bnotes.ai/t2?ctx=insight",
      self: "להמשיך מהמחשב: התקנת B Notes ל-Chrome — https://bnotes.ai/t2?ctx=self#install",
    };
    root.querySelectorAll<HTMLButtonElement>("[data-share]").forEach((btn) =>
      btn.addEventListener("click", async () => {
        const surface = btn.dataset.share!;
        const text = SHARE_TEXT[surface] ?? SHARE_TEXT.insight;
        track("share_initiated", { surface, method: "auto" });
        if (navigator.share) {
          try {
            await navigator.share({ text });
            return;
          } catch {
            /* user closed the sheet — fall through to wa.me */
          }
        }
        window.open(
          `https://wa.me/?text=${encodeURIComponent(text)}`,
          "_blank",
          "noopener",
        );
      }),
    );
    root.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((btn) =>
      btn.addEventListener("click", async () => {
        track("mobile_handoff", { method: "copy" });
        await navigator.clipboard.writeText("https://bnotes.ai/t2?ctx=self");
        btn.textContent = "הקישור הועתק ✓";
      }),
    );

    // --- share film: gesture-gated load (0 bytes before tap) --------------
    const play = root.querySelector<HTMLButtonElement>("[data-film-play]");
    play?.addEventListener("click", () => {
      const film = play.closest(".t2-film");
      if (!film) return;
      const video = document.createElement("video");
      video.src = "/media/mp1/mp1-web-16x9.mp4";
      video.controls = true;
      video.autoplay = true;
      video.className = "t2-film-poster";
      video.setAttribute("playsinline", "");
      film.replaceChildren(video);
      track("share_initiated", { surface: "film", method: "play" });
    });

    // --- install CTA: tri-state handshake (B1) ----------------------------
    // installed/not_installed require the externally_connectable handshake
    // (cross-repo slice, growth §7). Until it ships the predicate returns
    // "unknown" — and unknown → CTA shown, per the sealed decision.
    root.querySelectorAll<HTMLAnchorElement>("[data-cws]").forEach((a) =>
      a.addEventListener("click", () => track("chrome_store_click")),
    );
    root
      .querySelectorAll<HTMLElement>("details[data-explainer]")
      .forEach((d) =>
        d.addEventListener("toggle", () => {
          if ((d as HTMLDetailsElement).open) track("install_info_opened");
        }),
      );

    // depth parallax on decorative layers (compositor transforms only)
    let praf = 0;
    const giant = root.querySelector<HTMLElement>(".t2-stamp-giant");
    if (!reduced && giant) {
      const ptick = () => {
        praf = requestAnimationFrame(ptick);
        const r = giant.parentElement!.getBoundingClientRect();
        const v = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        giant.style.transform = `rotate(0.4deg) translateY(${(-v * 70).toFixed(1)}px)`;
      };
      praf = requestAnimationFrame(ptick);
    }

    return () => {
      io.disconnect();
      sm1Io.disconnect();
      cancelAnimationFrame(praf);
    };
  }, []);

  return null;
}
