// PLANTED ISSUES:
// - content_length: a thin post, well under 300 words
// - canonical: none set
// - structured_data: no Article schema
// - title_description: the title is too short and the description is missing
export const metadata = { title: "Plan" };

export default function PlanYourWeek() {
  return (
    <article className="prose">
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
