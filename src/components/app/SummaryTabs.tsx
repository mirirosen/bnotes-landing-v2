"use client";

import { useId, useState, type ReactNode } from "react";

type TabKey = "summary" | "source";

/**
 * Two views of the same lecture: the exam-oriented summary, and the source it
 * was built from.
 *
 * Both panels are rendered on the server and simply revealed here, so the
 * source material is present in the HTML for anyone who lands with JavaScript
 * disabled and readable by search-free crawlers only — the page itself is
 * noindex.
 */
export function SummaryTabs({
  summaryPanel,
  sourcePanel,
  sourceCount,
}: {
  summaryPanel: ReactNode;
  sourcePanel: ReactNode;
  sourceCount: number;
}) {
  const [active, setActive] = useState<TabKey>("summary");
  const id = useId();

  const tabs: Array<{ key: TabKey; label: string; hint: string }> = [
    { key: "summary", label: "סיכום למבחן", hint: "מה חשוב לדעת" },
    { key: "source", label: "מקור הקורס", hint: `${sourceCount} קטעים מההרצאה` },
  ];

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label="תצוגות של ההרצאה"
        className="flex gap-2 border-b border-rule"
      >
        {tabs.map((tab) => {
          const selected = active === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              id={`${id}-${tab.key}-tab`}
              aria-selected={selected}
              aria-controls={`${id}-${tab.key}-panel`}
              onClick={() => setActive(tab.key)}
              className={`-mb-px flex min-h-11 flex-col items-start justify-center rounded-t-lg border-b-2 px-4 py-2 text-start transition-colors ${
                selected
                  ? "border-accent text-ink"
                  : "border-transparent text-ink-soft hover:text-ink"
              }`}
            >
              <span className="font-display text-base font-bold">
                {tab.label}
              </span>
              <span className="text-xs">{tab.hint}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${id}-summary-panel`}
        aria-labelledby={`${id}-summary-tab`}
        hidden={active !== "summary"}
        className="pt-8"
      >
        {summaryPanel}
      </div>

      <div
        role="tabpanel"
        id={`${id}-source-panel`}
        aria-labelledby={`${id}-source-tab`}
        hidden={active !== "source"}
        className="pt-8"
      >
        {sourcePanel}
      </div>
    </div>
  );
}
