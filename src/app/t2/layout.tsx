import type { Metadata } from "next";
import { Heebo, IBM_Plex_Mono } from "next/font/google";
import "./t2.css";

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
    "AI שלומד את החומר שלך — ועוזר לך ללמוד אותו נכון. כל משפט בהרצאה מקבל את הרגע המדויק שלו.",
  alternates: { canonical: "/t2" },
  // preview alias with the placeholder fixture — keep out of the index
  // until the real lesson-8 fixture ships
  robots: { index: false, follow: false },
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
        alt: "ההרצאה נופלת למקומה — B Notes מבית B You",
      },
    ],
  },
};

export default function T2Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`t2 ${heebo.variable} ${plexMono.variable}`}>{children}</div>
  );
}
