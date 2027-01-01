import Icon from "@/components/companion/Icon";

const tips = [
  {
    icon: "touch_app",
    title: "Tap any Arabic word",
    text: "Reveal its triliteral root, classical lexicon meaning, and grammar breakdown.",
  },
  {
    icon: "lock",
    title: "Private on your device",
    text: "Switch to My Reflections anytime to write notes. Everything stays local to your phone.",
  },
  {
    icon: "chat_bubble_outline",
    title: "Anonymous feedback",
    text: "Share optional session feedback at the bottom of the Reflect tab.",
  },
];

export default function Guide() {
  return (
    <section className="space-y-4 rounded-2xl border border-gold/60 bg-card-bg p-5 shadow-xs">
      <h2 className="text-[15px] font-bold uppercase tracking-wider text-primary">
        Before you begin
      </h2>
      <ul className="space-y-3.5">
        {tips.map((tip) => (
          <li key={tip.title} className="flex items-start gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-gold/50 bg-cream-bg">
              <Icon name={tip.icon} className="text-[23px]! text-primary " />
            </div>
            <div>
              <h3 className="text-[14px] font-semibold">{tip.title}</h3>
              <p className="text-[13px] leading-relaxed text-charcoal-muted">
                {tip.text}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
