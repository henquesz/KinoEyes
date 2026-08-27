"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects, type Project } from "@/lib/projects";
import { galleries, type GalleryImage } from "@/lib/galleries";
import Reveal from "@/components/Reveal";
import { prefersReducedMotion } from "@/lib/motion";

/** somatorio de proporcao que uma linha da galeria tenta atingir */
const TARGET_ROW_RATIO = 2.4;

const ratioOf = (img: GalleryImage) => img.width / img.height;

/**
 * Agrupa as fotos em linhas pelo somatorio das proporcoes. Como as larguras
 * dentro da linha saem proporcionais a cada proporcao, todas as fotos da linha
 * terminam com a mesma altura e a linha fecha exata na largura disponivel — sem
 * os vazios que um grid de colunas fixas deixa quando as alturas divergem.
 */
function toRows(images: GalleryImage[]) {
  const rows: { img: GalleryImage; index: number }[][] = [];
  let row: { img: GalleryImage; index: number }[] = [];
  let sum = 0;

  images.forEach((img, index) => {
    row.push({ img, index });
    sum += ratioOf(img);
    if (sum >= TARGET_ROW_RATIO) {
      rows.push(row);
      row = [];
      sum = 0;
    }
  });
  if (row.length) rows.push(row);

  // uma foto sozinha na ultima linha seria esticada pra largura inteira e
  // ficaria gigante
  const last = rows[rows.length - 1];
  if (rows.length > 1 && last.length === 1) {
    const prev = rows[rows.length - 2];
    if (prev.length >= 3) {
      // empurra uma foto da linha de cima pra baixo: as duas ficam perto da
      // altura das demais (juntar tudo em uma linha so a deixaria baixa demais)
      last.unshift(prev.pop()!);
    } else {
      rows[rows.length - 2].push(...last);
      rows.pop();
    }
  }

  return rows;
}

export default function ProjectView({
  project,
  next,
  prev,
}: {
  project: Project;
  next: Project;
  prev: Project;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const images = galleries[project.slug] ?? [];
  const rows = toRows(images);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (prefersReducedMotion()) {
      gsap.set([".pv-eyebrow", ".pv-title span", ".pv-image", ".gal-item"], {
        opacity: 1,
        y: 0,
        yPercent: 0,
        scale: 1,
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".pv-eyebrow",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", delay: 0.15 }
      );
      gsap.fromTo(
        ".pv-title span",
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 1,
          ease: "power4.out",
          stagger: 0.08,
          delay: 0.25,
        }
      );
      gsap.fromTo(
        ".pv-image",
        { opacity: 0, scale: 1.06 },
        { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out", delay: 0.2 }
      );

      // cada foto da galeria revela quando entra na tela
      gsap.utils.toArray<HTMLElement>(".gal-item").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          }
        );
      });

      if (imgWrapRef.current) {
        gsap.to(".pv-image", {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: imgWrapRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={rootRef}>
      <section className="px-6 pt-28 md:px-10 md:pt-32">
        <Link
          href="/#trabalhos"
          data-cursor=""
          className="pv-eyebrow eyebrow inline-flex items-center gap-2 text-bone-dim opacity-0 transition-colors hover:text-red"
        >
          ← Todos os trabalhos
        </Link>

        <div className="mt-8 flex flex-col gap-4 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
          <div className="overflow-hidden">
            <h1 className="pv-title font-display text-[13vw] font-light leading-[0.92] tracking-tight text-bone md:text-[6vw]">
              <span className="block translate-y-[105%]">
                {project.title}
              </span>
            </h1>
          </div>
          <div className="flex shrink-0 gap-8">
            <div>
              <p className="eyebrow text-bone-dim">Nº</p>
              <p className="mt-1 font-display text-lg italic text-bone">
                {project.frame} / {String(projects.length).padStart(2, "0")}
              </p>
            </div>
            <div>
              <p className="eyebrow text-bone-dim">Categoria</p>
              <p className="mt-1 font-display text-lg italic text-bone">
                {project.category}
              </p>
            </div>
            <div>
              <p className="eyebrow text-bone-dim">Local</p>
              <p className="mt-1 font-display text-lg italic text-bone">
                {project.location}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div
        ref={imgWrapRef}
        className="relative mt-10 h-[62vh] w-full overflow-hidden md:h-[82vh]"
      >
        <div className="pv-image absolute inset-0 opacity-0">
          <Image
            src={project.cover}
            alt={project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
      </div>

      <section className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1fr_1fr]">
          <Reveal>
            <p className="font-display text-2xl italic leading-relaxed text-bone md:text-3xl">
              {project.synopsis}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-6">
              <p className="text-base leading-relaxed text-bone-dim md:text-lg">
                {project.description}
              </p>
              <a
                href={project.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Behance"
                className="inline-flex items-center gap-2 border-b border-red pb-1 font-display text-base italic text-bone transition-opacity hover:opacity-70"
              >
                Ver série completa no Behance ↗
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {images.length > 0 && (
        <section className="px-6 pb-20 md:px-10 md:pb-28">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-end justify-between border-b border-line pb-4">
              <span className="eyebrow text-red">(A série)</span>
              <span className="eyebrow text-bone-dim">
                {images.length} imagens
              </span>
            </div>

            {/* linhas justificadas: dentro de cada linha as larguras sao
                proporcionais a proporcao de cada foto, entao todas ficam com a
                mesma altura e a linha fecha exatamente na largura do container */}
            <div className="mt-6 flex flex-col gap-4 md:gap-5">
              {rows.map((row) => {
                const sum = row.reduce((s, r) => s + ratioOf(r.img), 0);
                return (
                  <div
                    key={row[0].index}
                    className="flex flex-col gap-4 md:flex-row md:gap-5"
                  >
                    {row.map(({ img, index }) => {
                      const ratio = ratioOf(img);
                      const share = ratio / sum;
                      return (
                        <figure
                          key={img.src}
                          className="gal-item group relative min-w-0 overflow-hidden bg-ink-2"
                          style={{
                            flexGrow: ratio,
                            flexBasis: 0,
                            aspectRatio: `${img.width} / ${img.height}`,
                          }}
                        >
                          <Image
                            src={img.src}
                            alt={`${project.title} — imagem ${index + 1}`}
                            fill
                            sizes={`(min-width: 1280px) ${Math.round(
                              share * 1152
                            )}px, (min-width: 768px) ${Math.round(
                              share * 96
                            )}vw, 100vw`}
                            className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.02]"
                          />
                          <figcaption className="eyebrow absolute left-3 top-3 text-bone/80 opacity-0 mix-blend-difference transition-opacity duration-500 group-hover:opacity-100">
                            {String(index + 1).padStart(2, "0")} /{" "}
                            {String(images.length).padStart(2, "0")}
                          </figcaption>
                        </figure>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="grid grid-cols-1 gap-px border-y border-line bg-line sm:grid-cols-2">
        {[
          { label: "Anterior", project: prev },
          { label: "Próximo", project: next },
        ].map(({ label, project: p }) => (
          <Link
            key={label}
            href={`/trabalho/${p.slug}`}
            data-cursor="Ver"
            className="group relative flex h-72 flex-col justify-between overflow-hidden bg-ink p-8"
          >
            <Image
              src={p.cover}
              alt={p.title}
              fill
              sizes="50vw"
              className="object-cover opacity-30 grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-50 group-hover:grayscale-0"
            />
            <span className="eyebrow relative z-10 text-bone-dim">
              {label}
            </span>
            <span className="relative z-10 font-display text-3xl italic text-bone md:text-4xl">
              {p.title}
            </span>
          </Link>
        ))}
      </section>
    </main>
  );
}
