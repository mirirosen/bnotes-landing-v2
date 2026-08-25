import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { UploadDropzone } from "@/components/app/UploadDropzone";

export const metadata: Metadata = {
  title: "העלאת הקלטה — B Notes",
  description: "יש לך כבר הקלטה של הרצאה? העלי אותה וקבלי סיכום מסודר.",
  robots: { index: false, follow: false },
};

/**
 * The upload path exists for two reasons the research made unavoidable:
 *
 * 1. A student who installs on Tuesday may have no lecture until Thursday —
 *    past the point where most new users decide the product isn't for them.
 *    Uploading a recording she already has collapses that wait to minutes.
 *
 * 2. The real objection is never "does Hebrew work" in the abstract, it is
 *    "does it work on MY lecturer, who talks fast and drops English terms".
 *    A canned demo cannot answer that. Her own worst-case audio can.
 */
export default function UploadPage() {
  return (
    <div className="flex min-h-full flex-col bg-paper">
      <header className="border-b border-rule bg-paper-deep/60">
        <Container>
          <div className="flex h-20 items-center justify-between gap-4">
            <Link href="/" aria-label="B Notes — לדף הבית">
              <Logo />
            </Link>
            <a
              href="/app"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-ink underline decoration-rule decoration-2 underline-offset-4 transition-colors hover:text-accent"
            >
              חזרה לאזור האישי
            </a>
          </div>
        </Container>
      </header>

      <main id="main" className="flex-1 py-10 sm:py-14">
        <Container>
          <div className="mx-auto max-w-2xl">
            <h1 className="font-display text-3xl font-bold leading-tight text-ink [text-wrap:balance] sm:text-4xl">
              יש לך כבר הקלטה?
            </h1>
            <p className="mt-3 text-lg leading-relaxed text-ink-soft">
              לא צריך לחכות להרצאה הבאה. העלי הקלטה מהטלפון או מהמחשב — קובץ
              אודיו או וידאו — ותקבלי את אותו סיכום מסודר, מחולק לנושאים ומקושר
              לדקות.
            </p>

            {/* FreeDailyCheck — docs/free-daily-check-spec.md. The meter
                stays honest: until GET /api/upload/quota ships, we state
                the terms and never fake a counter. */}
            <div className="mt-8 rounded-2xl border border-rule bg-interface p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-accent px-3 py-1 text-sm font-bold text-paper">
                  3 שעות ניסוי חינם
                </span>
                <span className="text-sm font-semibold text-ink">
                  שלוש שעות תמלול — בלי תשלום ובלי כרטיס אשראי
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                רוצה לוודא שהתמלול עומד במרצה שלך — זו שמדברת מהר וזורקת
                מונחים באנגלית? העלי הקלטה משלך ובדקי בעצמך. יש לך 3 שעות ניסוי — למשתמשות מחוברות עם כתובת מייל מאומתת. כשהן נגמרות, ממשיכים מהארנק — בלי הפתעות ובלי חסימה באמצע קובץ.
              </p>
            </div>

            <div className="mt-6">
              <UploadDropzone />
            </div>

            <ul className="mt-8 space-y-3 text-sm text-ink-soft">
              <li className="flex gap-2">
                <span aria-hidden className="text-accent">
                  ✓
                </span>
                נתמכים: m4a, mp3, wav, mp4, mov — עד 3 שעות להקלטה.
              </li>
              <li className="flex gap-2">
                <span aria-hidden className="text-accent">
                  ✓
                </span>
                העיבוד לוקח בערך דקה לכל שעת הקלטה. נודיע לך כשזה מוכן.
              </li>
              <li className="flex gap-2">
                <span aria-hidden className="text-accent">
                  ✓
                </span>
                האודיו מעובד ואינו נשמר בשרתים שלנו.
              </li>
            </ul>
          </div>
        </Container>
      </main>
    </div>
  );
}
