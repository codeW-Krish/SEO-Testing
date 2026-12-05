import Link from "next/link";

export const metadata = {
  title: "Blog | Fernway",
  description: "Short notes on planning a calmer week, from the people who make Fernway.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  return (
    <section className="article">
      <h1>Blog</h1>
      <p className="meta">Notes on planning a calmer week.</p>
      <div className="list">
        <Link href="/blog/plan-your-week" className="row"><strong>How to plan your week in ten minutes</strong><span>A short Sunday routine.</span></Link>
        <Link href="/blog/focus-habits" className="row"><strong>Five focus habits that actually stick</strong><span>Small changes that add up to deep work.</span></Link>
      </div>
    </section>
  );
}
