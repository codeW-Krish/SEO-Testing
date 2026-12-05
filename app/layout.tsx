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
        <header className="bar">
          <Link href="/" className="bar__brand">
            <span className="bar__mark" aria-hidden />
            <span className="bar__name">Fernway</span>
          </Link>
          <nav className="bar__links">
            <Link href="/features">Features</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/about">About</Link>
          </nav>
          <Link href="/pricing" className="btn btn--ink btn--sm">Start free</Link>
        </header>

        <main>{children}</main>

        <footer className="end">
          <div className="end__card">
            <figure className="end__art">
              <picture className="paint"><img src="/art/haystacks.jpg" alt="" /></picture>
              <span className="end__icon" aria-hidden />
            </figure>
            <div className="end__side">
              <div className="end__main">
                <p className="end__title">The calm planner for a busy week.</p>
                <p className="end__sub">Free for one person. Mac, Windows and the web. Pro is $6 a month when you want sync.</p>
                <div className="end__actions">
                  <Link href="/pricing" className="btn btn--ink">Start free</Link>
                  <Link href="/features" className="btn btn--soft">See features</Link>
                </div>
              </div>
              <div className="end__links">
                <nav>
                  <p>Product</p>
                  <Link href="/features">Features</Link>
                  <Link href="/pricing">Pricing</Link>
                </nav>
                <nav>
                  <p>Read</p>
                  <Link href="/blog">Blog</Link>
                  {/* PLANTED ISSUE (broken link): this page does not exist */}
                  <Link href="/resources">Resources</Link>
                </nav>
                <nav>
                  <p>Company</p>
                  <Link href="/about">About</Link>
                </nav>
              </div>
            </div>
          </div>
          <div className="end__base">
            <span>© 2026 Fernway</span>
            <span>A made-up product, built for SEO testing.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
