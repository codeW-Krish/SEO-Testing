export const metadata = {
  title: "About Fernway | A Simpler Way to Plan",
  description:
    "Learn about Fernway, a simpler planner created by a small remote team to reduce planning time and make Mondays easier across four time zones.",
  alternates: { canonical: "/about" },
};

const SITE = "https://seo-testing-website.vercel.app";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE}/about#webpage`,
      url: `${SITE}/about`,
      name: "About Fernway",
      description:
        "Fernway is made by a small team that kept losing Mondays to planning. We wanted a planner that asks less of you.",
      inLanguage: "en",
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": `${SITE}/#organization` },
      mainEntity: { "@id": `${SITE}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "Fernway",
      url: `${SITE}/`,
      description: "Fernway is a calm planner for a busy week.",
    },
  ],
};

export default function About() {
  return (
    <article className="prose">
      <h1 style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>About</h1>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <span className="tag"><i />About</span>
      <h3>About us</h3>
      <p>Fernway is made by a small team that kept losing Mondays to planning. We wanted a planner that asks less of you.</p>
      <h3>Where we work</h3>
      <p>We are fully remote, spread across four time zones.</p>
    </article>
  );
}
