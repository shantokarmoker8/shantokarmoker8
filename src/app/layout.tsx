import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shanto Karmoker | Web Application Developer",
  description:
    "Shanto Karmoker is a Web Application Developer focused on building modern web applications and AI automation solutions.",
  keywords: [
    "Shanto Karmoker",
    "Web Application Developer",
    "AI Automation",
    "React",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: "Shanto Karmoker" }],
  creator: "Shanto Karmoker",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased">{children}</body>
    </html>
  );
}
