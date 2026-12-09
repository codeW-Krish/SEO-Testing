import Link from "next/link";

export const metadata = {
  title: "Blog | Fernway",
  description: "Short notes on planning a calmer week, from the people who make Fernway.",
  alternates: { canonical: "/blog" },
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
      "@type": "Blog",
      "@id": "https://seo-testing-website.vercel.app/blog#blog",
      url: "https://seo-testing-website.vercel.app/blog",
      name: "Notes on planning a calmer week.",
      description: "Short notes on planning a calmer week, from the people who make Fernway.",
      inLanguage: "en",
      isPartOf: { "@id": "https://seo-testing-website.vercel.app/#website" },
      publisher: { "@id": "https://seo-testing-website.vercel.app/#organization" },
      blogPost: [
        {
          "@type": "BlogPosting",
          "@id": "https://seo-testing-website.vercel.app/blog/plan-your-week#article",
          headline: "How to plan your week in ten minutes",
          url: "https://seo-testing-website.vercel.app/blog/plan-your-week",
          datePublished: "2026-12-01",
        },
        {
          "@type": "BlogPosting",
          "@id": "https://seo-testing-website.vercel.app/blog/focus-habits#article",
          headline: "Five focus habits that actually stick",
          url: "https://seo-testing-website.vercel.app/blog/focus-habits",
          datePublished: "2026-11-24",
        },
      ],
    },
  ],
};

const posts = [
  { href: "/blog/plan-your-week", date: "Dec 1, 2026", title: "How to plan your week in ten minutes", read: "2 min" },
  { href: "/blog/focus-habits", date: "Nov 24, 2026", title: "Five focus habits that actually stick", read: "6 min" },
];

export default function Blog() {
  return (
    <section className="prose">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <span className="tag"><i />Blog</span>
      <h1>Notes on planning a calmer week.</h1>
      <p className="fine">From the people who make Fernway.</p>
      <h2 style={{ position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", border: 0 }}>Blog</h2>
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
