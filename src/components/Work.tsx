import { projects } from "@/lib/projects";
import ArchiveGrid from "./ArchiveGrid";
import Reveal from "./Reveal";

export default function Work() {
  return (
    <section id="trabalhos" className="relative bg-ink py-20 md:py-28">
      {/* barra de cabeçalho, no espírito de uma ficha de arquivo */}
      <div className="px-6 md:px-10">
        <div className="grid grid-cols-1 gap-8 border-b border-line pb-8 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-5">
            <span className="eyebrow text-red">(O.ARQUIVO)</span>
            <h2 className="mt-4 font-display text-4xl font-light leading-[1.02] text-bone md:text-6xl">
              O rolo, revelado.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-4">
            <p className="text-sm leading-relaxed text-bone-dim">
              {projects.length} séries entre editorial, documental, retrato e
              rua — cada uma numerada como um quadro do rolo original.
            </p>
          </Reveal>

          <Reveal delay={0.16} className="md:col-span-3 md:text-right">
            <p className="eyebrow text-bone-dim">
              Role para revelar
              <br />
              Clique para abrir o quadro
            </p>
          </Reveal>
        </div>
      </div>

      {/* mosaico full-bleed */}
      <div className="mt-6 md:mt-10">
        <ArchiveGrid />
      </div>
    </section>
  );
}
