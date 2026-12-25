import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammad Muiz | IT Support, Networking & Developer Portfolio",
  description:
    "Portfolio of Muhammad Muiz — IT Support Certified (Saylani), BS Information Technology student at SMIU, building skills in Computer Networking (CCNA), Cybersecurity, and Full-Stack Web & AI Development.",
  keywords: [
    "Muhammad Muiz",
    "IT Support",
    "Help Desk",
    "CCNA",
    "SMIU",
    "Saylani IT Training",
    "Networking",
    "Cybersecurity",
    "Next.js Portfolio",
  ],
  openGraph: {
    title: "Muhammad Muiz | IT Support & Networking Portfolio",
    description:
      "IT Support Certified | BSIT Student at SMIU | Building Skills in Networking (CCNA) & Cybersecurity.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#f7f9fb] text-slate-900 transition-colors duration-200 selection:bg-sky-100 selection:text-sky-900 dark:bg-[#09111a] dark:text-slate-100 dark:selection:bg-sky-900/60 dark:selection:text-sky-100">
        {children}
      </body>
    </html>
  );
}
