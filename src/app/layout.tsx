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
  metadataBase: new URL("https://benhrnndz-vid-editor.vercel.app"),
  title: `${PORTFOLIO.profile.name} — ${PORTFOLIO.profile.role}`,
  description: PORTFOLIO.profile.subheadline,
  openGraph: {
    url: "https://benhrnndz-vid-editor.vercel.app",
    title: `${PORTFOLIO.profile.name} — ${PORTFOLIO.profile.role}`,
    description: PORTFOLIO.profile.subheadline,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PORTFOLIO.profile.name} — ${PORTFOLIO.profile.role}`,
    description: PORTFOLIO.profile.subheadline,
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.add('light');document.documentElement.classList.remove('dark');}else{document.documentElement.classList.add('dark');document.documentElement.classList.remove('light');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} dark`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="font-sans antialiased bg-bg text-fg">
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
