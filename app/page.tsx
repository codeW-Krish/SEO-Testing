import Link from "next/link";

// PLANTED ISSUE (title_description): a title but no meta description
export const metadata = { title: "Fernway, a calm weekly planner" };

// PLANTED ISSUE (structured data): Organization schema with no @id and no url
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Fernway",
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <section className="hero">
        <span className="eyebrow">Fernway for Mac, Windows and the web</span>
        <h1 className="display">Plan the week, <em>not</em> every minute.</h1>
        <p className="lede">Fernway turns a messy task list into a calm week. Pick three things that matter each day and let the rest wait without guilt.</p>
        <div className="actions">
          <Link href="/pricing" className="btn btn--ink">Start free</Link>
          <Link href="/features" className="btn btn--soft">See how it works</Link>
        </div>
      </section>

      <div className="frame">
        <img src="/week.svg" alt="The Fernway week view with three tasks picked for each day" width={880} height={520} />
      </div>

      <section className="section">
        <h2>Less planning. <span className="serif">More done.</span></h2>
        <p>Most planners ask you to schedule everything. Fernway asks one question each morning: what are the three things that would make today a good day?</p>
        <div className="grid">
          <div className="card"><h3>Three a day</h3><p>A short daily list you can actually finish, picked from everything you have captured.</p></div>
          <div className="card"><h3>A week at a glance</h3><p>See the whole week on one screen, and drag a task to another day when plans change.</p></div>
          <div className="card"><h3>Quiet by default</h3><p>No badges, streaks or red counters. Fernway reminds you once, at the time you choose.</p></div>
        </div>
      </section>

      <section className="section">
        <h2>Loved by people with too many tabs open.</h2>
        <div className="grid">
          <div className="card card--me"><p>“I stopped rewriting my to-do list every morning. Three things, done by four.”</p><h3>Sam, product designer</h3></div>
          <div className="card card--me"><p>“The first planner that does not make me feel behind on a Monday.”</p><h3>Priya, teacher</h3></div>
        </div>
      </section>
    </>
  );
}
