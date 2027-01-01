import Icon from "./Icon";

export type View = "verses" | "reflections";

const items: { view: View; icon: string; label: string }[] = [
  { view: "verses", icon: "menu_book", label: "Verses (175–178)" },
  { view: "reflections", icon: "edit_note", label: "My Reflections" },
];

export default function BottomNav({
  view,
  onChange,
}: {
  view: View;
  onChange: (v: View) => void;
}) {
  return (
    <nav className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-border-gold bg-card-bg/95 backdrop-blur-md ">
      <div className="mx-auto flex h-14 max-w-[480px] items-center px-4 font-sans ">
        {items.map((item) => (
          <button
            key={item.view}
            type="button"
            onClick={() => onChange(item.view)}
            className={`flex flex-1 flex-col items-center rounded-lg border py-1 ${view === item.view ? "border-gold/40 bg-cream-bg font-bold text-primary" : "border-transparent font-medium text-charcoal-muted"}`}
          >
            <Icon name={item.icon} className="!text-[20px]" />
            <span className="mt-0.5 text-[13px]">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
