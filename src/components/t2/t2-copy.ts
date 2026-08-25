// Single source of user-facing T2 copy. Panel-approved (external judge:
// Grok CLI grok-4.6 — verdict 25.8; seats: isolated Opus + Grok drafts;
// curation: this session). Anti-calque rule: if it does not sound like a
// sentence an Israeli student says out loud, it does not ship. Truth
// constraints: transcribes + anchors to time + answers with a source +
// builds spaced reviews. Never more.
// Beat structure follows the scrollytelling copy recipe: short standalone
// lines, one on screen at a time; one threat line; giant 1-3 word reveal.

export const COPY = {
  /** eyebrow / super-promise (truth: learns your lectures, answers with source) */
  promise: "AI שלומד את ההרצאות שלך — ועונה לך מתוכן, עם מקור",
  /** main headline (Grok pick #2ב; territory phrase circled) */
  h1_before: "כל משפט —",
  h1_circled: "והרגע המדויק",
  h1_after: "שבו נאמר",
  /** SM-1 peak line (replaces the calque ״ההרצאה נופלת למקומה״; Grok pick #1א) */
  peak: "הבלגן נהיה חומר",
  peak_sub: "ענן של משפטים — הופך לציר זמן מסודר",
  /** cinematic journey beats — trimmed per external-judge verdict (8 beats) */
  acts: [
    {
      // act 1 · הזדהות
      beats: [
        "שעתיים של הרצאה. ניסית לרשום.",
        "ומחר כבר לא תזכרי איפה זה היה.",
      ],
    },
    {
      // act 2 · הסלמה
      beats: [
        "לחפש רבע שעה משפט אחד.",
        "לילה לפני המבחן.",
        "זה לא חייב להיות ככה.",
      ],
    },
    {
      // act 3 · פתרון
      beats: [
        "מקליט. מתמלל. מעגן כל משפט לשנייה שלו.",
        "שואלת — ומקבלת תשובה עם מקור.",
        "הבלגן נהיה חומר.",
      ],
    },
  ],
  /** giant reveal = the capability, brand as signature (judge fix #2) */
  reveal_main: "כל משפט. השנייה שלו.",
  reveal_sub: "B Notes",
  /** frame 0 (judge fix #1): category line + skip, not a bare hint */
  veil_category: "תוסף שמתמלל הרצאות — ומעגן כל משפט לשנייה שבה נאמר",
  veil_skip: "דלגי להתקנה",
  cinema_hint: "גללי — הסרט מתחיל",
  /** floating CTA appears only after ״זה לא חייב להיות ככה״ (judge fix #3) */
  cinema_cta: "התקיני את B Notes",
  /** station intertitles — the screenplay's slug lines (docs/t2-screenplay.md) */
  slugs: {
    hero: "ככה זה נראה מבפנים — רגע נתפס בזמן אמת",
    signature: "וזה הרגע שהכול מסתדר",
    proof: "עכשיו תורך. נסי בעצמך",
    loop: "ובבוקר שאחרי — התוכנית כבר עובדת בשבילך",
    trust: "ורגע, לפני הכול —",
    install: "הדלת פתוחה",
    invite: "קחי איתך מישהי למסע",
  },
  /** scene titles (Grok picks #4ב, #5ב, #6ג) */
  loop_title: "לא חוזרים על הכול — רק על מה שעומד להישכח",
  install_title: "בהרצאה הקרובה כבר לא תרדפי אחרי מילים",
  invite_title: "בואי נתחיל מהשיעור הקרוב שלך",
} as const;
