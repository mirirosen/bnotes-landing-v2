import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { T2Cinema } from "@/components/t2/T2Cinema";
import { T2Effects } from "@/components/t2/T2Effects";
import { COPY } from "@/components/t2/t2-copy";
import { fixtureQA, fixtureTranscript } from "@/components/t2/fixture-data";

const CWS_URL =
  "https://chromewebstore.google.com/detail/b-notes/djdmbmibfjjmgoacidjlnholckcaplli";

/* Pre-rendered hand-marks (charter §6: imperfect strokes, two ink colors,
   no draw-on animation per A9). */
function HandCircle({ color = "#d9b45c" }: { color?: string }) {
  return (
    <svg
      className="t2-circle-svg"
      viewBox="0 0 200 70"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M18 38 C 14 16, 74 6, 118 9 C 168 12, 196 24, 192 39 C 188 56, 132 66, 84 63 C 40 60, 8 52, 14 34"
        fill="none"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.9"
      />
    </svg>
  );
}

function HandRing() {
  return (
    <svg className="t2-live-ring" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 3 C 6 3, 3 7, 3.5 12 C 4 17.5, 8 21, 12.5 20.5 C 17.5 20, 21 16, 20.5 11.5 C 20 7, 16.5 3.5, 13 3.5"
        fill="none"
        stroke="#d9b45c"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.9"
      />
    </svg>
  );
}

function InkSeismograph() {
  return (
    <svg className="t2-seismo" viewBox="0 0 400 34" aria-hidden="true">
      <path
        d="M0 20 L 30 19 L 44 21 L 60 12 L 72 27 L 88 17 L 110 20 L 128 8 L 141 29 L 158 18 L 180 21 L 205 15 L 222 24 L 246 19 L 262 6 L 277 30 L 296 17 L 320 21 L 342 14 L 360 23 L 400 19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ScribbleArrow() {
  return (
    <svg
      width="120"
      height="46"
      viewBox="0 0 120 46"
      aria-hidden="true"
      style={{ color: "#9dc2d6", transform: "rotate(0.8deg)" }}
    >
      <path
        d="M112 8 C 84 26, 52 34, 14 30"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M24 22 L 12 30 L 26 37"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const SM1_FRAGMENTS = [
  { t: "22:47", text: "זה יופיע במבחן, תסמנו את זה" },
  { t: "23:04", text: "ההבדל בין מתאם לסיבתיות" },
  { t: "23:41", text: "השיפוע — כמה משתנה התוצאה" },
  { t: "24:05", text: "נקודת החיתוך כשהמסביר אפס" },
  { t: "24:32", text: "מתאם לא אומר סיבתיות" },
];

const TRUST = [
  {
    q: "מה קורה לחומרים שלי?",
    a: "הם נשארים שלך. מחיקה מוחקת בקסקדה — ההרצאה, התמליל והתוצרים שנבנו ממנה.",
  },
  {
    q: "האם האודיו נשמר?",
    a: "לא. האודיו מעובד לתמליל ואינו נשמר בשרתים — זו התנהגות שמאומתת בקוד.",
  },
  {
    q: "האם החומר שלי מאמן מודלים?",
    a: "הספקים שמעבדים את התמלול מחויבים חוזית שלא להשתמש בחומר לאימון; הפרטים במדיניות הפרטיות.",
  },
  {
    q: "איך מוחקים הכול?",
    a: "מכל מסך בספרייה — מחיקה לצמיתות עם אישור. אין עותקי צל.",
  },
  {
    q: "איך תשובה יודעת על מה היא מבוססת?",
    a: "כל תשובה מגיעה עם צ׳יפ ציטוט שקופץ לרגע המדויק בהרצאה. כשאין מקור — היא אומרת שאין.",
  },
  {
    q: "מה ההרשאות של התוסף אומרות?",
    a: "הקלטת הטאב פועלת רק בזמן הרצאה שאת בחרת להקליט. פירוט מלא בהסבר ההתקנה למטה.",
  },
  {
    q: "מה מגבלות התמלול?",
    a: "בהקלטה חיה חותמות הזמן מדויקות ברמת מילה. בקבצים מיובאים המיקום משוער — ואנחנו מסמנות זאת.",
  },
];

export default function T2Page() {
  return (
    <>
      <T2Effects />
      <Header />
      <main id="main" className="flex-1">
        {/* ============ part 1 · the cinematic journey ============ */}
        <T2Cinema />

        {/* ============ scene 1 · hero — the LIVE moment being born ============ */}
        <section className="t2-scene" data-scene="hero" aria-label="פתיח">
          <div className="t2-rail" aria-hidden="true" />
          <span className="t2-stamp-giant" aria-hidden="true">
            00:23:41
          </span>
          <div className="t2-inner t2-hero-grid">
            <div>
              <p className="t2-slug" data-reveal>{COPY.slugs.hero}</p>
              <p className="t2-eyebrow" data-reveal>
                {COPY.promise}
              </p>
              <h1 data-reveal>
                {COPY.h1_before}{" "}
                <span className="t2-nowrap" style={{ position: "relative" }}>
                  {COPY.h1_circled}
                  <HandCircle />
                </span>{" "}
                {COPY.h1_after}
              </h1>
              <p className="t2-lede" data-reveal style={{ marginBlockStart: "1.1rem" }}>
                שעתיים של הרצאה הן אלף רגעים שהולכים לאיבוד. B Notes מקליט,
                מתמלל ומעגן כל משפט לשנייה שבה נאמר — כדי שתמיד תוכלי לחזור
                בדיוק לשם.
              </p>
              <p data-reveal style={{ marginBlockStart: "1.6rem" }}>
                <a href="#proof" className="t2-chip" style={{ display: "inline-flex", alignItems: "center" }}>
                  לצפות בהדגמה ↓
                </a>
              </p>
            </div>
            <div className="t2-live-card" data-reveal>
              <div className="t2-live-head">
                <span className="t2-live-dot">
                  <HandRing />
                </span>
                <span>מקליט את ההרצאה</span>
                <time className="t2-stamp" style={{ marginInlineStart: "auto" }}>
                  00:23:41
                </time>
              </div>
              {fixtureTranscript.slice(0, 3).map((row, i) => (
                <p
                  key={row.t}
                  className={`t2-transcript-row${i === 1 ? " is-current" : ""}`}
                >
                  <time>{row.t}</time>
                  <span>{row.text}</span>
                </p>
              ))}
              <InkSeismograph />
            </div>
          </div>
        </section>

        {/* ============ scene 2 · SM-1 — ההרצאה נופלת למקומה ============ */}
        <section
          className="t2-scene"
          data-scene="signature"
          id="signature"
          aria-label="ההרצאה נופלת למקומה"
        >
          <div className="t2-rail" aria-hidden="true" />
          <div className="t2-inner">
            <p className="t2-slug" data-reveal>{COPY.slugs.signature}</p>
            <h2 data-reveal>{COPY.peak}</h2>
            <p className="t2-lede" data-reveal style={{ marginBlockStart: "0.7rem" }}>
              {COPY.peak_sub}
            </p>
            <div className="t2-sm1-stage" aria-hidden="true">
              {SM1_FRAGMENTS.map((f, i) => (
                <span className="t2-frag" data-f={i} key={f.t}>
                  {i === 2 && <span className="t2-tape" />}
                  {f.text}
                  <span className="t2-stamp">{f.t}</span>
                </span>
              ))}
            </div>
            {/* choreography sentinels */}
            <div data-sm1="lock" style={{ height: 1 }} />
            <div data-sm1="card" style={{ height: 1 }} />
            <p data-reveal>
              <button className="t2-share-btn" data-share="story" type="button">
                שלחי את זה למי שמקליטה הרצאות
              </button>
            </p>
          </div>
        </section>

        {/* ============ scene 3 · proof — the fixture ============ */}
        <section
          className="t2-scene"
          data-scene="proof"
          id="proof"
          aria-label="הדגמה"
        >
          <div className="t2-rail" aria-hidden="true" />
          <div className="t2-inner">
            <p className="t2-slug" data-reveal>{COPY.slugs.proof}</p>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <h2 data-reveal>שאלי את ההרצאה</h2>
              <ScribbleArrow />
              <span style={{ color: "#9dc2d6", fontSize: "0.813rem" }}>
                מהדיבור — למחברת
              </span>
            </div>
            <p
              data-reveal
              style={{ color: "#8a8578", fontSize: "0.813rem", marginBlock: "0.5rem 1.2rem" }}
            >
              הדגמה עריכתית מוקלטת מראש · הרצאה לדוגמה · ברישיון
            </p>
            <div className="t2-proof-frame" data-reveal>
              <div
                role="group"
                aria-label="שאלות מוכנות"
                style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}
              >
                {fixtureQA.map((qa, i) => (
                  <button
                    key={qa.id}
                    type="button"
                    className={`t2-chip${i === 0 ? " is-accent" : ""}`}
                    data-qa={qa.id}
                    aria-pressed={i === 0 ? "true" : "false"}
                  >
                    {qa.question}
                  </button>
                ))}
              </div>
              {fixtureQA.map((qa, i) => (
                <div
                  key={qa.id}
                  className="t2-answer"
                  data-answer={qa.id}
                  hidden={i !== 0}
                >
                  <p>{qa.answer}</p>
                  <button className="t2-cite" type="button" data-cite={qa.citeT}>
                    ↩ קפיצה לרגע <time className="t2-stamp">{qa.citeT}</time>
                  </button>
                </div>
              ))}
              <div
                style={{
                  marginBlockStart: "1.4rem",
                  borderBlockStart: "1px solid #35353b",
                  paddingBlockStart: "1rem",
                }}
              >
                {fixtureTranscript.map((row) => (
                  <p
                    key={row.t}
                    className="t2-transcript-row t2-quote-row"
                    data-quote-t={row.t}
                  >
                    <time>{row.t}</time>
                    <span>{row.text}</span>
                  </p>
                ))}
              </div>
              <p data-proof-share hidden style={{ marginBlockStart: "1rem" }}>
                <button className="t2-share-btn" data-share="proof" type="button">
                  שווה לשלוח למישהי שלומדת לאותו מבחן
                </button>
              </p>
            </div>
            <p data-reveal style={{ marginBlockStart: "1.1rem" }}>
              <a href="#install" className="t2-chip">
                רוצה את זה על ההרצאות שלך?
              </a>
            </p>
          </div>
        </section>

        {/* ============ scene 4 · the loop ============ */}
        <section className="t2-scene t2-light t2-dawn" data-scene="loop" aria-label="הלולאה">
          <div className="t2-rail" aria-hidden="true" />
          <div className="t2-inner">
            <p className="t2-slug" data-reveal>{COPY.slugs.loop}</p>
            <h2 data-reveal>{COPY.loop_title}</h2>
            <p className="t2-lede" data-reveal style={{ marginBlockStart: "0.7rem" }}>
              אותו רגע מההרצאה הופך לכרטיס חזרה בתוכנית הלמידה, ומסומן על מפת
              הפערים שלך.
            </p>
            <div className="t2-duo" style={{ marginBlockStart: "1.6rem" }}>
              <div className="t2-study-card" data-reveal>
                <p style={{ fontWeight: 700 }}>כרטיס חזרה · סטטיסטיקה</p>
                <p style={{ color: "var(--t2-cream-soft)", marginBlockStart: "0.5rem" }}>
                  מה מתאר השיפוע ברגרסיה לינארית?
                </p>
                <p className="t2-stamp" style={{ color: "var(--t2-digital)", marginBlockStart: "0.8rem" }}>
                  23:41
                </p>
              </div>
              <div className="t2-study-card" data-reveal style={{ transform: "rotate(-0.25deg)" }}>
                <p style={{ fontWeight: 700 }}>מפת פערים</p>
                <p style={{ color: "var(--t2-cream-soft)", marginBlockStart: "0.5rem" }}>
                  רגרסיה — נושא שדורש עוד סבב אחד.
                </p>
                <div className="t2-gap-strip" aria-hidden="true">
                  <span />
                  <span className="is-weak" />
                  <span />
                  <span />
                </div>
              </div>
            </div>
            <p data-reveal style={{ marginBlockStart: "1.2rem" }}>
              <a href="/app" style={{ color: "var(--t2-digital)" }}>
                לאזור האישי ←
              </a>
            </p>
          </div>
        </section>

        {/* ============ scene 5 · trust — calm, no hand marks ============ */}
        <section
          className="t2-scene t2-scene--trust t2-light"
          data-scene="trust"
          aria-label="אמון ופרטיות"
        >
          <div className="t2-inner" style={{ maxWidth: "50rem" }}>
            <p className="t2-slug" data-reveal>{COPY.slugs.trust}</p>
            <h2 data-reveal>מה לא קורה לחומר שלך</h2>
            <div style={{ marginBlockStart: "1.4rem" }} data-reveal>
              {TRUST.map((item) => (
                <details className="t2-trust-item" key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
            <p style={{ marginBlockStart: "1.1rem", fontSize: "0.875rem" }} data-reveal>
              <a href="/#privacy" style={{ color: "var(--t2-digital)" }}>
                למדיניות המלאה
              </a>
            </p>
          </div>
        </section>

        {/* ============ scene 6 · install — station on the rail ============ */}
        <section
          className="t2-scene t2-light"
          data-scene="install"
          id="install"
          aria-label="התקנה"
        >
          <div className="t2-rail" aria-hidden="true" />
          <div className="t2-inner">
            <div className="t2-station" data-reveal>
              <p className="t2-slug" data-reveal>{COPY.slugs.install}</p>
              <h2>{COPY.install_title}</h2>
              <p style={{ color: "var(--t2-cream-soft)", marginBlock: "0.8rem 1.4rem" }}>
                ההרצאה הראשונה מתומללת תוך דקות.
              </p>

              <div className="t2-only-desktop">
                <a className="t2-cta-primary" href={CWS_URL} data-cws>
                  התקנת B Notes ל-Chrome
                </a>
                <span className="t2-endorse">מבית B You</span>
                <p style={{ marginBlockStart: "0.9rem", fontSize: "0.938rem" }}>
                  <a href="/app" style={{ color: "var(--t2-digital)" }}>
                    או צרי חשבון באזור האישי — 3 שעות ניסוי חינם ←
                  </a>
                </p>
              </div>

              <div className="t2-only-mobile t2-handoff">
                <button className="t2-share-btn" data-share="self" type="button">
                  שלחי לעצמך קישור להמשך מהמחשב
                </button>
                <button className="t2-share-btn" data-copy type="button">
                  העתקת קישור
                </button>
                <a className="t2-share-btn" href="#proof" style={{ textAlign: "center" }}>
                  לצפות בהדגמה עכשיו
                </a>
              </div>

              <details className="t2-explainer" data-explainer>
                <summary style={{ cursor: "pointer", color: "var(--t2-digital)" }}>
                  מה בדיוק מותקן, ואילו הרשאות זה מבקש?
                </summary>
                <p style={{ marginBlockStart: "0.8rem" }}>
                  תוסף Chrome לדסקטופ. בעת ההתקנה Chrome יציג בקשת הרשאות —
                  למשל:
                </p>
                <p className="t2-chrome-quote">
                  ״לקרוא ולשנות את הנתונים שלך באתרים שבהם אתה מבקר״
                </p>
                <p>
                  אצלנו זה אומר דבר אחד: הקלטת הטאב בזמן הרצאה שאת בחרת להקליט.
                  האודיו לא נשמר, ושום דבר לא נאסף מחוץ להרצאה.
                </p>
                <p style={{ marginBlockStart: "0.6rem" }}>
                  החנות חסומה במחשב של המוסד? נסי בפרופיל Chrome אישי — זה
                  המסלול הנפוץ בקמפוסים.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* ============ scene 7 · invite — the shared moment ============ */}
        <section className="t2-scene t2-light" data-scene="invite" aria-label="שיתוף">
          <div className="t2-inner">
            <p className="t2-slug" data-reveal>{COPY.slugs.invite}</p>
            <h2 data-reveal>{COPY.invite_title}</h2>
            <div
              style={{
                display: "grid",
                gap: "2rem",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                marginBlockStart: "1.6rem",
                alignItems: "start",
              }}
            >
              <div className="t2-insight-card" data-reveal>
                <span className="t2-stamp">47:15</span>
                <p style={{ fontSize: "1.125rem", fontWeight: 600, marginBlockStart: "0.6rem" }}>
                  ״מתאם לא אומר סיבתיות — רק כיוון ועוצמה של קשר.״
                </p>
                <p style={{ color: "#6b6759", fontSize: "0.813rem", marginBlockStart: "0.7rem" }}>
                  רגע מתוך הרצאה · <bdi>B Notes</bdi>
                </p>
              </div>
              <div>
                <div className="t2-film" data-reveal>
                  {/* gesture-gated: 0 video bytes before tap (budget: 0 eager video) */}
                  <img
                    className="t2-film-poster"
                    src="/media/mp1/poster-16x9.webp"
                    width={1280}
                    height={720}
                    alt="פתקים מעופפים ננעלים על ציר זמן — פוסטר סרט השיתוף"
                    loading="lazy"
                  />
                  <button className="t2-film-play" type="button" data-film-play>
                    ▶ {COPY.peak} · 12 שנ׳
                  </button>
                </div>
                <div className="t2-share-row" data-reveal>
                  <button className="t2-share-btn" data-share="insight" type="button">
                    שיתוף הכרטיס
                  </button>
                  <button className="t2-share-btn" data-share="story" type="button">
                    שיתוף הסרטון בוואטסאפ
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
