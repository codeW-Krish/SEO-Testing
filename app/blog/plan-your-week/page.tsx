export const metadata = {
  title: "How to Plan Your Week in 10 Minutes | Fernway",
  description:
    "Plan your week in ten minutes with a simple Sunday routine: empty your head, pick the big three tasks, and leave room for what comes up.",
  alternates: { canonical: "/blog/plan-your-week" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": "https://seo-testing-website.vercel.app/blog/plan-your-week#article",
  url: "https://seo-testing-website.vercel.app/blog/plan-your-week",
  mainEntityOfPage: "https://seo-testing-website.vercel.app/blog/plan-your-week",
  headline: "How to plan your week in ten minutes",
  description:
    "Planning a week does not need an hour. Set a timer for ten minutes on Sunday evening.",
  datePublished: "2026-12-01",
  timeRequired: "PT2M",
  inLanguage: "en",
  author: { "@id": "https://seo-testing-website.vercel.app/#organization" },
  publisher: { "@id": "https://seo-testing-website.vercel.app/#organization" },
  isPartOf: { "@id": "https://seo-testing-website.vercel.app/blog#blog" },
};

export default function PlanYourWeek() {
  return (
    <article className="prose">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <span className="tag"><i />Blog</span>
      <h1>How to plan your week in ten minutes</h1>
      <p className="fine">December 1, 2026 · 2 min read</p>
      <p>Planning a week does not need an hour. Set a timer for ten minutes on Sunday evening.</p>
      <h2>Empty your head</h2>
      <p>Write down everything on your mind for three minutes. Do not sort it yet.</p>
      <h2>Pick the big three</h2>
      <p>Circle the three tasks that would make the week a good one. Put one on Monday.</p>
      <h2>Leave room</h2>
      <p>Keep Friday afternoon empty. Something always comes up.</p>
    </article>
  );
}
