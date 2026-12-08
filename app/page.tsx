import Link from "next/link";
export const metadata = {
  title: "Fernway: Calm Daily Planner for Busy Weeks",
  description:
    "Plan a calmer week with Fernway, a simple daily planner for Mac, Windows, and web. Choose three priorities, get one reminder, and focus.",
  alternates: { canonical: "/" },
};

const SITE = "https://seo-testing-website.vercel.app";

const organization = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "Fernway",
      description: "Fernway is a calm planner for a busy week.",
      url: `${SITE}/`,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: `${SITE}/`,
      name: "Fernway",
      description: "Fernway is a calm planner for a busy week.",
      inLanguage: "en",
      publisher: { "@id": `${SITE}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE}/#webpage`,
      url: `${SITE}/`,
      name: "Fernway, a calm weekly planner",
      description:
        "Fernway is a calm planner for a busy week. Pick three things that matter each day and let the rest wait. Free for one person.",
      inLanguage: "en",
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": `${SITE}/#organization` },
      mainEntity: { "@id": `${SITE}/#software` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE}/#software`,
      name: "Fernway",
      description:
        "Fernway is a calm planner for a busy week. Pick three things that matter each day and let the rest wait. Free for one person.",
      applicationCategory: "ProductivityApplication",
      operatingSystem: "Mac, Windows, Web",
      softwareVersion: "2.4",
      publisher: { "@id": `${SITE}/#organization` },
      offers: [
        { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD", url: `${SITE}/pricing` },
        {
          "@type": "Offer",
          name: "Pro",
          price: "6",
          priceCurrency: "USD",
          url: `${SITE}/pricing`,
          priceSpecification: { "@type": "UnitPriceSpecification", price: "6", priceCurrency: "USD", unitText: "MONTH" },
        },
      ],
    },
  ],
};

const features = [
  ["⌘", "Quick capture", "From the menu bar or a shortcut"],
  ["3", "Morning pick", "Three tasks, under a minute"],
  ["→", "Gentle carry over", "Unfinished tasks move quietly"],
  ["▦", "Week view", "Seven days on one screen"],
  ["◷", "One reminder", "At the time you choose"],
  ["✉", "Email forward", "Send a task from your inbox"],
  ["⇄", "Sync", "Every device, with Pro"],
  ["☰", "Shared weeks", "Plan with one other person"],
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />

      <section className="hero">
        <div className="hero__words">
          <Link href="/blog" className="pillnote">
            <span className="pillnote__new">New</span>How to plan your week in ten minutes →
          </Link>
          <h1 className="hero__line">Fernway is a calm planner for a busy week.</h1>
          <p className="hero__sub">Pick three things that matter each day and let the rest wait. Free for one person.</p>
          <div className="hero__actions">
            <Link href="/pricing" className="btn btn--ink">Start free</Link>
            <Link href="/features" className="btn btn--soft">See features</Link>
          </div>
          <p className="fine">Version 2.4 · Mac, Windows and the web</p>
        </div>
        <div className="hero__frame hero__frame--wide">
          <picture className="paint"><img src="/art/lilies.jpg" alt="" /></picture>
          <div className="hero__window">
            <img src="/week.svg" alt="The Fernway week view with three tasks picked for each day" width={880} height={520} />
          </div>
        </div>
      </section>

      <section className="block">
        <div className="spot">
          <div className="spot__words">
            <span className="tag"><i />Morning pick</span>
            <p className="spot__big">Three tasks a day. Done by four.</p>
            <p className="spot__t">Each morning Fernway shows what you captured and asks one question: which three would make today a good day? The rest waits, without a red counter.</p>
            <Link href="/features" className="more">How it works <span>→</span></Link>
          </div>
          <div className="spot__vis">
            <picture className="paint paint--low"><img src="/art/meadow.jpg" alt="" /></picture>
            <img src="/desk.svg" alt="A laptop on a desk showing the morning pick" width={680} height={380} />
          </div>
        </div>
        <div className="spot spot--flip">
          <div className="spot__words">
            <span className="tag"><i />Quiet by default</span>
            <p className="spot__big">No badges. No streaks. One reminder.</p>
            <p className="spot__t">Fernway reminds you once, at the time you choose, then leaves you alone. Unfinished tasks move to tomorrow quietly.</p>
          </div>
          <div className="spot__vis">
            <picture className="paint paint--left"><img src="/art/park.jpg" alt="" /></picture>
            <img src="/timer.svg" alt="A ninety minute focus timer" width={680} height={380} />
          </div>
        </div>
      </section>

      <section className="block">
        <header className="feats__head">
          <div className="feats__l">
            <span className="tag"><i />Features</span>
            <h2 className="feats__t">Everything you need,<br />nothing you will not use.</h2>
            <p className="feats__sub">What Fernway does from the first day.</p>
          </div>
        </header>
        <div className="flist">
          <ul className="flist__g">
            {features.map(([icon, title, sub]) => (
              <li key={title} className="fl">
                <span className="fl__ic" aria-hidden>{icon}</span>
                <span className="fl__t"><b>{title}</b><small>{sub}</small></span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
