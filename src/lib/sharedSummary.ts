// ─── Cohort-scoped shared summary ─────────────────────────────────────────
//
// What a classmate opens when a link lands in the course WhatsApp group.
//
// Two rules shape everything here, and both are deliberate:
//
// 1. READING IS FREE, ACTING IS GATED. The whole summary renders without a
//    login — that is the entire distribution loop. Correcting, exporting or
//    creating your own requires an account.
//
// 2. COHORT-SCOPED, NEVER PUBLIC. Israeli university regulations permit
//    recording for personal study but forbid distributing lecture material to
//    people not registered in the course. So the link is an opaque token,
//    `noindex`, expiring and revocable — never an indexable public page. The
//    audio itself is never served here, only text and timecodes.
//
// The timecode on every point is doing double duty: it is the trust primitive
// (a classmate who missed the lecture cannot otherwise verify an AI summary)
// and it is the fair-use posture (short, attributed, anchored quotation rather
// than wholesale reproduction of the lecture).

export interface SummaryPoint {
  /** Seconds into the recording — rendered as mm:ss, the verification anchor. */
  at: number;
  text: string;
  /** Verbatim lecturer speech. Kept short on purpose — see the note above. */
  quote?: string;
  /** ASR confidence was low here; we say so rather than pretending. */
  uncertain?: boolean;
}

export interface SummarySection {
  heading: string;
  points: SummaryPoint[];
}

/**
 * A stretch of the lecture as it was actually said, for the "course source"
 * tab. Speaker labels stay inline in the text, exactly as the extension
 * records them — the sync maps the local shape, it never reshapes it.
 */
export interface SourceSegment {
  at: number;
  text: string;
  /** Marks a lecturer aside worth keeping visually distinct. */
  emphasis?: boolean;
}

export interface SharedSummary {
  token: string;
  courseName: string;
  lectureTitle: string;
  lecturer: string;
  recordedAt: string;
  durationMin: number;
  /** Tab 1 — the exam-oriented summary. What most readers came for. */
  sections: SummarySection[];
  /** Tab 2 — the source material behind the summary, so any claim can be
   *  checked against what was said. Deliberately excerpted rather than a full
   *  verbatim transcript: short, anchored, attributed quotation is the
   *  defensible position; wholesale reproduction of a lecture is not. */
  source: SourceSegment[];
  /** Whether this link has expired — expired links show a wall, not content. */
  expired?: boolean;
}

const SAMPLE_SUMMARY: SharedSummary = {
  token: "k7f2wq",
  courseName: "פסיכולוגיה קוגניטיבית",
  lectureTitle: "זיכרון עבודה ומודל בָּדֶלי",
  lecturer: "ד״ר נועה שרון",
  recordedAt: "2026-07-27",
  durationMin: 88,
  sections: [
    {
      heading: "מזיכרון לטווח קצר לזיכרון עבודה",
      points: [
        {
          at: 214,
          text: "המודל הישן ראה בזיכרון לטווח קצר מחסן פסיבי. בָּדֶלי והיץ׳ טענו שמדובר במערכת אקטיבית שגם מחזיקה מידע וגם מבצעת בו פעולות.",
          quote: "זיכרון עבודה הוא לא מדף — הוא שולחן עבודה.",
        },
        {
          at: 507,
          text: "הראיה המרכזית: ביצוע משימה כפולה פוגע בביצועים רק כשהמשימות מתחרות על אותו תת־מערכת.",
        },
      ],
    },
    {
      heading: "שלושת רכיבי המודל",
      points: [
        {
          at: 923,
          text: "הלולאה הפונולוגית מחזיקה מידע מילולי־שמיעתי ומרעננת אותו בחזרה תת־קולית.",
        },
        {
          at: 1188,
          text: "הלוח החזותי־מרחבי אחראי על דימויים ועל מיקום במרחב, ופועל במקביל ללולאה הפונולוגית.",
        },
        {
          at: 1465,
          text: "המנהל המרכזי מקצה קשב בין שתי המערכות. זה הרכיב שהכי פחות מוגדר במודל.",
          quote: "המנהל המרכזי הוא החלק שאנחנו הכי פחות מבינים — וזה בסדר להגיד את זה.",
        },
        {
          at: 1702,
          text: "המאגר האפיזודי נוסף למודל בשנת 2000 כדי להסביר קישור בין מידע מהלולאה, מהלוח ומהזיכרון ארוך הטווח.",
          uncertain: true,
        },
      ],
    },
    {
      heading: "מה יופיע במבחן",
      points: [
        {
          at: 2410,
          text: "לדעת להסביר את ההבדל בין המודל של אטקינסון־שיפרין למודל של בָּדֶלי, ולתת דוגמה למשימה כפולה.",
          quote: "את ההבחנה הזאת אני שואלת כמעט בכל מועד.",
        },
      ],
    },
  ],
  source: [
    {
      at: 198,
      text: "אז לפני שנכנס למודל עצמו — בואו נזכיר מה היה לפניו. אטקינסון ושיפרין דיברו על מחסן לטווח קצר, כמו מדף שדברים יושבים עליו עד שהם עוברים הלאה.",
    },
    {
      at: 214,
      text: "וזה בדיוק מה שבָּדֶלי והיץ׳ אמרו שהוא לא נכון. זיכרון עבודה הוא לא מדף — הוא שולחן עבודה. אתם גם מחזיקים שם דברים וגם עושים בהם משהו.",
      emphasis: true,
    },
    {
      at: 507,
      text: "איך יודעים? לוקחים שתי משימות ומבקשים לעשות אותן במקביל. אם הביצוע נפגע — הן מתחרות על אותו משאב. אם לא — הן במערכות שונות. זה כל הרעיון של פרדיגמת המשימה הכפולה.",
    },
    {
      at: 923,
      text: "הרכיב הראשון הוא הלולאה הפונולוגית. היא מחזיקה מידע מילולי ושמיעתי, ויש בה מנגנון של חזרה תת־קולית — זה מה שאתם עושים כשאתם חוזרים על מספר טלפון בראש.",
    },
    {
      at: 1188,
      text: "הרכיב השני, הלוח החזותי־מרחבי, מטפל בדימויים ובמיקום במרחב. שימו לב שהוא פועל במקביל ללולאה — ולכן אפשר לעשות משימה מילולית ומשימה מרחבית יחד בלי פגיעה גדולה.",
    },
    {
      at: 1465,
      text: "והרכיב השלישי, המנהל המרכזי, הוא החלק שאנחנו הכי פחות מבינים — וזה בסדר להגיד את זה. הוא מקצה קשב, אבל ההגדרה שלו במודל נשארה עמומה.",
      emphasis: true,
    },
    {
      at: 2410,
      text: "לקראת המבחן — את ההבחנה בין אטקינסון־שיפרין לבָּדֶלי אני שואלת כמעט בכל מועד. תדעו להסביר אותה, ותביאו דוגמה למשימה כפולה.",
      emphasis: true,
    },
  ],
};

export async function getSharedSummary(
  token: string,
): Promise<SharedSummary | null> {
  // Seam: production looks the token up server-side, checks expiry and
  // revocation, and returns null for anything unknown — tokens are opaque and
  // never enumerable.
  if (token !== SAMPLE_SUMMARY.token) return null;
  return SAMPLE_SUMMARY;
}

/**
 * Plain-text rendition, used by the "download as text" and "copy" actions on
 * the shared page. Keeps the structure a student actually needs — headings,
 * timecodes, and the lecturer's own words marked as quotes — so the pasted
 * result still reads like notes rather than a wall of sentences.
 */
export function summaryToPlainText(summary: SharedSummary) {
  const lines: string[] = [
    summary.lectureTitle,
    `${summary.courseName} · ${summary.lecturer} · ${formatSummaryDate(summary.recordedAt)}`,
    "─".repeat(48),
    "",
  ];

  for (const section of summary.sections) {
    lines.push(section.heading, "");
    for (const point of section.points) {
      lines.push(`[${formatTimecode(point.at)}] ${point.text}`);
      if (point.quote) lines.push(`    "${point.quote}" — מדברי המרצה`);
      if (point.uncertain) lines.push("    (ההקלטה לא הייתה ברורה כאן)");
      lines.push("");
    }
  }

  lines.push(
    "─".repeat(48),
    "סיכום שנוצר ב-B Notes מתוך הקלטה של סטודנט/ית בקורס. ייתכנו טעויות.",
  );

  return lines.join("\n");
}

export function formatTimecode(seconds: number) {
  const mm = Math.floor(seconds / 60);
  const ss = seconds % 60;
  return `${mm}:${String(ss).padStart(2, "0")}`;
}

const HEBREW_DATE = new Intl.DateTimeFormat("he-IL", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function formatSummaryDate(iso: string) {
  return HEBREW_DATE.format(new Date(iso));
}
