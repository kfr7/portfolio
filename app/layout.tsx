import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://kianranjbar.com"),
  title: "Kian Ranjbar | Software Engineer",
  description:
    "Kian Ranjbar is a software engineer in Los Angeles building distributed systems, data infrastructure, AI-powered products and production web applications.",
  keywords: [
    "Kian Ranjbar",
    "Software Engineer",
    "Full-Stack Engineer",
    "Web Developer",
    "React",
    "Next.js",
    "Kotlin",
    "Los Angeles",
  ],
  authors: [{ name: "Kian Ranjbar" }],
  openGraph: {
    title: "Kian Ranjbar | Software Engineer",
    description:
      "Software engineer in Los Angeles building distributed systems, data infrastructure and AI-powered products.",
    url: "https://kianranjbar.com",
    type: "website",
    images: ["/headshot.jpeg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
