import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section
      id="contato"
      className="relative border-t border-line bg-ink px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="eyebrow text-red">Contato</span>
        </Reveal>
        <Reveal delay={0.05}>
          <a
            href="mailto:contato@rafaelaneves.com"
            data-cursor="Escrever"
            className="mt-6 block font-display text-[13vw] font-light leading-[0.95] tracking-tight text-bone transition-colors hover:text-red md:text-[6.5vw]"
          >
            Vamos criar
            <br />
            alguma coisa.
          </a>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-16 flex flex-col gap-8 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-1">
              <span className="eyebrow text-bone-dim">E-mail</span>
              <a
                href="mailto:contato@rafaelaneves.com"
                className="font-display text-lg italic text-bone hover:text-red"
              >
                contato@rafaelaneves.com
              </a>
            </div>
            <div className="flex flex-col gap-1">
              <span className="eyebrow text-bone-dim">Instagram</span>
              <a
                href="https://instagram.com/kino.eyes"
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-lg italic text-bone hover:text-red"
              >
                @kino.eyes
              </a>
            </div>
            <div className="flex flex-col gap-1">
              <span className="eyebrow text-bone-dim">Baseada em</span>
              <span className="font-display text-lg italic text-bone">
                São Paulo, Brasil
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
