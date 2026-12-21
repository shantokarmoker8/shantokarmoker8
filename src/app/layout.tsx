import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Shanto Karmoker | Web Application Developer",
  description:
    "Shanto Karmoker is a Web Application Developer focused on modern web applications and AI automation solutions.",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} min-h-screen antialiased`}>
        {children}
      </body>
    </html>
  );
}
