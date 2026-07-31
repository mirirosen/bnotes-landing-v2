import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { CourseCard } from "@/components/app/CourseCard";
import { LectureRow } from "@/components/app/LectureRow";
import { LectureSearch } from "@/components/app/LectureSearch";
import { OpenLoopCard } from "@/components/app/OpenLoopCard";
import { courseById, getStudentBoard, nextOpenLecture } from "@/lib/studentData";

export const metadata: Metadata = {
  title: "האזור האישי — B Notes",
  description: "ההרצאות, הקורסים והסיכומים שלך במקום אחד.",
  robots: { index: false, follow: false },
};

export default async function StudentAreaPage() {
  const board = await getStudentBoard();
  const openLecture = nextOpenLecture(board);

  return (
    <div className="flex min-h-full flex-col bg-paper">
      <header className="border-b border-rule bg-paper-deep/60">
        <Container>
          <div className="flex h-20 items-center justify-between gap-4">
            <Link href="/" aria-label="B Notes — לדף הבית">
              <Logo />
            </Link>
            <div className="flex items-center gap-4">
              <a
                href="/app/upload"
                className="hidden min-h-11 items-center text-sm font-semibold text-ink underline decoration-rule decoration-2 underline-offset-4 transition-colors hover:text-accent sm:inline-flex"
              >
                העלאת הקלטה קיימת
              </a>
              <a
                href="/app/settings"
                className="grid h-10 w-10 place-items-center rounded-full bg-accent text-interface transition-colors hover:bg-accent-hover"
                aria-label="הגדרות החשבון"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <circle cx="12" cy="8" r="3.4" stroke="currentColor" strokeWidth="1.8" />
                  <path
                    d="M4.8 20c.7-3.3 3.6-5.4 7.2-5.4s6.5 2.1 7.2 5.4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </Container>
      </header>

      <main id="main" className="flex-1 py-10 sm:py-14">
        <Container>
          {board.isPreview ? (
            <p className="mb-8 rounded-xl border border-dashed border-rule bg-interface px-4 py-3 text-sm text-ink-soft">
              זו תצוגה לדוגמה של האזור האישי. אחרי התחברות יופיעו כאן ההרצאות
              שלך.
            </p>
          ) : null}

          <h1 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
            האזור האישי
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">
            כל מה שהקלטת נמצא כאן — מסודר לפי קורס, מוכן לשיתוף עם הכיתה
            וללמידה לפני המבחן.
          </p>

          {openLecture ? (
            <div className="mt-8">
              <OpenLoopCard
                lecture={openLecture}
                course={courseById(board, openLecture.courseId)}
              />
            </div>
          ) : null}

          <div className="mt-14">
            <LectureSearch />
          </div>

          <section aria-labelledby="courses-heading" className="mt-14">
            <h2
              id="courses-heading"
              className="font-display text-2xl font-bold text-ink"
            >
              הקורסים שלי
            </h2>
            <p className="mt-2 text-ink-soft">
              המקפים המקווקווים הם שבועות שעדיין אין לך הקלטה שלהם.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {board.courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </section>

          <section aria-labelledby="lectures-heading" className="mt-14">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2
                id="lectures-heading"
                className="font-display text-2xl font-bold text-ink"
              >
                ההרצאות האחרונות
              </h2>
              <a
                href="/app/lectures"
                className="text-sm font-semibold text-ink underline decoration-rule decoration-2 underline-offset-4 transition-colors hover:text-accent"
              >
                כל ההרצאות
              </a>
            </div>
            <ul className="mt-4 rounded-2xl border border-rule bg-interface px-5 sm:px-6">
              {board.lectures.map((lecture) => (
                <LectureRow
                  key={lecture.id}
                  lecture={lecture}
                  course={courseById(board, lecture.courseId)}
                />
              ))}
            </ul>
          </section>
        </Container>
      </main>
    </div>
  );
}
