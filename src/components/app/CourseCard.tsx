import type { Course } from "@/lib/studentData";

/**
 * A course as a strip of weeks rather than a percentage. The holes are the
 * point: a missing week is something the student can still act on (upload a
 * classmate's recording), which a progress bar hides.
 */
export function CourseCard({ course }: { course: Course }) {
  const weeks = Array.from({ length: course.plannedLectures }, (_, index) => {
    return index < course.capturedLectures;
  });
  const missing = course.plannedLectures - course.capturedLectures;

  return (
    <a
      href={`/app/course/${course.id}`}
      className="group flex flex-col rounded-2xl border border-rule bg-interface p-5 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_14px_34px_-24px_rgb(23_25_21/45%)]"
    >
      <h3 className="font-display text-lg font-bold leading-snug text-ink [text-wrap:balance] group-hover:text-accent">
        {course.name}
      </h3>
      <p className="mt-1 text-sm text-ink-soft">{course.lecturer}</p>

      <div
        className="mt-5 flex flex-wrap gap-1"
        role="img"
        aria-label={`${course.capturedLectures} מתוך ${course.plannedLectures} הרצאות הוקלטו`}
      >
        {weeks.map((captured, index) => (
          <span
            key={index}
            className={`h-2 w-4 rounded-full ${
              captured ? "bg-accent" : "border border-dashed border-rule"
            }`}
          />
        ))}
      </div>

      <p className="mt-4 text-sm text-ink-soft">
        <span className="font-semibold text-ink">
          {course.capturedLectures}/{course.plannedLectures}
        </span>{" "}
        הרצאות
        {missing > 0 ? (
          <>
            {" · "}
            <span className="text-ink">חסרות {missing}</span>
          </>
        ) : (
          <>
            {" · "}
            <span className="text-ink">הקורס שלם</span>
          </>
        )}
      </p>
    </a>
  );
}
