// ─── Student area data layer ──────────────────────────────────────────────
//
// The personal area is deliberately narrow: it serves ONE person — the student
// who records her own lectures — and shows only what brings her back between
// classes. No streaks, no leaderboards, no cross-student ranking.
//
// Everything below is shaped like the backend's lecture archive
// (`GET /api/lectures` → `users/{uid}/lectures`) so wiring it up is a swap of
// `getStudentBoard`, not a rewrite of the components. Until auth is wired the
// sample board renders, clearly marked as a preview.

export type LectureStatus = "ready" | "processing" | "needs-review";

export interface Lecture {
  id: string;
  title: string;
  courseId: string;
  /** ISO date — the day the lecture was recorded. */
  recordedAt: string;
  durationMin: number;
  status: LectureStatus;
  /** Questions generated from the lecture that the student hasn't answered. */
  openQuestions: number;
  /** Cohort-scoped share link, once the student has created one. */
  shareToken?: string;
}

export interface Course {
  id: string;
  name: string;
  lecturer: string;
  /** Total lectures in the syllabus — the denominator for the gap view. */
  plannedLectures: number;
  capturedLectures: number;
}

export interface StudentBoard {
  courses: Course[];
  lectures: Lecture[];
  /** True while we are showing the sample board rather than real data. */
  isPreview: boolean;
}

const SAMPLE_BOARD: StudentBoard = {
  isPreview: true,
  courses: [
    {
      id: "psy-cog",
      name: "פסיכולוגיה קוגניטיבית",
      lecturer: "ד״ר נועה שרון",
      plannedLectures: 13,
      capturedLectures: 9,
    },
    {
      id: "stat-a",
      name: "שיטות מחקר וסטטיסטיקה א׳",
      lecturer: "פרופ׳ אבי לוין",
      plannedLectures: 13,
      capturedLectures: 12,
    },
    {
      id: "edu-phil",
      name: "פילוסופיה של החינוך",
      lecturer: "ד״ר תמר בן־עמי",
      plannedLectures: 10,
      capturedLectures: 4,
    },
  ],
  lectures: [
    {
      id: "l-31",
      title: "זיכרון עבודה ומודל בָּדֶלי",
      courseId: "psy-cog",
      recordedAt: "2026-07-27",
      durationMin: 88,
      status: "ready",
      openQuestions: 3,
      shareToken: "k7f2wq",
    },
    {
      id: "l-30",
      title: "מבחני t להשוואת שתי קבוצות",
      courseId: "stat-a",
      recordedAt: "2026-07-26",
      durationMin: 92,
      status: "ready",
      openQuestions: 2,
    },
    {
      id: "l-29",
      title: "קשב סלקטיבי — אפקט קוקטייל פרטי",
      courseId: "psy-cog",
      recordedAt: "2026-07-23",
      durationMin: 84,
      status: "needs-review",
      openQuestions: 0,
    },
    {
      id: "l-28",
      title: "דיואי והחינוך הפרוגרסיבי",
      courseId: "edu-phil",
      recordedAt: "2026-07-21",
      durationMin: 76,
      status: "ready",
      openQuestions: 0,
      shareToken: "b3m9xa",
    },
  ],
};

/**
 * The single seam between the personal area and the backend.
 *
 * Wiring this to production means: send the Firebase ID token to
 * `GET /api/lectures`, map the archive documents onto `Lecture`, and drop
 * `isPreview`. The components below never learn where the data came from.
 */
export async function getStudentBoard(): Promise<StudentBoard> {
  return SAMPLE_BOARD;
}

export function courseById(board: StudentBoard, courseId: string) {
  return board.courses.find((course) => course.id === courseId);
}

/**
 * The lecture we pull the student back into. Recency alone is the wrong sort:
 * a lecture with unanswered questions is an open loop, and an open loop is the
 * only honest reason to reopen the app between classes.
 */
export function nextOpenLecture(board: StudentBoard): Lecture | undefined {
  return [...board.lectures]
    .filter((lecture) => lecture.openQuestions > 0)
    .sort((a, b) => b.recordedAt.localeCompare(a.recordedAt))[0];
}

const HEBREW_DATE = new Intl.DateTimeFormat("he-IL", {
  day: "numeric",
  month: "long",
});

export function formatRecordedAt(iso: string) {
  return HEBREW_DATE.format(new Date(iso));
}
