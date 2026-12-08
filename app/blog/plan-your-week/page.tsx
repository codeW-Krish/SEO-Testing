export const metadata = {
  title: "How to Plan Your Week in Ten Minutes",
  description:
    "Learn a simple 10-minute weekly planning routine: empty your head, choose your big three tasks, and leave room for the unexpected.",
  alternates: { canonical: "/blog/plan-your-week" },
};

const SITE = "https://seo-testing-website.vercel.app";
const PAGE = `${SITE}/blog/plan-your-week`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE}#webpage`,
      url: PAGE,
      name: "How to plan your week in ten minutes",
      inLanguage: "en",
      isPartOf: { "@id": `${SITE}/#website` },
      breadcrumb: { "@id": `${PAGE}#breadcrumb` },
    },
    {
      "@type": "BlogPosting",
      "@id": `${PAGE}#article`,
      headline: "How to plan your week in ten minutes",
      description: "Planning a week does not need an hour. Set a timer for ten minutes on Sunday evening.",
      datePublished: "2026-12-01",
      timeRequired: "PT2M",
      inLanguage: "en",
      mainEntityOfPage: { "@id": `${PAGE}#webpage` },
      isPartOf: { "@id": `${SITE}/blog#blog` },
      author: { "@id": `${SITE}/#organization` },
      publisher: { "@id": `${SITE}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Blog", item: `${SITE}/blog` },
        { "@type": "ListItem", position: 2, name: "How to plan your week in ten minutes", item: PAGE },
      ],
    },
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "Fernway",
      url: `${SITE}/`,
    },
  ],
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
