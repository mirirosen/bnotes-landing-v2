"use client";

import { useState } from "react";
import type { SharedSummary } from "@/lib/sharedSummary";
import { formatTimecode, summaryToPlainText } from "@/lib/sharedSummary";

type ExportKind = "word" | "pdf" | "txt" | "copy";

/**
 * Export options on the shared summary page — the same set the extension
 * offers, available to whoever opened the link.
 *
 * Why exports live on a page a classmate opened without an account: the
 * summary is the artifact that travels, and a summary you cannot keep is a
 * summary you screenshot. Letting the reader walk away with a real RTL Word
 * file is what makes the link worth forwarding in the first place.
 *
 * Text and clipboard are produced entirely in the browser, so they work with
 * no server. Word and PDF need the document builder that lives in the backend
 * (`createStructuredWordDocument` / `exportStructuredSummaryToPdf` — the same
 * code path the extension uses, so the file is byte-for-byte the familiar
 * one): `requestDocumentExport` is the single seam to wire.
 */
export function SummaryExportBar({ summary }: { summary: SharedSummary }) {
  const [busy, setBusy] = useState<ExportKind | null>(null);
  const [note, setNote] = useState<string | null>(null);

  function download(filename: string, contents: string, type: string) {
    const url = URL.createObjectURL(new Blob([contents], { type }));
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  const baseName = `${summary.courseName} — ${summary.lectureTitle}`;

  async function onExport(kind: ExportKind) {
    setNote(null);
    setBusy(kind);
    try {
      if (kind === "txt") {
        download(`${baseName}.txt`, summaryToPlainText(summary), "text/plain;charset=utf-8");
      } else if (kind === "copy") {
        await navigator.clipboard.writeText(summaryToPlainText(summary));
        setNote("הסיכום הועתק — אפשר להדביק בוורד, בדוקס או בוואטסאפ.");
      } else {
        const ok = await requestDocumentExport(summary, kind);
        if (!ok) {
          setNote(
            kind === "word"
              ? "ייצוא ל-Word יהיה זמין כאן בקרוב. בינתיים אפשר להוריד טקסט או להעתיק."
              : "ייצוא ל-PDF יהיה זמין כאן בקרוב. בינתיים אפשר להוריד טקסט או להעתיק.",
          );
        }
      }
    } catch {
      setNote("משהו השתבש. אפשר לנסות שוב או להוריד את הסיכום כטקסט.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="rounded-2xl border border-rule bg-interface p-5 sm:p-6">
      <h2 className="font-display text-xl font-bold leading-snug text-ink">
        שמירת הסיכום אצלך
      </h2>
      <p className="mt-1 text-sm text-ink-soft">
        אותם קבצים בדיוק שהתוסף מייצר — מסודרים מימין לשמאל, עם הכותרות
        והזמנים.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <ExportButton
          label="הורדה כ-Word"
          hint=".docx"
          busy={busy === "word"}
          onClick={() => onExport("word")}
          primary
        />
        <ExportButton
          label="הורדה כ-PDF"
          hint=".pdf"
          busy={busy === "pdf"}
          onClick={() => onExport("pdf")}
        />
        <ExportButton
          label="הורדה כטקסט"
          hint=".txt"
          busy={busy === "txt"}
          onClick={() => onExport("txt")}
        />
        <ExportButton
          label="העתקה"
          hint="ללוח"
          busy={busy === "copy"}
          onClick={() => onExport("copy")}
        />
      </div>

      {note ? (
        <p
          role="status"
          className="mt-3 rounded-lg bg-paper-deep/60 px-3 py-2 text-sm text-ink-soft"
        >
          {note}
        </p>
      ) : null}
    </div>
  );
}

function ExportButton({
  label,
  hint,
  busy,
  onClick,
  primary = false,
}: {
  label: string;
  hint: string;
  busy: boolean;
  onClick: () => void;
  primary?: boolean;
}) {
  const base =
    "inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98] disabled:opacity-60";
  const styles = primary
    ? "btn-shine border border-[#9dc2d6]/25 bg-gradient-to-b from-[#2e618e] to-[#1e4266] text-interface hover:from-[#356c9c] hover:to-[#245078]"
    : "border border-rule bg-paper text-ink hover:border-accent/50 hover:text-accent";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      className={`${base} ${styles}`}
    >
      {busy ? "רגע…" : label}
      <span className={primary ? "opacity-75" : "text-ink-soft"}>{hint}</span>
    </button>
  );
}

/**
 * Seam for the document builders. Returns false while unwired so the UI can
 * say so plainly rather than pretending a download happened.
 *
 * To wire: POST { token, kind } to the backend export endpoint, which runs the
 * extension's own docx/PDF builders over the stored summary and streams the
 * file back.
 */
async function requestDocumentExport(
  summary: SharedSummary,
  kind: "word" | "pdf",
): Promise<boolean> {
  void summary;
  void kind;
  return false;
}

export { formatTimecode };
