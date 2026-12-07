export const metadata = {
  title: "Fernway Features: Simple Daily Task Planning",
  description: "Explore Fernway features for focused daily planning: quick capture, morning picks, gentle task carryover, and a calendar view for meetings.",
  alternates: { canonical: "/features" },
};

const features = [
  ["⌘", "Quick capture", "From the menu bar or a shortcut"],
  ["3", "Morning pick", "Three tasks, under a minute"],
  ["→", "Gentle carry over", "Unfinished tasks move quietly"],
  ["▦", "Calendar view", "Meetings beside your three tasks"],
];

export default function Features() {
  return (
    <section className="hero">
      <div className="hero__words">
        <h1 className="hero__line">Features</h1>
        <h1 className="hero__sub">Everything in Fernway, and nothing you will not use.</h1>
      </div>
      <div className="block" style={{ paddingTop: 0 }}>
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
      </div>
    </section>
  );
}
