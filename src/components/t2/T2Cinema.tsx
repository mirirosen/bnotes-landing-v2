"use client";

import { useEffect, useRef, useState } from "react";
import { COPY } from "./t2-copy";

/**
 * Part 1 — the cinematic journey. Three scroll-scrubbed Kling films with
 * beat lines (short standalone sentences), a giant brand reveal between
 * act 2 and act 3, and a floating CTA. Recipe: sticky 100vh "cinema"
 * inside a tall section; scroll progress is the film's timeline.
 *
 * Loading order (optimization red lines): act-1 film + poster are the
 * critical path and load first as a blob; acts 2–3 fetch in the
 * background once act 1 is ready. Scrub films are never streamed.
 *
 * Recorded deviation from the sealed 0-eager-video budget (≈1.3MB act-1
 * blob on mount). Reduced-motion / no-JS collapse to one composed frame.
 */

const ACT_SRCS = [
  "/media/mp1/cinema-16x9.mp4",
  "/media/mp1/cinema-act2.mp4",
  "/media/mp1/cinema-act3.mp4",
];

// phase map over total progress p∈[0,1]
const VEIL_END = 0.03;
const ACTS: Array<[number, number]> = [
  [0.03, 0.26],
  [0.29, 0.52],
  [0.62, 0.84],
];
const REVEAL: [number, number] = [0.52, 0.62];
const FADE_OUT = 0.92;

export function T2Cinema() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wrap = wrapRef.current;
    if (!wrap) return;
    setEnabled(true);
    // full immersion: the site header is gone for the whole journey
    document.documentElement.classList.add("t2-in-cine");

    const videos = Array.from(
      wrap.querySelectorAll<HTMLVideoElement>("[data-cine-act]"),
    );
    const blobs: string[] = [];
    let disposed = false;

    const loadBlob = async (v: HTMLVideoElement, src: string) => {
      try {
        const res = await fetch(src);
        const url = URL.createObjectURL(await res.blob());
        if (disposed) return URL.revokeObjectURL(url);
        blobs.push(url);
        v.src = url;
        v.load();
      } catch {
        v.src = src;
      }
    };

    // critical path: act 1 first, then the rest in the background
    (async () => {
      await loadBlob(videos[0], ACT_SRCS[0]);
      const onReady = () => setReady(true);
      videos[0].addEventListener("loadeddata", onReady, { once: true });
      if (videos[0].readyState >= 2) setReady(true);
      await Promise.all(videos.slice(1).map((v, i) => loadBlob(v, ACT_SRCS[i + 1])));
    })();

    const els = {
      veil: wrap.querySelector<HTMLElement>("[data-cine-veil]"),
      beats: Array.from(wrap.querySelectorAll<HTMLElement>("[data-beat]")),
      reveal: wrap.querySelector<HTMLElement>("[data-cine-reveal]"),
      cta: wrap.querySelector<HTMLElement>("[data-cine-cta]"),
      screen: wrap.querySelector<HTMLElement>("[data-cine-screen]"),
    };

    const win = (p: number, a: number, b: number, fade = 0.03) => {
      if (p < a || p > b) return 0;
      if (p < a + fade) return (p - a) / fade;
      if (p > b - fade) return (b - p) / fade;
      return 1;
    };

    // beat windows: evenly split inside each act span (5% margins)
    const beatWins: Array<[number, number]> = [];
    COPY.acts.forEach((act, ai) => {
      const [a, b] = ACTS[ai];
      const span = b - a;
      const n = act.beats.length;
      act.beats.forEach((_, bi) => {
        const s = a + span * (0.05 + (0.9 * bi) / n);
        const e = a + span * (0.05 + (0.9 * (bi + 1)) / n) - span * 0.02;
        beatWins.push([s, e]);
      });
    });

    const lastT = [-1, -1, -1];
    // deterministic progress override for design review: /t2?cine=0.45
    const forced = new URLSearchParams(location.search).get("cine");
    const forcedP = forced === null ? null : Math.min(1, Math.max(0, Number(forced)));

    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      let p: number;
      if (forcedP !== null) {
        p = forcedP;
      } else {
        const r = wrap.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        if (total <= 0) return;
        p = Math.min(1, Math.max(0, -r.top / total));
      }

      if (els.veil) {
        els.veil.style.opacity = String(p < VEIL_END ? 1 - p / VEIL_END : 0);
        els.veil.style.pointerEvents = p < VEIL_END ? "auto" : "none";
      }

      videos.forEach((v, i) => {
        const [a, b] = ACTS[i];
        const on = p >= a - 0.03 && p <= b + 0.03;
        const dim = i === 1 && p > REVEAL[0] ? 0.22 : 1;
        v.style.opacity = String(on ? dim * win(p, a - 0.03, b + 0.03, 0.03) : 0);
        if (on && v.duration) {
          const sp = Math.min(1, Math.max(0, (p - a) / (b - a)));
          const t = sp * (v.duration - 0.05);
          if (Math.abs(t - lastT[i]) > 0.034) {
            lastT[i] = t;
            v.currentTime = t;
          }
        }
      });

      els.beats.forEach((el, i) => {
        const w = beatWins[i];
        if (!w) return;
        const o = win(p, w[0], w[1]);
        el.style.opacity = String(o);
        el.style.transform = `translateY(${(1 - o) * 14}px)`;
      });

      if (els.reveal) {
        const o = win(p, REVEAL[0], REVEAL[1], 0.02);
        els.reveal.style.opacity = String(o);
        const s = 0.7 + Math.min(1, (p - REVEAL[0]) / (REVEAL[1] - REVEAL[0])) * 0.45;
        els.reveal.style.transform = `scale(${Math.max(0.7, s)})`;
      }

      const exit = wrap.querySelector<HTMLElement>("[data-cine-exit]");
      if (exit) {
        const o = p > 0.885 ? Math.min(1, (p - 0.885) / 0.045) : 0;
        exit.style.opacity = String(o);
        exit.style.pointerEvents = o > 0.5 ? "auto" : "none";
        exit.setAttribute("aria-hidden", String(o < 0.5));
        const ev = exit.querySelector<HTMLVideoElement>("[data-exit-video]");
        if (ev && o > 0.4 && ev.paused) void ev.play().catch(() => {});
      }

      if (els.cta) els.cta.classList.toggle("is-on", p > 0.56 && p < 0.84);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      document.documentElement.classList.remove("t2-in-cine");
      cancelAnimationFrame(raf);
      blobs.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  return (
    <div
      className={`t2-cine${enabled ? " is-enabled" : ""}${ready ? " is-ready" : ""}`}
      ref={wrapRef}
      aria-label="המסע: מהבלגן של ההרצאה אל ציר הזמן"
    >
      {/* jump target: lands the scroll at the doorway (p≈0.97) */}
      <div id="door" aria-hidden="true" style={{ position: "absolute", insetBlockEnd: "36vh" }} />
      <div className="t2-cine-screen" data-cine-screen>
        {/* composed static frame — the no-JS / reduced-motion experience */}
        <img
          className="t2-cine-poster"
          src="/media/mp1/cinema-poster.jpg"
          alt=""
          width={960}
          height={540}
        />
        {ACT_SRCS.map((_, i) => (
          <video
            key={i}
            data-cine-act={i}
            className="t2-cine-video"
            muted
            playsInline
            preload="none"
            aria-hidden="true"
          />
        ))}
        <div className="t2-cine-grade" aria-hidden="true" />

        <div className="t2-cine-veil" data-cine-veil>
          <p className="t2-cine-cat">{COPY.veil_category}</p>
          <p>{COPY.cinema_hint}</p>
          <a className="t2-cine-skip" href="#door">{COPY.veil_skip}</a>
        </div>

        {COPY.acts.flatMap((act, ai) =>
          act.beats.map((line, bi) => (
            <p className="t2-cine-line" data-beat key={`${ai}-${bi}`}>
              {line}
            </p>
          )),
        )}

        <div className="t2-cine-peak" data-cine-reveal aria-hidden="true">
          <p className="t2-cine-peak-main">{COPY.reveal_main}</p>
          <p className="t2-cine-peak-sub">{COPY.reveal_sub}</p>
        </div>

        <a className="t2-cine-cta" data-cine-cta href="#door">
          {COPY.cinema_cta}
        </a>

        {/* the doorway: the film's own stone arch opens onto the sea of
            light — full screen, plays once and rests on the horizon. */}
        <div className="t2-cine-exit" data-cine-exit aria-hidden="true">
          <video
            className="t2-cine-exit-bg"
            data-exit-video
            src="/media/mp1/cinema-act4.mp4"
            muted
            playsInline
            preload="none"
          />
          <div className="t2-cine-exit-content">
            <h2>היציאה מהבלגן מתחילה כאן</h2>
            <div className="t2-cine-exit-row">
              <a
                className="t2-cta-primary"
                href="https://chromewebstore.google.com/detail/b-notes/djdmbmibfjjmgoacidjlnholckcaplli"
                data-cws
              >
                התקיני את B Notes
              </a>
              <a className="t2-cine-exit-alt" href="/app">
                או התחילי באזור האישי — 3 שעות ניסוי חינם ←
              </a>
            </div>
          </div>
        </div>

        <button
          className="t2-cine-sound"
          type="button"
          aria-pressed="false"
          onClick={(e) => {
            const btn = e.currentTarget;
            let a = (btn as unknown as { _a?: HTMLAudioElement })._a;
            if (!a) {
              a = new Audio("/media/mp1/journey-loop.mp3");
              a.loop = true;
              a.volume = 0.45;
              (btn as unknown as { _a?: HTMLAudioElement })._a = a;
            }
            const on = a.paused;
            if (on) void a.play();
            else a.pause();
            btn.setAttribute("aria-pressed", String(on));
            btn.textContent = on ? "צליל · פועל" : "צליל";
          }}
        >
          צליל
        </button>
      </div>
    </div>
  );
}
