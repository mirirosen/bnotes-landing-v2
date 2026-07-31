// ─── Cross-semester search — client data layer ────────────────────────────
//
// Mirrors the shape of `POST /api/search` in the backend: results arrive
// grouped by lecture, with moments inside each carrying a timecode to jump to.
//
// Grouping happens on the server rather than here, and that is deliberate:
// chunks overlap by design, so a raw list surfaces the same sentence three
// times and buries the answer under six near-identical windows from one
// lecture. The UI only ever renders what it is handed.
//
// One seam — `searchLectures` — same pattern as studentData.ts. Wiring it to
// production means sending the Firebase ID token to /api/search and dropping
// `isPreview`. Nothing in the component below learns where results came from.

export interface SearchMoment {
  chunkId: string;
  /**
   * Seconds into the recording. Optional: not every point is anchored yet,
   * and a chip reading 0:00 on an unanchored moment would send the reader to
   * the wrong minute — worse than showing no chip at all.
   */
  startSec?: number;
  text: string;
  heading?: string;
  /** Exact terms from the query that appear in this moment, for highlighting. */
  matchedTerms?: string[];
}

export interface SearchLectureGroup {
  lectureId: string;
  lectureTitle: string;
  courseId?: string;
  courseName?: string;
  recordedAt?: string;
  moments: SearchMoment[];
  /** Moments held back beyond the first few, so the UI can offer "show more". */
  moreCount: number;
}

export interface SearchResponse {
  query: string;
  lectures: SearchLectureGroup[];
  totalMoments: number;
  /**
   * False when the student has nothing indexed at all. The empty state differs:
   * "no lectures yet" is a different message from "nothing matched", and
   * conflating them makes a working product look broken on day one.
   */
  indexed: boolean;
  isPreview?: boolean;
}

const SAMPLE_RESULTS: Record<string, SearchLectureGroup[]> = {
  זיכרון: [
    {
      lectureId: "l-31",
      lectureTitle: "זיכרון עבודה ומודל בָּדֶלי",
      courseId: "psy-cog",
      courseName: "פסיכולוגיה קוגניטיבית",
      recordedAt: "2026-07-27",
      moments: [
        {
          chunkId: "l-31__00003",
          startSec: 214,
          heading: "מזיכרון לטווח קצר לזיכרון עבודה",
          text: "המודל הישן ראה בזיכרון לטווח קצר מחסן פסיבי. בָּדֶלי והיץ׳ טענו שמדובר במערכת אקטיבית שגם מחזיקה מידע וגם מבצעת בו פעולות.",
        },
        {
          chunkId: "l-31__00015",
          startSec: 923,
          heading: "שלושת רכיבי המודל",
          text: "הלולאה הפונולוגית מחזיקה מידע מילולי־שמיעתי ומרעננת אותו בחזרה תת־קולית.",
        },
      ],
      moreCount: 2,
    },
    {
      lectureId: "l-29",
      lectureTitle: "קשב סלקטיבי — אפקט קוקטייל פרטי",
      courseId: "psy-cog",
      courseName: "פסיכולוגיה קוגניטיבית",
      recordedAt: "2026-07-23",
      moments: [
        {
          chunkId: "l-29__00008",
          startSec: 486,
          text: "כשהקשב מוסט, המידע שלא נבחר עדיין מעובד ברמה מסוימת — וזה מה שמקשר את זה לזיכרון העבודה.",
        },
      ],
      moreCount: 0,
    },
  ],
  regression: [
    {
      lectureId: "l-30",
      lectureTitle: "מבחני t להשוואת שתי קבוצות",
      courseId: "stat-a",
      courseName: "שיטות מחקר וסטטיסטיקה א׳",
      recordedAt: "2026-07-26",
      moments: [
        {
          chunkId: "l-30__00021",
          startSec: 1288,
          text: "כשהמשתנה התלוי בינארי אנחנו עוברים ל-logistic regression במקום ל-linear regression.",
          matchedTerms: ["regression"],
        },
      ],
      moreCount: 1,
    },
  ],
};

/**
 * The single seam between search UI and the backend.
 *
 * Production: POST /api/search with the Firebase ID token, pass `courseId`
 * when a course filter is active, and return the response as-is.
 */
export async function searchLectures(
  query: string,
  options: { courseId?: string } = {},
): Promise<SearchResponse> {
  const trimmed = query.trim();
  if (!trimmed) {
    return {
      query: trimmed,
      lectures: [],
      totalMoments: 0,
      indexed: true,
      isPreview: true,
    };
  }

  // Sample matching, so the preview responds to what is typed rather than
  // always returning the same thing.
  const key = Object.keys(SAMPLE_RESULTS).find((k) =>
    trimmed.toLowerCase().includes(k.toLowerCase()),
  );
  const matched = key ? SAMPLE_RESULTS[key] : [];
  const lectures = options.courseId
    ? matched.filter((lecture) => lecture.courseId === options.courseId)
    : matched;

  return {
    query: trimmed,
    lectures,
    totalMoments: lectures.reduce(
      (sum, l) => sum + l.moments.length + l.moreCount,
      0,
    ),
    indexed: true,
    isPreview: true,
  };
}

export function formatTimecode(seconds: number) {
  const mm = Math.floor(seconds / 60);
  const ss = seconds % 60;
  return `${mm}:${String(ss).padStart(2, "0")}`;
}
