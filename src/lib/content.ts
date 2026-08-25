/**
 * Centralized, verified copy and links for the B Notes landing page.
 * Every claim here traces back to `.agents/product-marketing.md`.
 * Do not add statistics, testimonials, or claims that aren't verified there.
 */

export const links = {
  chromeStore:
    "https://chromewebstore.google.com/detail/b-notes/djdmbmibfjjmgoacidjlnholckcaplli",
  privacyPolicy: "https://bnotes.ai/privacy",
  productionSite: "https://bnotes.ai/",
  // האזור האישי. הנתיב עצמו מנותב ב-firebase.json אל ה-backend שמגיש את
  // הדשבורד, כך שהקישור שמשתפים נשאר על הדומיין שלנו.
  dashboard: "/dashboard",
} as const;

export const brand = {
  name: "B Notes",
} as const;

export const nav = [
  { href: "#how-it-works", label: "איך זה עובד" },
  { href: "#pricing", label: "מחיר" },
  { href: "#faq", label: "שאלות" },
  // הכניסה לאזור האישי — הפריט היחיד שיוצא מהדף, ולכן אחרון.
  { href: "/dashboard", label: "האזור האישי" },
] as const;

export const cta = {
  primary: "התקינו את B Notes ב־Chrome",
  headerMobile: "התקנה",
  microcopy: "התקנה דרך חנות Chrome הרשמית",
} as const;

export const trustLine =
  "מסלול חינמי לתמיד · ללא כרטיס אשראי · 14 יום של כל היכולות במתנה";

export const trustLineMobile =
  "חינם לתמיד · ללא כרטיס אשראי · 14 יום מלאים במתנה";

export const hero = {
  eyebrow: "תוסף Chrome לסטודנטים בהרצאות אונליין מוקלטות",
  subheadline: "B Notes מתמלל את ההרצאה בזמן אמת ומסכם אותה לפי נושאים.",
} as const;

export const heroVisual = {
  caption: "אילוסטרציה של התהליך — הממשק האמיתי יוצג בהמשך",
  lecture: {
    title: "מבוא לכלכלה: שוק ומחיר",
    path: "lecture.university.ac.il/eco101",
    slides: ["עקומת ביקוש", "שיווי משקל", "עלות שולית"],
  },
  transcript: [
    { time: "04:12", text: "היצע וביקוש קובעים את המחיר" },
    { time: "04:28", text: "בנקודת שיווי המשקל אין עודף" },
    { time: "04:41", text: "עלות שולית לעומת תועלת שולית" },
    { time: "04:55", text: "גמישות מחיר משפיעה על השוק" },
  ],
  floatingFragments: [
    "היצע וביקוש",
    "שיווי משקל",
    "עלות שולית",
    "גמישות מחיר",
  ],
  outline: {
    heading: "מבוא לכלכלה: שוק ומחיר",
    groups: [
      {
        subheading: "היצע, ביקוש ושיווי משקל",
        bullets: ["היצע וביקוש", "שיווי משקל"],
        highlight: "שיווי משקל",
      },
      {
        subheading: "עלות ותועלת",
        bullets: ["עלות שולית", "תועלת שולית"],
      },
      {
        subheading: "גמישות ועודפים",
        bullets: ["גמישות מחיר", "עודף יצרן"],
      },
    ],
  },
  mobileStates: [
    { id: "lecture", label: "הרצאה אונליין" },
    { id: "process", label: "תמלול וארגון" },
    { id: "summary", label: "סיכום לימודי" },
  ],
} as const;

export const transformationFlow = {
  eyebrow: "התהליך",
  title: "מהרעש של ההרצאה לסיכום שאפשר ללמוד ממנו",
  stages: [
    {
      label: "עומס מההרצאה",
      detail: "דיבור, שקפים ומידע רציף שקשה לעקוב אחריו",
    },
    {
      label: "תמלול בזמן אמת",
      detail: "B Notes מתמלל בזמן שההרצאה מתקדמת",
    },
    {
      label: "קיבוץ למבנה",
      detail: "נושאים, כותרות ותת־כותרות מתארגנים",
    },
    {
      label: "סיכום לימודי",
      detail: "חומר מסודר, מוכן ללמידה ולייצוא",
    },
  ],
} as const;

export const productDemo = {
  eyebrow: "המוצר בפעולה",
  realLabel: "צילומי מסך אמיתיים מתוך התוסף",
  liveLabel: "תמלול חי",
  liveScreenshotAlt:
    "ממשק התוסף B Notes תוך כדי הקלטה: אינדיקטור מקליט עם טיימר רץ, כרטיסיית תמלול חי פעילה, יתרת דקות, וטקסט עברי מהרצאה בתורת הקבוצות שנכתב בזמן אמת",
  quizLabel: "מבחן תרגול",
  quizScreenshotAlt:
    "בלוק 'למד מההרצאה הזו' בתוסף B Notes: כפתורי בניית מבחן תרגול והורדתו, ושאלה אמריקאית ראשונה שנענתה נכון עם הדגשה ירוקה והסבר מתוך ההרצאה",
  // Real line from the live-recording screenshot's own transcript (group
  // theory lecture) — typed out by TypedCaption under that panel only.
  liveCaptionSample:
    "תכונה חשובה של קבוצות: אין חשיבות לסדר האיברים לסדר האיברים ברוב — זו בדיוק אותה קבוצה.",
} as const;

// Consumed by ProductDemo.tsx's numbered step list — title only, no eyebrow/
// heading of its own (that section reuses ProductDemo's heading instead).
export const howItWorks = {
  steps: [
    { title: "מתקינים את B Notes" },
    { title: "צופים בהרצאה כרגיל" },
    { title: "מקבלים סיכום מסודר" },
  ],
} as const;

export const platforms = {
  eyebrow: "איפה זה עובד",
  title: "פלטפורמות ודפדפנים נתמכים",
  sources: ["Zoom", "YouTube", "Panopto", "Vimeo", "Microsoft Teams", "כל טאב בכרום שמשמיע אודיו"],
  browsers: ["Google Chrome", "Microsoft Edge", "דפדפנים נוספים מבוססי Chromium"],
} as const;

export const exports_ = {
  eyebrow: "הסיכום שלכם, בכל פורמט",
  title: "ייצוא הסיכום",
  formats: [
    { label: "Word", detail: "קובץ DOCX לעריכה חופשית" },
    { label: "PDF", detail: "מוכן להדפסה ולשיתוף" },
    { label: "Google NotebookLM", detail: "מקור מצוין להזנה ל-NotebookLM" },
  ],
} as const;

export const pricing = {
  eyebrow: "מחיר",
  title: "מתחילים בחינם. משדרגים כשהסמסטר מתחיל ברצינות.",
  trialLabel: "מסלול חינמי",
  trialDetail: "ללא כרטיס אשראי",
  freeNote:
    "כל מי שנרשם מקבל 14 יום של מסלול «כל הקורסים» — ואז ממשיך בחינם, בלי לאבד שום דבר שהקליט.",
  // U+200A hair space after ₪ — in the display serif the glyph otherwise
  // reads as the letter ש against the digits.
  priceLabel: "₪ 29",
  priceDetail: "לחודש למסלול «קורס», או ₪ 59 לחודש לכל הקורסים",
  cancelDetail: "ביטול בכל עת",
  // Verified claims only — each appears elsewhere on the page (demo/FAQ).
  valuePoints: [
    "תמלול חי במהלך ההרצאה",
    "סיכום מסודר בסיום כל הקלטה",
    "ייצוא ל-Word ו-PDF, ומשלים מעולה את NotebookLM",
    "עברית ואנגלית",
  ],

  // ─── The ladder ─────────────────────────────────────────────────────────
  //
  // Metered on CAPTURE, never on material already captured. Two constraints
  // produced it:
  //
  //   • Cost. A full Israeli course load runs ~20–24 lectures a month. At a
  //     flat ₪23.90 that is more in ASR + LLM cost than the price nets after
  //     18% VAT and card fees — one uncapped tier cannot carry a heavy user.
  //   • The competitor. ChilliNotes offers free-forever with no credit card,
  //     PDF export included. A card wall in front of a 7-day trial made
  //     B Notes both cheaper AND harder to try than the only Hebrew rival.
  //
  // Hence a real free tier with no card, allowances counted in LECTURES (a
  // student counts courses, not minutes), and a semester term that carries
  // the subscriber through the exam period rather than losing them the week
  // after moed A.
  alwaysFree: [
    "אפליקציית המובייל וההקלטה בכיתה — בכל המסלולים",
    "שיתוף סיכומים עם קבוצת הקורס — ללא הגבלה",
    "כל מה שכבר הקלטת נשאר פתוח, גם אם חוזרים למסלול החינמי",
  ],
  tiers: [
    {
      id: "free",
      name: "חינם",
      price: "₪0",
      term: "ללא הגבלת זמן",
      lead: "2 הרצאות בחודש",
      highlight: false,
      features: [
        "תמלול חי, זיהוי כותרות וליטוש — באיכות מלאה",
        "כרטיסיות, מבחן תרגול וצ׳אט — ללא הגבלה בתוך הרצאה",
        "ייצוא ל-Word ו-PDF בעברית תקינה",
        "קישורי שיתוף לקבוצת הקורס",
      ],
      cta: "התחלה בחינם",
    },
    {
      id: "course",
      name: "קורס",
      price: "₪29",
      term: "לחודש",
      lead: "10 הרצאות בחודש",
      highlight: false,
      features: [
        "ארכיון קורס עם חיפוש בכל ההרצאות",
        "ייצוא ללא שורת קרדיט",
        "עיבוד מהיר",
        "קישורי שיתוף לכל הסמסטר",
      ],
      cta: "בחירת מסלול קורס",
    },
    {
      id: "all",
      name: "כל הקורסים",
      price: "₪59",
      term: "לחודש",
      lead: "25 הרצאות בחודש",
      highlight: true,
      features: [
        "הקלטה חיה בכיתה ללא הגבלה",
        "סיכום מבחן חוצה-קורס וצ׳אט על כל הארכיון",
        "שיתוף מאומת עם חותמות זמן",
        "עדיפות בתור בתקופת המבחנים",
      ],
      cta: "בחירת מסלול מלא",
    },
    {
      id: "semester",
      name: "כל הסמסטר",
      price: "₪249",
      term: "לסמסטר · ₪49.80 לחודש",
      lead: "הכול, במחיר נעול",
      highlight: false,
      features: [
        "כל מה שכלול ב«כל הקורסים»",
        "המחיר לא משתנה עד סוף מועד ב׳",
        "עדיפות מוגברת בתקופת המבחנים",
        "השהיית מנוי בקיץ, ללא תשלום",
      ],
      cta: "בחירת מסלול סמסטר",
    },
  ],
} as const;

export const privacy = {
  eyebrow: "פרטיות",
  title: "מה קורה עם ההרצאה שלכם",
  body: "האודיו מעובד לצורך התמלול. מידע נוסף זמין במדיניות הפרטיות.",
  linkLabel: "למדיניות הפרטיות",
} as const;

export const faq = {
  eyebrow: "שאלות",
  title: "שאלות נפוצות",
  items: [
    {
      question: "באילו הרצאות אפשר להשתמש ב-B Notes?",
      answer:
        "ב-Zoom, YouTube, Panopto, Vimeo, Microsoft Teams, וכל טאב בכרום שמשמיע אודיו.",
    },
    {
      question: "באילו דפדפנים זה עובד?",
      answer: "ב-Google Chrome, Microsoft Edge, ובדפדפנים נוספים מבוססי Chromium.",
    },
    {
      question: "מתי מתקבל הסיכום?",
      answer:
        "התמלול מוצג בזמן אמת בזמן ההרצאה. הסיכום המסודר נבנה בסיום ההקלטה.",
    },
    {
      question: "אילו שפות נתמכות?",
      answer: "עברית ואנגלית.",
    },
    {
      question: "איך אפשר לייצא את הסיכום?",
      answer:
        "ל-Word (DOCX) ול-PDF. הסיכום המיוצא הוא גם מקור מצוין להזנה ל-NotebookLM — B Notes לא מייצא אליו ישירות, אבל התוצר משלים אותו מעולה.",
    },
    {
      question: "מה קורה עם הפרטיות שלי?",
      answer: privacy.body,
    },
    {
      question: "כמה זה עולה?",
      answer: `${pricing.trialLabel} ${pricing.trialDetail}, ולאחר מכן ${pricing.priceLabel} ${pricing.priceDetail}. ${pricing.cancelDetail}.`,
    },
  ],
} as const;

// Consumed by Pricing.tsx's cinematic closing bookend — title only.
export const finalCta = {
  title: "צאו מההרצאה עם סיכום שאפשר ללמוד ממנו.",
} as const;

export const footer = {
  copyright: `© ${new Date().getFullYear()} ${brand.name}`,
} as const;
