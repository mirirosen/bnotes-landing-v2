import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { SummaryExportBar } from "@/components/app/SummaryExportBar";
import { SummaryTabs } from "@/components/app/SummaryTabs";
import {
  formatSummaryDate,
  formatTimecode,
  getSharedSummary,
} from "@/lib/sharedSummary";

// ⚠️ ARCHITECTURE NOTE — read before wiring this to real tokens.
//
// This site is `output: "export"` (static files on Firebase Hosting, no server
// runtime), so a route with arbitrary opaque tokens cannot be served from here:
// every path has to be known at build time. The route below therefore
// prerenders exactly one sample token so the design is reviewable and
// shippable; unknown tokens 404, which is the correct behaviour for a demo.
//
// The real page has to be served by something with a server, and the reason is
// specific: a link dropped into a course WhatsApp group is previewed by
// WhatsApp's crawler, and that preview card has to carry THIS lecture's course
// name and date to be worth tapping. A per-lecture Open Graph card requires
// server-side rendering per token. The natural home is the backend Next.js app
// (already running with a server on Firebase App Hosting, and already holding
// the lecture archive) — this file ports over as-is.
export async function generateStaticParams() {
  return [{ token: "k7f2wq" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ token: string }>;
}): Promise<Metadata> {
  const { token } = await params;
  const summary = await getSharedSummary(token);

  if (!summary) {
    return { robots: { index: false, follow: false, nocache: true } };
  }

  // Course-specific card: it has to answer "is this my Tuesday lecture?"
  // before anyone taps.
  const title = `${summary.lectureTitle} — ${summary.courseName}`;
  const description = `סיכום ההרצאה מ-${formatSummaryDate(summary.recordedAt)} · ${summary.lecturer} · מקושר לדקות בהקלטה.`;

  return {
    title,
    description,
    robots: { index: false, follow: false, nocache: true },
    openGraph: {
      title,
      description,
      locale: "he_IL",
      type: "article",
    },
  };
}

export default async function SharedSummaryPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const summary = await getSharedSummary(token);

  if (!summary) notFound();

  if (summary.expired) {
    return (
      <main id="main" className="flex min-h-full flex-1 items-center bg-paper py-20">
        <Container>
          <div className="mx-auto max-w-lg rounded-2xl border border-rule bg-interface p-8 text-center">
            <h1 className="font-display text-2xl font-bold text-ink">
              הקישור הזה כבר לא פעיל
            </h1>
            <p className="mt-3 text-ink-soft">
              מי ששיתף את הסיכום יכול ליצור קישור חדש מהאזור האישי.
            </p>
          </div>
        </Container>
      </main>
    );
  }

  return (
    <div className="flex min-h-full flex-col bg-paper">
      <header className="border-b border-rule bg-paper-deep/60">
        <Container>
          <div className="flex h-20 items-center justify-between gap-4">
            <Link href="/" aria-label="B Notes — לדף הבית">
              <Logo />
            </Link>
            <Link
              href="/#install"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-ink underline decoration-rule decoration-2 underline-offset-4 transition-colors hover:text-accent"
            >
              רוצה כזה לשיעור שלך?
            </Link>
          </div>
        </Container>
      </header>

      <main id="main" className="flex-1 py-10 sm:py-14">
        <Container>
          <article className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold tracking-wide text-accent">
              {summary.courseName}
            </p>
            <h1 className="font-display mt-3 text-3xl font-bold leading-tight text-ink [text-wrap:balance] sm:text-4xl">
              {summary.lectureTitle}
            </h1>
            <p className="mt-3 text-ink-soft">
              {summary.lecturer} · {formatSummaryDate(summary.recordedAt)} ·{" "}
              {summary.durationMin} דקות הקלטה
            </p>

            {/* The honesty strip sits above the fold on purpose. It is the legal
                disclaimer and — counterintuitively — a trust builder: it tells
                the reader this is not pretending to be official course material. */}
            <p className="mt-6 rounded-xl border border-rule bg-paper-deep/50 px-4 py-3 text-sm leading-relaxed text-ink-soft">
              סיכום שנוצר באמצעות AI מתוך הקלטה של סטודנט/ית בקורס. ייתכנו
              טעויות. אינו תחליף להרצאה ואינו חומר רשמי מטעם הקורס. כל נקודה
              מקושרת לדקה שבה נאמרה — אפשר לבדוק.
            </p>

            <SummaryTabs
              sourceCount={summary.source.length}
              summaryPanel={
                <div className="space-y-10">
                  {summary.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-2xl font-bold leading-snug text-ink [text-wrap:balance]">
                    {section.heading}
                  </h2>
                  <ul className="mt-4 space-y-5">
                    {section.points.map((point) => (
                      <li key={point.at} className="flex gap-3">
                        {/* The timecode is the verification anchor: it turns
                            "an AI wrote this" into "this is indexed evidence". */}
                        <span
                          className="mt-0.5 shrink-0 rounded-md bg-accent/10 px-2 py-0.5 font-mono text-xs font-semibold text-accent tabular-nums"
                          aria-label={`נאמר בדקה ${formatTimecode(point.at)}`}
                        >
                          {formatTimecode(point.at)}
                        </span>
                        <div className="min-w-0">
                          <p className="text-lg leading-relaxed text-ink">
                            {point.text}
                          </p>
                          {point.quote ? (
                            <blockquote className="mt-2 border-s-2 border-marker ps-3 text-ink-soft">
                              <span className="font-display text-lg leading-relaxed">
                                „{point.quote}”
                              </span>
                              <span className="mt-1 block text-xs">
                                מדברי המרצה
                              </span>
                            </blockquote>
                          ) : null}
                          {point.uncertain ? (
                            <p className="mt-2 text-sm text-ink-soft">
                              ⚠︎ ההקלטה לא הייתה ברורה כאן — כדאי לאמת מול
                              המצגת.
                            </p>
                          ) : null}
                        </div>
                      </li>
                    ))}
                  </ul>
                    </section>
                  ))}
                </div>
              }
              sourcePanel={
                <div>
                  <p className="rounded-xl border border-rule bg-paper-deep/40 px-4 py-3 text-sm leading-relaxed text-ink-soft">
                    קטעים מתוך ההרצאה כפי שנאמרו, לפי הדקה. כאן אפשר לבדוק כל
                    נקודה מהסיכום מול המקור.
                  </p>
                  <ul className="mt-6 space-y-6">
                    {summary.source.map((segment) => (
                      <li key={segment.at} className="flex gap-3">
                        <span
                          className="mt-0.5 shrink-0 rounded-md bg-accent/10 px-2 py-0.5 font-mono text-xs font-semibold text-accent tabular-nums"
                          aria-label={`נאמר בדקה ${formatTimecode(segment.at)}`}
                        >
                          {formatTimecode(segment.at)}
                        </span>
                        <p
                          className={`min-w-0 leading-relaxed ${
                            segment.emphasis
                              ? "border-s-2 border-marker ps-3 font-display text-lg text-ink"
                              : "text-lg text-ink-soft"
                          }`}
                        >
                          {segment.text}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              }
            />

            {/* Exports come first, before any ask. The reader arrived to get
                something; letting her keep it is the payoff the whole link was
                promising, and it is what makes the next person forward it. */}
            <div className="mt-12">
              <SummaryExportBar summary={summary} />
            </div>

            {/* ─── The asks. Three rules govern this block: ─────────────────
                • Value first — everything above rendered free, with no gate.
                • No modal, no interstitial, no sticky banner. A popup on a link
                  shared into a course group is the fastest way to get that link
                  labelled as spam and the sharer told off by her classmates.
                • Nothing here rewards REACH. Every incentive below is earned by
                  contributing inside the course, which is the one action an
                  outsider cannot perform — so the growth mechanic and the
                  cohort boundary end up being the same rule. */}

            {/* Lowest-risk, highest-converting ask: identity capture that asks
                nobody to spread anything. */}
            <div className="mt-12 rounded-2xl border border-rule bg-interface p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold leading-snug text-ink [text-wrap:balance]">
                רוצה לקבל את הסיכום הבא בקורס הזה אוטומטית?
              </h2>
              <p className="mt-2 text-ink-soft">
                כשמישהו מהקורס מעלה סיכום חדש — הוא יגיע אליך. בלי להתקין כלום.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href={`/app/follow?course=${summary.token}`}
                  className="btn-shine inline-flex min-h-11 items-center justify-center rounded-xl border border-[#9dc2d6]/25 bg-gradient-to-b from-[#2e618e] to-[#1e4266] px-6 py-2.5 text-base font-semibold text-interface shadow-[0_6px_22px_rgb(36_79_118/38%)] transition-[background-color,box-shadow,transform] duration-200 hover:from-[#356c9c] hover:to-[#245078] active:scale-[0.98]"
                >
                  עדכנו אותי על סיכומים בקורס
                </Link>
                <Link
                  href={`/app/join?from=${summary.token}`}
                  className="min-h-11 inline-flex items-center text-sm font-semibold text-ink underline decoration-rule decoration-2 underline-offset-4 transition-colors hover:text-accent"
                >
                  משהו כאן לא מדויק? אפשר לתקן
                </Link>
              </div>
            </div>

            {/* The rota. This is deliberately NOT a referral program: the reward
                triggers on delivering a recording into THIS course, so it grows
                the number of recorders per course instead of paying for reach. */}
            <div className="mt-6 rounded-2xl border border-rule bg-paper-deep/50 p-6 sm:p-8">
              <p className="text-sm font-semibold tracking-wide text-accent">
                הסיכום הזה נוצר על ידי סטודנט/ית מהקורס שלך
              </p>
              <h2 className="font-display mt-3 text-2xl font-bold leading-snug text-ink [text-wrap:balance]">
                תורנות הקלטה — מי לוקח את השיעור הבא?
              </h2>
              <p className="mt-2 text-lg leading-relaxed text-ink-soft">
                אף אחד לא צריך להקליט הכול לבד. תקליט/י הרצאה אחת בקורס הזה —
                ותקבל/י גישה לכל הסיכומים של הקורס, כל הסמסטר, בחינם.
              </p>
              <Link
                href={`/app/join?rota=${summary.token}`}
                className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl border border-accent/40 bg-interface px-6 py-2.5 text-base font-semibold text-accent transition-colors hover:border-accent hover:bg-accent hover:text-interface"
              >
                אני לוקח/ת את השיעור הבא
              </Link>
            </div>

            <div className="mt-8 flex flex-col items-center gap-2 text-center">
              <p className="text-xs text-ink-soft">
                הקישור הזה שייך לקורס שלך בלבד. אין להפיץ אותו מחוץ לקבוצת
                הקורס.
              </p>
              {/* Persistent attribution chip — the artifact is the ad. */}
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-full border border-rule px-3 py-1 text-xs font-semibold text-ink-soft transition-colors hover:border-accent/40 hover:text-accent"
              >
                נוצר ב-B Notes
              </Link>
            </div>
          </article>
        </Container>
      </main>
    </div>
  );
}
