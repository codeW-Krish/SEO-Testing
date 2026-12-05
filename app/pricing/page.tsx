import Link from "next/link";

// PLANTED ISSUE (indexable): a public pricing page told not to be indexed
export const metadata = {
  title: "Pricing | Fernway",
  description: "Fernway is free for one person. Pro adds sync across devices and shared weeks for $6 a month.",
  robots: { index: false, follow: false },
};

export default function Pricing() {
  return (
    <>
      <section className="hero">
        <h1 className="display">Simple pricing.</h1>
        <p className="lede">Free for one person, forever. Pay only when you want sync or a shared week.</p>
      </section>
      <section className="section">
        <div className="grid">
          <div className="card"><h3>Free</h3><div className="price">$0</div><p>One device, unlimited tasks, the morning pick.</p><Link href="/" className="btn btn--soft">Start free</Link></div>
          <div className="card card--me"><h3>Pro</h3><div className="price">$6</div><p>Per month. Sync on every device, shared weeks and calendar view.</p><Link href="/" className="btn btn--ink">Try Pro</Link></div>
        </div>
      </section>
    </>
  );
}
