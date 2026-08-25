// FIXTURE-TODO (deploy blocker): placeholder editorial demo content.
// The sealed fixture bill of materials (DesignSpec v3, node-40 §4) requires:
// lesson-8 statistics recording → live-pipeline word timestamps →
// human-reviewed reference transcript → verified WER line → precomputed
// Q&A JSON with resolving citations. Until that asset lands, this file
// carries clearly-editorial placeholder rows so the interaction contract
// can be built and tested. DO NOT deploy the page with this placeholder.

export type FixtureRow = { t: string; text: string };
export type FixtureQA = {
  id: string;
  question: string;
  answer: string;
  citeT: string;
};

export const fixtureTranscript: FixtureRow[] = [
  { t: "23:18", text: "רגרסיה לינארית מנסה למצוא את הקו שהכי קרוב לכל הנקודות." },
  { t: "23:41", text: "השיפוע אומר לנו כמה משתנה התוצאה כשהמשתנה המסביר עולה ביחידה אחת." },
  { t: "24:05", text: "נקודת החיתוך היא הערך החזוי כשהמשתנה המסביר שווה אפס." },
  { t: "24:32", text: "מקדם המתאם לא אומר סיבתיות — רק כיוון ועוצמה של קשר." },
];

export const fixtureQA: FixtureQA[] = [
  {
    id: "slope",
    question: "מה המשמעות של השיפוע?",
    answer:
      "השיפוע מתאר בכמה משתנה התוצאה החזויה כשהמשתנה המסביר עולה ביחידה אחת.",
    citeT: "23:41",
  },
  {
    id: "intercept",
    question: "מה זו נקודת החיתוך?",
    answer: "נקודת החיתוך היא הערך החזוי של התוצאה כשהמשתנה המסביר שווה אפס.",
    citeT: "24:05",
  },
  {
    id: "corr",
    question: "האם מתאם אומר סיבתיות?",
    answer:
      "לא. בהרצאה הודגש שמקדם המתאם מתאר כיוון ועוצמה של קשר — לא סיבתיות.",
    citeT: "24:32",
  },
];
