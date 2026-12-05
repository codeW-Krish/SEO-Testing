// PLANTED ISSUES:
// - canonical: points at the pricing page instead of this post
// - images: no alt text
// - structured_data: an FAQ section with no FAQPage schema, and no Article schema
// - title_description: the description is far too long
export const metadata = {
  title: "Five focus habits that actually stick | Fernway",
  description:
    "In this article we are going to talk about focus habits and how focus habits can help you focus better at work and at home with habits for focus that are simple and easy and that you can start using today to focus on what matters most in your life and your work every day of the week.",
  alternates: { canonical: "/pricing" },
};

export default function FocusHabits() {
  return (
    <article className="prose">
      <span className="tag"><i />Blog</span>
      <h1>Five focus habits that actually stick</h1>
      <p className="fine">November 24, 2026 · 6 min read</p>
      <p>Most focus advice fails because it asks for a new life. These five habits ask for a few minutes. Each one is small enough to try tomorrow and keep for a year, and together they protect the hours where your best work happens.</p>
      <img src="/desk.svg" width={680} height={380} />

      <h2>1. Decide the night before</h2>
      <p>Choose tomorrow’s first task before you close the laptop. When the morning starts with a decision already made, you skip the twenty minutes of checking email that usually decide for you. Write the task on paper or pin it at the top of your planner so it is the first thing you see.</p>

      <h2>2. Work in ninety minute blocks</h2>
      <p>Attention rises and falls in cycles of roughly ninety minutes. Plan one deep block in the morning and one after lunch, and keep meetings outside them. Two protected blocks a day add up to fifteen hours of real work in a week, which is more than most people manage.</p>

      <h2>3. Keep one window open</h2>
      <p>Close every tab and app that is not part of the task. If you need to look something up, write it down and look it up at the end of the block. The cost of switching is not the seconds it takes, it is the minutes it takes to get back to where you were.</p>
      <img src="/timer.svg" width={680} height={380} />

      <h2>4. Batch the small things</h2>
      <p>Replies, invoices and quick fixes go into one thirty minute slot late in the day. Small tasks feel urgent, but very few of them are. Batching them means they get done without breaking the blocks that matter.</p>

      <h2>5. End with a shutdown note</h2>
      <p>Before you stop, write two lines: what you finished and what comes next. It takes a minute, it lets your mind let go of work for the evening, and it gives tomorrow’s first decision a head start.</p>

      <h2>Frequently asked questions</h2>
      <h3>How long does it take to build a focus habit?</h3>
      <p>Most people feel a difference within two weeks if they keep the habit small and do it every working day.</p>
      <h3>What if my job is full of meetings?</h3>
      <p>Start with one protected block a week and grow it. Even one block changes what you can finish.</p>
      <h3>Do I need a special app?</h3>
      <p>No. Paper works. A planner like Fernway just makes the morning pick and the shutdown note quicker.</p>
    </article>
  );
}
