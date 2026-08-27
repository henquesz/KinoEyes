import Image from "next/image";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="sobre" className="relative bg-ink px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
        <Reveal>
          <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden border border-line bg-ink-2">
            <Image
              src="https://pps.services.adobe.com/api/profile/103A09FB5B1726F00A495EEA@AdobeID/image/5f08fa12-d25a-4773-8c06-d3d5e70434d2/276"
              alt="Rafaela Neves"
              fill
              sizes="(min-width: 768px) 24rem, 90vw"
              className="object-cover grayscale transition-all duration-700 hover:grayscale-0"
            />
          </div>
          <p className="eyebrow mt-3 text-bone-dim">Fig. 01 — Autorretrato</p>
        </Reveal>

        <div>
          <Reveal>
            <span className="eyebrow text-red">Sobre</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl font-light leading-[1.1] text-bone md:text-5xl">
              Fotografo o que fica depois que o momento passa.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 space-y-5 text-balance text-base leading-relaxed text-bone-dim md:text-lg">
              <p>
                Sou Rafaela Neves, fotógrafa baseada em São Paulo. Estudo
                Bacharelado em Fotografia no Centro Universitário Senac, e é
                nas ruas do centro, nas ocupações e nos ensaios editoriais que
                encontro o que realmente quero contar.
              </p>
              <p>
                Trabalho entre o documental e o editorial — sempre buscando o
                gesto que não foi combinado, a luz que não foi planejada e a
                confiança de quem está do outro lado da lente.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-3">
              <div>
                <dt className="eyebrow text-bone-dim">Formação</dt>
                <dd className="mt-2 font-display text-base italic text-bone">
                  Fotografia — Senac SP
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-bone-dim">Base</dt>
                <dd className="mt-2 font-display text-base italic text-bone">
                  São Paulo, Brasil
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-bone-dim">Disciplinas</dt>
                <dd className="mt-2 font-display text-base italic text-bone">
                  Editorial · Documental · Rua
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.2}>
            <a
              href="https://instagram.com/kino.eyes"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Seguir"
              className="mt-12 inline-flex items-center gap-3 border-b border-red pb-1 font-display text-lg italic text-bone transition-opacity hover:opacity-70"
            >
              @kino.eyes no Instagram
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
