import type { Course, Lecture } from "@/lib/studentData";
import { formatRecordedAt } from "@/lib/studentData";

/**
 * The return trigger. An unanswered question from the last lecture is a real
 * open loop — the student left something unfinished — so it earns the top of
 * the page. Three questions, never more: past that it reads as homework.
 */
export function OpenLoopCard({
  lecture,
  course,
}: {
  lecture: Lecture;
  course?: Course;
}) {
  return (
    <section
      aria-labelledby="open-loop-heading"
      className="relative overflow-hidden rounded-2xl border border-rule bg-interface p-6 shadow-[0_1px_0_rgb(23_25_21/4%),0_18px_40px_-28px_rgb(23_25_21/35%)] sm:p-8"
    >
      {/* The marker stripe — the one warm accent on the page, borrowed from
          the highlighter language of the site. */}
      <span
        aria-hidden
        className="absolute inset-y-0 start-0 w-1.5 bg-marker"
      />

      <p className="text-sm font-semibold tracking-wide text-accent">
        ממתין לך מההרצאה האחרונה
      </p>

      <h2
        id="open-loop-heading"
        className="font-display mt-3 text-2xl font-bold leading-tight text-ink [text-wrap:balance] sm:text-3xl"
      >
        {lecture.title}
      </h2>

      <p className="mt-2 text-ink-soft">
        {course ? `${course.name} · ` : ""}
        {formatRecordedAt(lecture.recordedAt)}
      </p>

      <p className="mt-5 text-lg leading-relaxed text-ink">
        נשארו{" "}
        <strong className="font-bold">
          {lecture.openQuestions} שאלות פתוחות
        </strong>{" "}
        מההרצאה הזאת. עונים עליהן בשלוש דקות — וזה מה שיישאר לך לפני המבחן.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={`/app/lecture/${lecture.id}`}
          className="btn-shine inline-flex min-h-11 items-center justify-center rounded-xl border border-[#9dc2d6]/25 bg-gradient-to-b from-[#2e618e] to-[#1e4266] px-6 py-2.5 text-base font-semibold text-interface shadow-[0_6px_22px_rgb(36_79_118/38%)] transition-[background-color,box-shadow,transform] duration-200 hover:from-[#356c9c] hover:to-[#245078] active:scale-[0.98]"
        >
          המשך מאיפה שהפסקת
        </a>
        <a
          href={`/app/lecture/${lecture.id}#summary`}
          className="min-h-11 text-base font-semibold text-ink underline decoration-rule decoration-2 underline-offset-4 transition-colors hover:text-accent"
        >
          רק לקרוא את הסיכום
        </a>
      </div>
    </section>
  );
}
