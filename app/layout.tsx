import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const title = "Zeeshan Gul | Frontend Developer";
const description =
  "Frontend developer from Pakistan building and shipping real web apps with React, Next.js and TypeScript, exploring cybersecurity and AI. Seven finished, live projects including Shop Inventory & Billing System, StudyBuddy PK, GitHub Profile Analyzer, RateCheck PK, WebSec Checker and PhishGuard.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Zeeshan Gul",
    "Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Cybersecurity",
    "Pakistan",
  ],
  authors: [{ name: "Zeeshan Gul", url: "https://github.com/ZeeshanGul404" }],
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Zeeshan Gul",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: browser extensions (e.g. Bitdefender's
    // bis_skin_checked / bis_register attributes) inject attributes into
    // <html>/<body> before React hydrates, which otherwise triggers a
    // hydration-mismatch console error in dev. This only silences
    // attribute differences on these two elements, nothing else.
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
