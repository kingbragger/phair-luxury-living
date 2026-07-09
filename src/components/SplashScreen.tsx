import { useEffect, useState } from "react";
import logoMark from "@/assets/phair-logo-mark.png";

export function SplashScreen() {
  const [hidden, setHidden] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("phair-splash-seen")) {
      setGone(true);
      return;
    }
    const t1 = setTimeout(() => setHidden(true), 1900);
    const t2 = setTimeout(() => {
      setGone(true);
      sessionStorage.setItem("phair-splash-seen", "1");
    }, 2600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-gradient-hero transition-opacity duration-700 ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="pointer-events-none absolute h-[36rem] w-[36rem] rounded-full bg-primary/25 blur-[120px]" />
      <div className="relative flex flex-col items-center">
        <div className="relative animate-fade-up">
          <div className="absolute inset-0 -z-10 animate-float rounded-full bg-primary/30 blur-2xl" />
          <div className="grid h-28 w-28 place-items-center rounded-3xl glass shadow-glow">
            <img src={logoMark} alt="PHAIR Lifestyle" width={72} height={72} className="h-16 w-16 object-contain" />
          </div>
        </div>
        <h1 className="mt-7 font-display text-3xl font-bold tracking-tight text-primary-foreground animate-fade-up">
          PHAIR <span className="text-gradient">Lifestyle</span>
        </h1>
        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.4em] text-primary-foreground/60">
          Premium. Curated. Yours.
        </p>
        <div className="mt-8 h-[3px] w-40 overflow-hidden rounded-full bg-primary-foreground/15">
          <div className="h-full w-1/2 rounded-full bg-gradient-primary [animation:shimmer_1.4s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}
