import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

// PLANTED ISSUE (title_description): no default description, so any page without its own has none
export const metadata: Metadata = {
  title: "Fernway",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <header className="top">
          <Link href="/" className="brand"><i aria-hidden />Fernway</Link>
          <nav>
            <Link href="/features">Features</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="foot">
          <span>© 2026 Fernway. A made-up product for SEO testing.</span>
          <nav>
            <Link href="/features">Features</Link>
            <Link href="/blog">Blog</Link>
            {/* PLANTED ISSUE (broken link): this page does not exist */}
            <Link href="/resources">Resources</Link>
          </nav>
        </footer>
      </body>
    </html>
  );
}
