"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export default function FilmProgress() {
  const fillRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const pct = max > 0 ? Math.min(1, doc.scrollTop / max) : 0;
      if (fillRef.current) {
        fillRef.current.style.height = `${pct * 100}%`;
      }
      if (labelRef.current) {
        labelRef.current.textContent = `${Math.round(pct * 100)
          .toString()
          .padStart(2, "0")}`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // na home nao existe scroll de pagina: o contador de rolo nao se aplica
  if (pathname === "/") return null;

  return (
    <div className="pointer-events-none fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex">
      <span className="eyebrow text-bone-dim">Rolo</span>
      <div className="relative h-32 w-px bg-line">
        <div
          ref={fillRef}
          className="absolute bottom-0 left-0 w-px bg-red transition-[height] duration-75"
        />
      </div>
      <span ref={labelRef} className="eyebrow text-bone-dim">
        00
      </span>
    </div>
  );
}
