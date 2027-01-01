import { useEffect, useState } from "react";

export default function Preloader({ run }: { run: number }) {
  const [doneRun, setDoneRun] = useState(-1);
  const done = doneRun === run;

  useEffect(() => {
    let timer: number | undefined;
    let cancelled = false;
    const start = Date.now();
    const hideIn = (ms: number) => {
      timer = window.setTimeout(() => setDoneRun(run), ms);
    };

    if (run === 0) {
      // First visit: wait for fonts, and show for at least 1.55s
      document.fonts.ready.then(() => {
        if (!cancelled) hideIn(Math.max(0, 600 - (Date.now() - start)));
      });
    } else {
      hideIn(550);
    }
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [run]);

  return (
    <div
      role="status"
      aria-label="Loading"
      aria-hidden={done}
      className={`preloader fixed inset-0 z-50 flex flex-col items-center justify-between px-6 py-12 text-cream-bg ${done ? "is-done" : ""}`}
    >
      <div className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold/80">
        tafheem.io
      </div>

      {/* key restarts the animations on replay */}
      <div
        key={`brand-${run}`}
        className="flex flex-col items-center text-center"
      >
        <div className="preloader-fade-1 flex flex-col items-center">
          <span
            lang="ar"
            className="mb-2.5 font-arabic text-[38px] font-bold leading-tight text-gold"
          >
            تفهيم
          </span>
          <span className="font-headline text-[24px] font-bold leading-none tracking-tight text-card-bg">
            Tafheem
          </span>
        </div>
        <div className="preloader-rule my-5 h-px w-14 bg-gradient-to-r from-transparent via-gold to-transparent" />
        <p className="preloader-fade-2 text-xs font-medium uppercase tracking-[0.22em] text-cream-bg/85">
          Loading…
        </p>
      </div>

      <div
        key={`bar-${run}`}
        className="h-[2px] w-full max-w-[160px] overflow-hidden rounded-full bg-cream-bg/15"
      >
        <div className="preloader-progress-fill h-full w-full bg-gradient-to-r from-gold/70 via-gold to-cream-bg" />
      </div>
    </div>
  );
}
