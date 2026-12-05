// PLANTED ISSUE (title_description): no metadata at all, so the title is the bare site name,
// the same as other pages, and there is no description

export default function Features() {
  return (
    <>
      <section className="hero">
        {/* PLANTED ISSUE (headings): two H1s on one page */}
        <h1 className="display">Features</h1>
        <h1 className="lede">Everything in Fernway, and nothing you will not use.</h1>
      </section>
      <section className="section">
        <div className="grid">
          <div className="card"><h3>Capture anywhere</h3><p>Add a task from the menu bar, a shortcut or an email forward.</p></div>
          <div className="card"><h3>Morning pick</h3><p>Choose three tasks for the day in under a minute.</p></div>
          <div className="card"><h3>Gentle carry over</h3><p>Unfinished tasks move to tomorrow quietly.</p></div>
          <div className="card"><h3>Calendar view</h3><p>See meetings beside your three tasks.</p></div>
        </div>
      </section>
    </>
  );
}
