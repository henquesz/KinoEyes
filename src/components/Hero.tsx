"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { projects } from "@/lib/projects";
import { prefersReducedMotion } from "@/lib/motion";

const lines = ["Rafaela", "Neves"];

export default function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set(
          [
            ".hero-eyebrow",
            ".hero-line span",
            ".hero-tagline",
            ".hero-scroll",
            ".hero-bg",
          ],
          { opacity: 1, y: 0, yPercent: 0 }
        );
        return;
      }

      const tl = gsap.timeline({ delay: 1.9 });

      tl.to(".hero-eyebrow", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
      })
        .to(
          ".hero-line span",
          {
            yPercent: 0,
            duration: 1.1,
            stagger: 0.12,
            ease: "power4.out",
          },
          "-=0.5"
        )
        .to(
          ".hero-tagline",
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          "-=0.6"
        )
        .to(
          ".hero-scroll",
          { opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.4"
        )
        .to(
          ".hero-bg",
          { opacity: 1, duration: 1.6, ease: "power2.out" },
          0
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative flex h-[100svh] min-h-[640px] w-full flex-col justify-between overflow-hidden bg-ink"
    >
      <div className="hero-bg absolute inset-0 opacity-0">
        <Image
          src={projects[6].cover}
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover object-[50%_20%] grayscale"
        />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
      </div>

      <div className="relative z-10 mt-24 flex items-start justify-between px-6 md:mt-28 md:px-10">
        <p className="hero-eyebrow eyebrow max-w-[14rem] translate-y-3 opacity-0 text-bone-dim">
          São Paulo, Brasil — fotografia editorial &amp; documental
        </p>
        <p className="hero-eyebrow eyebrow translate-y-3 opacity-0 text-right text-bone-dim">
          Disponível
          <br />
          para freelance
        </p>
      </div>

      <div className="relative z-10 px-6 md:px-10">
        {lines.map((line) => (
          <div key={line} className="hero-line overflow-hidden">
            <span
              className="block translate-y-[105%] font-display text-[17vw] font-light leading-[0.86] tracking-tight text-bone md:text-[10.5vw]"
              style={{ willChange: "transform" }}
            >
              {line}
            </span>
          </div>
        ))}
        <p className="hero-tagline mt-6 max-w-md translate-y-3 font-display text-lg italic text-bone-dim opacity-0 md:text-xl">
          Retrato, rua e o cotidiano — registrados em quadro, um rolo por vez.
        </p>
      </div>

      <div className="hero-scroll relative z-10 flex items-center justify-between px-6 pb-8 opacity-0 md:px-10 md:pb-10">
        <div className="flex items-center gap-3">
          <span className="h-8 w-px animate-pulse bg-line-strong" />
          <span className="eyebrow text-bone-dim">Role para o rolo</span>
        </div>
        <span className="eyebrow text-bone-dim">
          Rolo 01 / {String(projects.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
}
