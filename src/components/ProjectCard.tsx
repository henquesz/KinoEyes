import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/trabalho/${project.slug}`}
      data-cursor="Ver"
      className={`group relative flex flex-col border border-line bg-ink-2 ${
        featured ? "sm:col-span-2" : ""
      }`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={project.cover}
          alt={project.title}
          fill
          sizes={
            featured
              ? "(min-width: 1024px) 66vw, 100vw"
              : "(min-width: 1024px) 33vw, 100vw"
          }
          className="object-cover grayscale transition-all duration-[900ms] ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-40" />

        <span className="eyebrow absolute left-4 top-4 text-bone/90">
          Nº {project.frame}
        </span>
        <span className="eyebrow absolute right-4 top-4 text-bone/90">
          {project.category}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-line px-5 py-4">
        <div>
          <h3 className="font-display text-xl italic text-bone md:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-bone-dim">{project.synopsis}</p>
        </div>
        <span
          aria-hidden
          className="shrink-0 -translate-x-2 font-display text-xl text-red opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
        >
          →
        </span>
      </div>
    </Link>
  );
}
