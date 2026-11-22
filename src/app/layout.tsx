import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { PORTFOLIO } from "@/data/portfolio";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PORTFOLIO.profile.name} — ${PORTFOLIO.profile.role}`,
  description: PORTFOLIO.profile.subheadline,
  openGraph: {
    title: `${PORTFOLIO.profile.name} — ${PORTFOLIO.profile.role}`,
    description: PORTFOLIO.profile.subheadline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans antialiased bg-[#070709] text-[#f5f3ee] selection:bg-[#e2b46d]/30">
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
