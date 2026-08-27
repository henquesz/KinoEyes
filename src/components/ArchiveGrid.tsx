"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/lib/projects";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Mosaico irregular estilo "artboard": 4 faixas de 3 quadros, com larguras e
 * alturas alternadas. As classes ficam escritas por extenso para o Tailwind
 * conseguir encontrá-las na varredura.
 */
const layout = [
  "col-span-2 row-span-4 md:col-span-5 md:row-span-4",
  "col-span-1 row-span-3 md:col-span-4 md:row-span-4",
  "col-span-1 row-span-3 md:col-span-3 md:row-span-4",

  "col-span-2 row-span-4 md:col-span-3 md:row-span-5",
  "col-span-1 row-span-3 md:col-span-5 md:row-span-5",
  "col-span-1 row-span-3 md:col-span-4 md:row-span-5",

  "col-span-2 row-span-4 md:col-span-4 md:row-span-4",
  "col-span-1 row-span-3 md:col-span-3 md:row-span-4",
  "col-span-1 row-span-3 md:col-span-5 md:row-span-4",

  "col-span-2 row-span-4 md:col-span-5 md:row-span-5",
  "col-span-1 row-span-3 md:col-span-3 md:row-span-5",
  "col-span-1 row-span-3 md:col-span-4 md:row-span-5",
];

export default function ArchiveGrid() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;

    if (prefersReducedMotion()) {
      gsap.set(root.querySelectorAll(".tile"), {
        clipPath: "inset(0% 0% 0% 0%)",
      });
      gsap.set(root.querySelectorAll(".tile-media"), {
        scale: 1,
        filter: "blur(0px) brightness(1) contrast(1.1)",
      });
      gsap.set(root.querySelectorAll(".tile-meta"), { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const tiles = gsap.utils.toArray<HTMLElement>(".tile");

      tiles.forEach((tile, i) => {
        const media = tile.querySelector(".tile-media");
        const meta = tile.querySelectorAll(".tile-meta");
        const stagger = (i % 3) * 0.09;

        // Entrada: cortina de baixo pra cima + foco entrando (blur -> nítido)
        const tl = gsap.timeline({
          scrollTrigger: { trigger: tile, start: "top 90%", once: true },
        });

        tl.fromTo(
          tile,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.15,
            ease: "power3.inOut",
          },
          stagger
        )
          .fromTo(
            media,
            {
              scale: 1.45,
              filter: "blur(18px) brightness(0.18) contrast(1.8)",
            },
            {
              scale: 1,
              filter: "blur(0px) brightness(1) contrast(1.1)",
              duration: 1.7,
              ease: "power3.out",
            },
            stagger
          )
          .fromTo(
            meta,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
            stagger + 0.55
          );

        // Parallax: a imagem tem sobra de 12% pra deslizar dentro do quadro
        gsap.fromTo(
          media,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: tile,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* sem JS, os quadros ficam visíveis do mesmo jeito */}
      <noscript>
        <style>{`.archive .tile{clip-path:none!important}
.archive .tile-media{transform:none!important;filter:grayscale(1) contrast(1.1)!important}
.archive .tile-meta{opacity:1!important}`}</style>
      </noscript>

      <div
        ref={rootRef}
        className="archive grid auto-rows-[16vw] grid-cols-2 gap-[3px] bg-line-strong p-[3px] md:auto-rows-[5.6vw] md:grid-cols-12"
      >
        {projects.map((project, i) => (
          <Link
            key={project.slug}
            href={`/trabalho/${project.slug}`}
            data-cursor="Abrir"
            aria-label={`${project.title} — ${project.category}`}
            className={`tile group relative overflow-hidden bg-ink ${layout[i]}`}
          >
            <div className="tile-media absolute -inset-[6%]">
              <Image
                src={project.cover}
                alt={project.title}
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover grayscale transition-[transform,filter] duration-[1200ms] ease-out group-hover:scale-[1.05] group-hover:brightness-110"
              />
            </div>

            {/* névoa/vinheta interna do quadro */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-ink/35 opacity-90 transition-opacity duration-700 group-hover:opacity-60" />
            <div className="pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-700 group-hover:opacity-100 [background:repeating-linear-gradient(to_bottom,rgba(237,231,217,0.10)_0px,rgba(237,231,217,0.10)_1px,transparent_1px,transparent_4px)]" />
            {/* moldura fina que acende no hover */}
            <div className="pointer-events-none absolute inset-0 border border-transparent transition-colors duration-500 group-hover:border-bone/40" />

            <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-3 md:p-4">
              <div className="tile-meta flex items-start justify-between gap-2 opacity-0">
                <span className="eyebrow text-[9px] text-bone/85 md:text-[10px]">
                  N{"\u00BA"} {project.frame}
                </span>
                <span className="eyebrow hidden text-[9px] text-bone/85 sm:inline md:text-[10px]">
                  {project.category}
                </span>
              </div>

              <div className="tile-meta opacity-0">
                <h3 className="font-display text-base italic leading-tight text-bone md:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-1 max-w-[26ch] translate-y-1 text-[11px] leading-snug text-bone-dim opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:text-xs">
                  {project.synopsis}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
