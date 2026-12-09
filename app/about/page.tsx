export const metadata = {
  title: "About Fernway | A Small, Fully Remote Team",
  description:
    "Fernway is made by a small, fully remote team that kept losing Mondays to planning and wanted a planner that asks less of you.",
  alternates: { canonical: "/about" },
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
      "@type": "AboutPage",
      "@id": "https://seo-testing-website.vercel.app/about#webpage",
      url: "https://seo-testing-website.vercel.app/about",
      name: "About Fernway",
      description:
        "Fernway is made by a small team that kept losing Mondays to planning. We are fully remote, spread across four time zones.",
      inLanguage: "en",
      isPartOf: { "@id": "https://seo-testing-website.vercel.app/#website" },
      about: { "@id": "https://seo-testing-website.vercel.app/#organization" },
    },
  ],
};

export default function About() {
  return (
    <article className="prose">
      <h1 style={{ position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", border: 0 }}>About us</h1>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <span className="tag"><i />About</span>
      <h3>About us</h3>
      <p>Fernway is made by a small team that kept losing Mondays to planning. We wanted a planner that asks less of you.</p>
      <h3>Where we work</h3>
      <p>We are fully remote, spread across four time zones.</p>
    </article>
  );
}
