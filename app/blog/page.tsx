import Link from "next/link";

export const metadata = {
  title: "Blog | Fernway",
  description: "Short notes on planning a calmer week, from the people who make Fernway.",
  alternates: { canonical: "/blog" },
};

const posts = [
  { href: "/blog/plan-your-week", date: "Dec 1, 2026", title: "How to plan your week in ten minutes", read: "2 min" },
  { href: "/blog/focus-habits", date: "Nov 24, 2026", title: "Five focus habits that actually stick", read: "6 min" },
];

const SITE = "https://seo-testing-website.vercel.app";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      "@id": `${SITE}/blog#blog`,
      url: `${SITE}/blog`,
      name: "Notes on planning a calmer week.",
      description: "Short notes on planning a calmer week, from the people who make Fernway.",
      inLanguage: "en",
      isPartOf: { "@id": `${SITE}/#website` },
      publisher: { "@id": `${SITE}/#organization` },
      blogPost: [
        {
          "@type": "BlogPosting",
          "@id": `${SITE}/blog/plan-your-week#article`,
          headline: "How to plan your week in ten minutes",
          url: `${SITE}/blog/plan-your-week`,
          datePublished: "2026-12-01",
        },
        {
          "@type": "BlogPosting",
          "@id": `${SITE}/blog/focus-habits#article`,
          headline: "Five focus habits that actually stick",
          url: `${SITE}/blog/focus-habits`,
          datePublished: "2026-11-24",
        },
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

export default function Blog() {
  return (
    <section className="prose">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <span className="tag"><i />Blog</span>
      <h1>Notes on planning a calmer week.</h1>
      <h2 style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>Blog</h2>
      <p className="fine">From the people who make Fernway.</p>
      <ul className="rls" style={{ marginTop: 40 }}>
        {posts.map((post) => (
          <li key={post.href}>
            <Link href={post.href} className="rl">
              <span className="rl__d">{post.date}</span>
              <span className="rl__t">{post.title}</span>
              <span className="rl__n">{post.read}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
