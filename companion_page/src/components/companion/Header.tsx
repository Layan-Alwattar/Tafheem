export default function Header({ position = "fixed inset-x-0 top-0 z-40" }: { position?: string }) {
  return (
    <header className={`${position} h-[50px] border-b border-gold/30 bg-cream-bg/85 shadow-[0_2px_14px_rgba(112,51,70,0.04)] backdrop-blur-md`}>
      <div className="mx-auto flex h-full max-w-[480px] items-center px-4 text-[22.4px] leading-none">
        <div className="flex items-baseline gap-2">
          <span className="font-arabic font-semibold text-gold">تفهيم</span>
          <span className="font-headline font-bold tracking-tight text-primary">Tafheem</span>
        </div>
      </div>
    </header>
  );
}
