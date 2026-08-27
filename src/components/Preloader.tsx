"use client";

import { useEffect, useState } from "react";

function getPrefersReduced() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [opening, setOpening] = useState(false);
  const [done, setDone] = useState(false);
  const [reduced] = useState(getPrefersReduced);

  useEffect(() => {
    if (reduced) return;

    document.body.style.overflow = "hidden";

    let raf = 0;
    const start = performance.now();
    const duration = 1500;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setOpening(true);
        window.setTimeout(() => {
          document.body.style.overflow = "";
          setDone(true);
        }, 900);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, [reduced]);

  if (reduced || done) return null;

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[200] flex items-center justify-center bg-ink transition-[clip-path] duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
      style={{
        clipPath: opening
          ? "circle(150% at 50% 50%)"
          : "circle(0.01% at 50% 50%)",
      }}
    >
      <div
        className="absolute inset-0 flex items-center justify-center bg-ink transition-opacity duration-500"
        style={{ opacity: opening ? 0 : 1 }}
      >
        <div className="flex flex-col items-center gap-6">
          <span className="eyebrow text-bone-dim">Abrindo o obturador</span>
          <span
            className="font-display text-[16vw] leading-none text-bone md:text-[9vw]"
            style={{ fontVariantNumeric: "tabular-nums" }}
          >
            {progress}
          </span>
          <div className="h-px w-40 bg-line">
            <div
              className="h-px bg-red transition-[width] duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
