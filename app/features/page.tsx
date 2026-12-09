export const metadata = {
  title: "Fernway Features: Quick Capture, Morning Pick and More",
  description:
    "See what Fernway does: quick capture, a three-task morning pick, gentle carry over of unfinished tasks and a calendar view beside your meetings.",
  alternates: { canonical: "/features" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://seo-testing-website.vercel.app/#organization",
      name: "Fernway",
      url: "https://seo-testing-website.vercel.app/",
    },
    {
      "@type": "WebSite",
      "@id": "https://seo-testing-website.vercel.app/#website",
      url: "https://seo-testing-website.vercel.app/",
      name: "Fernway",
      publisher: { "@id": "https://seo-testing-website.vercel.app/#organization" },
    },
    {
      "@type": "WebPage",
      "@id": "https://seo-testing-website.vercel.app/features#webpage",
      url: "https://seo-testing-website.vercel.app/features",
      name: "Features",
      description: "Everything in Fernway, and nothing you will not use.",
      inLanguage: "en",
      isPartOf: { "@id": "https://seo-testing-website.vercel.app/#website" },
      about: { "@id": "https://seo-testing-website.vercel.app/#organization" },
    },
  ],
};

const features = [
  ["⌘", "Quick capture", "From the menu bar or a shortcut"],
  ["3", "Morning pick", "Three tasks, under a minute"],
  ["→", "Gentle carry over", "Unfinished tasks move quietly"],
  ["▦", "Calendar view", "Meetings beside your three tasks"],
];

export default function Features() {
  return (
    <section className="hero">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="hero__words">
        <h1 className="hero__line">Features</h1>
        <h1 className="hero__sub">Everything in Fernway, and nothing you will not use.</h1>
      </div>
      <div className="block" style={{ paddingTop: 0 }}>
        <div className="flist">
          <ul className="flist__g">
            {features.map(([icon, title, sub]) => (
              <li key={title} className="fl">
                <span className="fl__ic" aria-hidden>{icon}</span>
                <span className="fl__t"><b>{title}</b><small>{sub}</small></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
