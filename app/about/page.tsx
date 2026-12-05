// PLANTED ISSUES:
// - no_ai_block_tags: tells AI tools not to use the page
// - headings: no H1 at all, only H3s
// - content_length: well under 300 words
export const metadata = {
  title: "About Fernway",
  description: "Who makes Fernway and why.",
  other: { robots: "noai, noimageai" },
};

export default function About() {
  return (
    <article className="prose">
      <span className="tag"><i />About</span>
      <h3>About us</h3>
      <p>Fernway is made by a small team that kept losing Mondays to planning. We wanted a planner that asks less of you.</p>
      <h3>Where we work</h3>
      <p>We are fully remote, spread across four time zones.</p>
    </article>
  );
}
