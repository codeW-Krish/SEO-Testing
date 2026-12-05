import Link from "next/link";

// PLANTED ISSUE (indexable): a public pricing page told not to be indexed
export const metadata = {
  title: "Pricing | Fernway",
  description: "Fernway is free for one person. Pro adds sync across devices and shared weeks for $6 a month.",
  robots: { index: false, follow: false },
};

export default function Pricing() {
  return (
    <section className="hero">
      <div className="hero__words">
        <span className="tag"><i />Pricing</span>
        <h1 className="hero__line">Free for one person, forever.</h1>
        <p className="hero__sub">Pay only when you want sync on every device or a week shared with someone else.</p>
      </div>
      <div className="block" style={{ paddingTop: 0 }}>
        <div className="plans">
          <div className="plan">
            <p className="plan__k">Free</p>
            <p className="plan__p">$0</p>
            <p className="plan__t">One device, unlimited tasks, the morning pick and the week view.</p>
            <Link href="/" className="btn btn--soft">Start free</Link>
          </div>
          <div className="plan plan--me">
            <p className="plan__k">Pro</p>
            <p className="plan__p">$6 <small>a month</small></p>
            <p className="plan__t">Sync on every device, shared weeks and the calendar view.</p>
            <Link href="/" className="btn btn--ink">Try Pro</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
