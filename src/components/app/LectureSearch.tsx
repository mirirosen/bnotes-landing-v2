"use client";

import { useRef, useState } from "react";
import {
  formatTimecode,
  searchLectures,
  type SearchResponse,
} from "@/lib/searchData";

/**
 * Search across everything the student has recorded.
 *
 * Three decisions worth knowing:
 *
 * • SEARCH ON SUBMIT, NOT ON KEYSTROKE. Every query costs an embedding call,
 *   so search-as-you-type makes the bill scale with typing speed for no gain
 *   on a corpus this size.
 *
 * • RESULTS ARE GROUPED BY LECTURE by the server. Chunks overlap on purpose,
 *   so an ungrouped list shows the same sentence three times and buries the
 *   answer under six near-identical windows from one lecture.
 *
 * • TWO DIFFERENT EMPTY STATES. "You haven't recorded anything yet" and
 *   "nothing matched that" are different situations, and showing the second
 *   to a brand-new student makes a working product look broken.
 */

// Hebrew inflects for one, so a bare count reads as broken machine text —
// "1 רגעים" is the kind of thing that makes a product feel translated. The
// ב־ carries a maqaf before a numeral and attaches directly to a word, so the
// preposition lives inside the helper rather than in the JSX.
const moments = (n: number) => (n === 1 ? "רגע אחד" : `${n} רגעים`);
const inLectures = (n: number) => (n === 1 ? "בהרצאה אחת" : `ב־${n} הרצאות`);

export function LectureSearch() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<SearchResponse | null>(null);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function run(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed || busy) return;
    setBusy(true);
    try {
      setResult(await searchLectures(trimmed));
    } finally {
      setBusy(false);
    }
  }

  function clear() {
    setQuery("");
    setResult(null);
    inputRef.current?.focus();
  }

  return (
    <section aria-labelledby="search-heading">
      <h2
        id="search-heading"
        className="font-display text-2xl font-bold text-ink"
      >
        חיפוש בכל הסמסטר
      </h2>
      <p className="mt-2 text-ink-soft">
        שאלי משהו — למשל &quot;איפה המרצה דיבר על זיכרון עבודה&quot; — ותקבלי את
        ההרצאה ואת הרגע המדויק.
      </p>

      <form onSubmit={run} className="mt-5 flex flex-wrap gap-2">
        <label htmlFor="lecture-search" className="sr-only">
          חיפוש בהרצאות
        </label>
        <input
          id="lecture-search"
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="מה את מחפשת?"
          className="min-h-11 flex-1 rounded-xl border border-rule bg-interface px-4 text-base text-ink placeholder:text-ink-soft/70 focus-visible:border-accent"
        />
        <button
          type="submit"
          disabled={busy || !query.trim()}
          className="btn-shine inline-flex min-h-11 items-center justify-center rounded-xl border border-[#9dc2d6]/25 bg-gradient-to-b from-[#2e618e] to-[#1e4266] px-6 text-base font-semibold text-interface shadow-[0_6px_22px_rgb(36_79_118/38%)] transition-[background-color,box-shadow,transform] duration-200 hover:from-[#356c9c] hover:to-[#245078] active:scale-[0.98] disabled:opacity-50"
        >
          {busy ? "מחפשת…" : "חיפוש"}
        </button>
        {result ? (
          <button
            type="button"
            onClick={clear}
            className="min-h-11 rounded-xl border border-rule px-4 text-sm font-semibold text-ink transition-colors hover:border-accent/50 hover:text-accent"
          >
            ניקוי
          </button>
        ) : null}
      </form>

      {result ? (
        <div className="mt-6" aria-live="polite">
          {result.lectures.length === 0 ? (
            <p className="rounded-xl border border-dashed border-rule bg-interface px-4 py-6 text-center text-ink-soft">
              {result.indexed
                ? `לא נמצאו תוצאות ל“${result.query}”. אפשר לנסות מילה אחרת או מונח מההרצאה עצמה.`
                : "עוד אין הרצאות מסונכרנות לחיפוש. אחרי ההקלטה הראשונה הכול יהיה כאן."}
            </p>
          ) : (
            <>
              <p className="text-sm text-ink-soft">
                {moments(result.totalMoments)}{" "}
                {inLectures(result.lectures.length)}
              </p>

              <ul className="mt-4 flex flex-col gap-4">
                {result.lectures.map((lecture) => (
                  <li
                    key={lecture.lectureId}
                    className="rounded-2xl border border-rule bg-interface p-5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <a
                        href={`/app/lecture/${lecture.lectureId}`}
                        className="font-display text-lg font-bold text-ink underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:text-accent hover:decoration-rule"
                      >
                        {lecture.lectureTitle}
                      </a>
                      {lecture.courseName ? (
                        <span className="text-sm text-ink-soft">
                          {lecture.courseName}
                        </span>
                      ) : null}
                    </div>

                    <ul className="mt-4 flex flex-col gap-4">
                      {lecture.moments.map((moment) => (
                        <li key={moment.chunkId} className="flex gap-3">
                          {/* A chip only when the moment is genuinely
                                anchored — a false 0:00 sends the reader to
                                the wrong minute and spends the credibility
                                the timecode exists to buy. */}
                          {typeof moment.startSec === "number" ? (
                            <a
                              href={`/app/lecture/${lecture.lectureId}?t=${moment.startSec}`}
                              className="mt-0.5 h-fit shrink-0 rounded-md bg-accent/10 px-2 py-0.5 font-mono text-xs font-semibold tabular-nums text-accent transition-colors hover:bg-accent hover:text-interface"
                              aria-label={`מעבר לדקה ${formatTimecode(moment.startSec)}`}
                            >
                              {formatTimecode(moment.startSec)}
                            </a>
                          ) : (
                            <span
                              aria-hidden
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rule"
                            />
                          )}
                          <div className="min-w-0">
                            {moment.heading ? (
                              <p className="text-xs font-semibold text-accent">
                                {moment.heading}
                              </p>
                            ) : null}
                            {/* Snippets mix Hebrew, English and digits.
                                  Without plaintext bidi the Latin terms and
                                  numbers jump to the wrong end of the line. */}
                            <p
                              dir="auto"
                              style={{ unicodeBidi: "plaintext" }}
                              className="text-ink"
                            >
                              {moment.text}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>

                    {/* A link, not a toggle: the response holds back the
                          extra moments rather than shipping them, so expanding
                          in place would flip a label and reveal nothing. */}
                    {lecture.moreCount > 0 ? (
                      <a
                        href={`/app/lecture/${lecture.lectureId}`}
                        className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-ink underline decoration-rule decoration-2 underline-offset-4 transition-colors hover:text-accent"
                      >
                        {`עוד ${moments(lecture.moreCount)} בהרצאה הזאת`}
                      </a>
                    ) : null}
                  </li>
                ))}
              </ul>
            </>
          )}

          {result.isPreview ? (
            <p className="mt-4 text-xs text-ink-soft">
              תצוגה לדוגמה — נסי &quot;זיכרון&quot; או &quot;regression&quot;.
            </p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
