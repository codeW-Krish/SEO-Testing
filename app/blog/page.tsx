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

export default function Blog() {
  return (
    <section className="prose">
      <span className="tag"><i />Blog</span>
      <h1>Notes on planning a calmer week.</h1>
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
