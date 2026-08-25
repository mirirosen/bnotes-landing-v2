import type { Metadata } from "next";
import { Heebo, IBM_Plex_Mono } from "next/font/google";
import { T2Cinema } from "@/components/t2/T2Cinema";
import "./t2/t2.css";

/**
 * The home IS the journey, and the journey ends at the door (owner
 * decision, 25.8): tunnel → doorway of light → the choice. The full
 * seven-station version remains at /t2; the pre-journey site at /classic.
 */
const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
  weight: ["500", "900"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "B Notes — הרגע המדויק",
  description:
    "AI שלומד את ההרצאות שלך — ועונה לך מתוכן, עם מקור. כל משפט בהרצאה מקבל את הרגע המדויק שלו.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "B Notes — הרגע המדויק",
    description: "כל משפט בהרצאה מקבל את הרגע המדויק שלו.",
    locale: "he_IL",
    type: "website",
    images: [
      {
        url: "/media/mp1/og-mp1-1200x630.jpg",
        width: 1200,
        height: 630,
        alt: "הבלגן נהיה חומר — B Notes מבית B You",
      },
    ],
  },
};

export default function Home() {
  return (
    <div className={`t2 ${heebo.variable} ${plexMono.variable}`}>
      <main id="main" className="flex-1">
        <T2Cinema />
      </main>
      {/* micro-footer: one quiet line, so the doorway keeps the screen */}
      <footer
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "1.5rem",
          padding: "0.8rem 1rem",
          background: "#0b0b0d",
          color: "#8a8578",
          fontSize: "0.813rem",
        }}
      >
        <a href="/app" style={{ color: "#9dc2d6" }}>
          האזור האישי
        </a>
        <a href="/#privacy" style={{ color: "#8a8578" }}>
          מדיניות פרטיות
        </a>
        <span>© B Notes 2026 · מבית B You</span>
      </footer>
    </div>
  );
}
