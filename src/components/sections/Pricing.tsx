import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cta, faq, finalCta, links, pricing, privacy } from "@/lib/content";

const essentialFaq = [
  faq.items[2],
  {
    question: "איפה זה עובד?",
    answer: `${faq.items[0].answer} ${faq.items[1].answer}`,
  },
  faq.items[5],
] as const;

/* Price, risk reversal, and the three decisive objections share one closing
 * section. There is no second CTA scene after this one: the page ends once the
 * visitor has enough information to choose. */
export function Pricing() {
  return (
    <section
      id="pricing"
      className="hero-cinema on-dark relative overflow-hidden pt-14 sm:pt-16 lg:pt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 mx-auto h-[520px] w-[760px] max-w-full bg-[linear-gradient(180deg,rgb(229_185_75/13%),rgb(229_185_75/4%)_58%,transparent_88%)] blur-[44px] [clip-path:polygon(50%_-8%,8%_104%,92%_104%)]"
      />

      <Container className="relative z-10">
        <SectionHeading
          eyebrow={pricing.eyebrow}
          title={pricing.title}
          align="center"
        />

        <Reveal>
          <p className="mx-auto mt-4 max-w-xl text-center text-[#c9c2b2]">
            {pricing.freeNote}
          </p>
        </Reveal>

        {/* The ladder. Allowances are counted in LECTURES, not minutes — a
            student counts courses, and the wall then lands on a predictable
            weekday instead of mid-sentence in a minute counter. */}
        <div className="mx-auto mt-9 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-stretch">
          {pricing.tiers.map((tier, index) => (
            <Reveal key={tier.id} delay={index * 60}>
              <div
                className={`on-light flex h-full flex-col rounded-2xl border bg-interface p-5 ${
                  tier.highlight
                    ? "border-marker shadow-[0_0_0_1px_rgb(229_185_75/45%),0_18px_44px_-24px_rgb(0_0_0/65%)]"
                    : "border-rule/70 shadow-[0_14px_36px_-26px_rgb(0_0_0/60%)]"
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-display text-lg font-bold text-ink">
                    {tier.name}
                  </p>
                  {tier.highlight ? (
                    <span className="rounded-full bg-marker/25 px-2.5 py-0.5 text-[0.62rem] font-bold tracking-[0.08em] text-ink">
                      הכי נבחר
                    </span>
                  ) : null}
                </div>

                <p
                  dir="ltr"
                  className="mt-3 text-start font-display text-3xl font-bold text-ink"
                >
                  {tier.price}
                </p>
                <p className="mt-1 text-xs text-ink-soft">{tier.term}</p>

                <p className="mt-4 rounded-lg bg-paper-deep/60 px-3 py-2 text-sm font-semibold text-ink">
                  {tier.lead}
                </p>

                <ul className="mt-4 flex flex-1 flex-col gap-2.5">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-2 text-sm leading-relaxed text-ink-soft"
                    >
                      <span aria-hidden="true" className="text-accent">
                        ✓
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  href={links.chromeStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-analytics-event="chrome_store_click"
                  data-analytics-placement={`pricing-${tier.id}`}
                  variant={tier.highlight ? "primary" : "secondary"}
                  className={`mt-5 w-full ${tier.highlight ? "" : "rounded-xl border border-rule no-underline hover:border-accent/50"}`}
                >
                  {tier.cta}
                </Button>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Stated in public on purpose: these are the things that stay free in
            every tier, because gating any of them breaks either the sharing
            loop, the recording habit, or trust in what you already captured. */}
        <Reveal delay={120}>
          <ul className="mx-auto mt-8 flex max-w-3xl flex-col items-center gap-2 text-center text-sm text-[#c9c2b2] sm:flex-row sm:justify-center sm:gap-6">
            {pricing.alwaysFree.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true" className="text-marker">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mx-auto mt-14 max-w-5xl">
          <Reveal delay={100}>
            <div id="faq" className="scroll-mt-28">
              <p className="text-xs font-bold tracking-[0.12em] text-digital">לפני שמתקינים</p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-paper [text-wrap:balance]">
                שאלות נפוצות
              </h2>

              <div className="mt-5 flex flex-col gap-2.5">
                {essentialFaq.map((item, index) => (
                  <details
                    key={item.question}
                    className="group rounded-xl border border-[#fcfcfa]/12 bg-[#fcfcfa]/5 px-4 py-1.5 open:border-digital/35 open:bg-[#fcfcfa]/8"
                  >
                    <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 py-2 font-display text-lg text-paper">
                      {item.question}
                      <span aria-hidden="true" className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-[#fcfcfa]/20 text-lg text-[#c9c2b2] transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="border-s-2 border-marker/70 pb-3 ps-4 text-sm leading-relaxed text-[#c9c2b2]">
                      {item.answer}
                    </p>
                    {index === essentialFaq.length - 1 ? (
                      <a
                        href={links.privacyPolicy}
                        className="mb-3 ms-4 inline-flex min-h-11 items-center text-sm font-semibold text-digital underline decoration-digital/35 underline-offset-4 hover:text-paper"
                      >
                        {privacy.linkLabel}
                      </a>
                    ) : null}
                  </details>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>

      {/* Cinematic bookend: an intimate close-up of the summary paper closes
          the loop the hero opened, instead of the page just stopping on the
          pricing card. Kept as the tail of THIS section (not a 5th top-level
          section) — see responsive.spec.ts's 4-section regression test —
          and deliberately compact: the page-length budget has little slack
          left after the restructure. */}
      <div className="finale-backdrop relative z-10 mt-14 overflow-hidden border-t border-[#2a2a2e] sm:mt-16 lg:mt-20">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#141417]/90 via-[#141417]/74 to-[#141417]/90"
        />
        <Container className="relative z-10 py-10 text-center sm:py-12">
          <p className="mx-auto max-w-sm font-display text-xl font-bold leading-snug text-paper [text-wrap:balance] sm:text-2xl">
            {finalCta.title}
          </p>
          <div className="mt-5 flex justify-center">
            <Button
              href={links.chromeStore}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-event="chrome_store_click"
              data-analytics-placement="final-bookend"
              showChromeIcon
              microcopy={cta.microcopy}
            >
              {cta.primary}
            </Button>
          </div>
        </Container>
      </div>
    </section>
  );
}
