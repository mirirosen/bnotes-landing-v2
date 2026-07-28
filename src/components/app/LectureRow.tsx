import type { Course, Lecture, LectureStatus } from "@/lib/studentData";
import { formatRecordedAt } from "@/lib/studentData";

const STATUS_LABEL: Record<LectureStatus, string> = {
  ready: "מוכן",
  processing: "בעיבוד",
  "needs-review": "כדאי לעבור עליו",
};

const STATUS_STYLE: Record<LectureStatus, string> = {
  ready: "bg-accent/10 text-accent",
  processing: "bg-digital/25 text-ink-soft",
  "needs-review": "bg-marker/25 text-ink",
};

/**
 * One captured lecture. The share action is deliberately prominent: sharing a
 * summary into the course group is how classmates meet B Notes, and the link
 * it produces is cohort-scoped — unlisted and revocable — never a public page.
 */
export function LectureRow({
  lecture,
  course,
}: {
  lecture: Lecture;
  course?: Course;
}) {
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-rule py-4 last:border-b-0">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={`/app/lecture/${lecture.id}`}
            className="font-display text-lg font-bold leading-snug text-ink underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:text-accent hover:decoration-rule"
          >
            {lecture.title}
          </a>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLE[lecture.status]}`}
          >
            {STATUS_LABEL[lecture.status]}
          </span>
        </div>
        <p className="mt-1 text-sm text-ink-soft">
          {course ? `${course.name} · ` : ""}
          {formatRecordedAt(lecture.recordedAt)} · {lecture.durationMin} דק׳
          {lecture.openQuestions > 0
            ? ` · ${lecture.openQuestions} שאלות פתוחות`
            : ""}
        </p>
      </div>

      <div className="flex items-center gap-3">
        {lecture.shareToken ? (
          <span className="text-sm text-ink-soft">שותף לקבוצת הקורס</span>
        ) : null}
        <a
          href={`/app/lecture/${lecture.id}/share`}
          className="min-h-11 inline-flex items-center rounded-xl border border-rule px-4 text-sm font-semibold text-ink transition-colors hover:border-accent/50 hover:text-accent"
        >
          {lecture.shareToken ? "העתקת הקישור" : "שיתוף עם הקורס"}
        </a>
      </div>
    </li>
  );
}
