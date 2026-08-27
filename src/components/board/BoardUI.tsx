"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { projects } from "@/lib/projects";
import Panel from "./Panel";

export type PanelId = "indice" | "perfil" | "contato" | null;

const EMAIL = "contato@rafaelaneves.com";

const PORTRAIT =
  "https://pps.services.adobe.com/api/profile/103A09FB5B1726F00A495EEA@AdobeID/image/5f08fa12-d25a-4773-8c06-d3d5e70434d2/276";

function Clock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString("pt-BR", {
          timeZone: "America/Sao_Paulo",
          hour12: false,
        })
      );
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="eyebrow tabular-nums text-bone-dim">
      {time ? `${time} BRT` : " "}
    </span>
  );
}

export default function BoardUI({
  panel,
  onPanel,
  moved,
}: {
  panel: PanelId;
  onPanel: (p: PanelId) => void;
  moved: boolean;
}) {
  const [noteOpen, setNoteOpen] = useState(true);

  const buttons: { id: Exclude<PanelId, null>; label: string }[] = [
    { id: "indice", label: "O índice" },
    { id: "perfil", label: "O perfil" },
    { id: "contato", label: "Contato" },
  ];

  return (
    <>
      {/* ---------- moldura fixa por cima do quadro ---------- */}
      <div className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-5 md:p-6">
        {/* topo */}
        <div className="flex items-start justify-between gap-6">
          <div className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="pointer-events-auto">
              <Link
                href="/"
                data-cursor=""
                className="font-display text-base italic leading-none text-bone"
              >
                Rafaela Neves
              </Link>
              <p className="eyebrow mt-2 text-bone-dim">
                S&atilde;o Paulo, Brasil
                <br />
                Trabalhando em qualquer lugar
              </p>
              <div className="mt-1">
                <Clock />
              </div>
            </div>

            <div className="hidden sm:block">
              <p className="eyebrow text-bone">(especialidades)</p>
              <p className="eyebrow mt-2 leading-relaxed text-bone-dim">
                Fotografia editorial
                <br />
                Documental + retrato
                <br />
                Fotografia de rua
              </p>
            </div>

            <div className="pointer-events-auto hidden lg:block">
              <p className="eyebrow text-bone">(contatos)</p>
              <div className="mt-2 flex flex-col items-start gap-1">
                <a
                  href="https://instagram.com/kino.eyes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eyebrow text-bone-dim underline underline-offset-4 transition-colors hover:text-red"
                >
                  Instagram
                </a>
                <a
                  href="https://www.behance.net/rafaelanr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eyebrow text-bone-dim underline underline-offset-4 transition-colors hover:text-red"
                >
                  Behance
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="eyebrow text-bone-dim underline underline-offset-4 transition-colors hover:text-red"
                >
                  E-mail
                </a>
              </div>
            </div>

            <p className="eyebrow hidden max-w-xs leading-relaxed text-bone lg:block">
              Fot&oacute;grafa editorial e documental em S&atilde;o Paulo.
              Retrato, rua e o cotidiano registrados em quadro, um rolo por
              vez.
            </p>
          </div>

          <div className="pointer-events-auto flex shrink-0 flex-col items-end gap-1.5">
            {buttons.map((b) => (
              <button
                key={b.id}
                type="button"
                data-cursor=""
                onClick={() => onPanel(b.id)}
                className="eyebrow border border-line bg-ink/60 px-3 py-1.5 text-bone backdrop-blur-sm transition-colors hover:border-bone/60 hover:text-red"
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        {/* base */}
        <div className="flex items-end justify-between gap-6">
          <div>
            <h1 className="select-none font-display text-[13vw] font-light leading-[0.82] tracking-tight text-bone/85 [text-shadow:0_2px_30px_rgba(10,10,9,0.85)] md:text-[8vw]">
              {"O Arquivo"}
              <sup className="align-super font-ui text-[0.18em] tracking-normal">
                {"TM"}
              </sup>
            </h1>
            <p
              className={`eyebrow mt-2 transition-opacity duration-700 ${
                moved ? "opacity-0" : "opacity-100"
              } text-bone-dim`}
            >
              Role ou arraste em qualquer dire&ccedil;&atilde;o
            </p>
          </div>

          {noteOpen && (
            <div className="pointer-events-auto hidden max-w-sm border border-line bg-ink/70 p-4 backdrop-blur-md md:block">
              <p className="eyebrow leading-relaxed text-bone">
                Role / arraste para percorrer o arquivo — clique em um quadro
                para abrir a s&eacute;rie.
              </p>
              <p className="eyebrow mt-3 leading-relaxed text-bone-dim">
                O arquivo n&atilde;o tem come&ccedil;o nem fim: as{" "}
                {projects.length} s&eacute;ries se repetem enquanto voc&ecirc;
                caminha por ele.
              </p>
              <button
                type="button"
                data-cursor=""
                onClick={() => setNoteOpen(false)}
                className="eyebrow mt-4 border border-line px-3 py-1.5 text-bone-dim transition-colors hover:border-bone/50 hover:text-bone"
              >
                Fechar
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ---------- painel: o indice ---------- */}
      <Panel
        open={panel === "indice"}
        label={"o índice"}
        onClose={() => onPanel(null)}
      >
        <p className="text-sm leading-relaxed text-bone-dim">
          {projects.length} s&eacute;ries entre editorial, documental, retrato
          e rua — cada uma numerada como um quadro do rolo original.
        </p>

        <ul className="mt-8 border-t border-line">
          {projects.map((p) => (
            <li key={p.slug} className="border-b border-line">
              <Link
                href={`/trabalho/${p.slug}`}
                data-cursor="Abrir"
                onClick={() => onPanel(null)}
                className="group flex items-center gap-4 py-4"
              >
                <span className="eyebrow w-8 shrink-0 text-bone-dim">
                  {p.frame}
                </span>
                <span className="relative h-12 w-16 shrink-0 overflow-hidden bg-ink-2">
                  <Image
                    src={p.cover}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-display text-lg italic text-bone">
                    {p.title}
                  </span>
                  <span className="eyebrow block text-bone-dim">
                    {p.category}
                  </span>
                </span>
                <span
                  aria-hidden
                  className="shrink-0 -translate-x-2 font-display text-lg text-red opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                >
                  &rarr;
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Panel>

      {/* ---------- painel: o perfil ---------- */}
      <Panel
        open={panel === "perfil"}
        label="o perfil"
        onClose={() => onPanel(null)}
      >
        <div className="relative aspect-[4/5] w-full max-w-[16rem] overflow-hidden border border-line bg-ink-2">
          <Image
            src={PORTRAIT}
            alt="Rafaela Neves"
            fill
            sizes="16rem"
            className="object-cover grayscale transition-all duration-700 hover:grayscale-0"
          />
        </div>
        <p className="eyebrow mt-3 text-bone-dim">Fig. 01 — Autorretrato</p>

        <h2 className="mt-8 font-display text-3xl font-light leading-[1.1] text-bone">
          Fotografo o que fica depois que o momento passa.
        </h2>

        <div className="mt-6 space-y-5 text-base leading-relaxed text-bone-dim">
          <p>
            Sou Rafaela Neves, fot&oacute;grafa baseada em S&atilde;o Paulo.
            Estudo Bacharelado em Fotografia no Centro Universit&aacute;rio
            Senac, e &eacute; nas ruas do centro, nas ocupa&ccedil;&otilde;es e
            nos ensaios editoriais que encontro o que realmente quero contar.
          </p>
          <p>
            Trabalho entre o documental e o editorial — sempre buscando o gesto
            que n&atilde;o foi combinado, a luz que n&atilde;o foi planejada e a
            confian&ccedil;a de quem est&aacute; do outro lado da lente.
          </p>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8">
          <div>
            <dt className="eyebrow text-bone-dim">Forma&ccedil;&atilde;o</dt>
            <dd className="mt-2 font-display text-base italic text-bone">
              Fotografia — Senac SP
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-bone-dim">Base</dt>
            <dd className="mt-2 font-display text-base italic text-bone">
              S&atilde;o Paulo, Brasil
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-bone-dim">Disciplinas</dt>
            <dd className="mt-2 font-display text-base italic text-bone">
              Editorial &middot; Documental &middot; Rua
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-bone-dim">Arquivo</dt>
            <dd className="mt-2 font-display text-base italic text-bone">
              {projects.length} s&eacute;ries
            </dd>
          </div>
        </dl>

        <a
          href="https://instagram.com/kino.eyes"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="Seguir"
          className="mt-10 inline-flex items-center gap-3 border-b border-red pb-1 font-display text-lg italic text-bone transition-opacity hover:opacity-70"
        >
          @kino.eyes no Instagram
        </a>
      </Panel>

      {/* ---------- painel: contato ---------- */}
      <Panel
        open={panel === "contato"}
        label="contato"
        onClose={() => onPanel(null)}
      >
        <a
          href={`mailto:${EMAIL}`}
          data-cursor="Escrever"
          className="block font-display text-[13vw] font-light leading-[0.95] tracking-tight text-bone transition-colors hover:text-red sm:text-[3.4rem]"
        >
          Vamos criar
          <br />
          alguma coisa.
        </a>

        <div className="mt-12 flex flex-col gap-6 border-t border-line pt-8">
          <div className="flex flex-col gap-1">
            <span className="eyebrow text-bone-dim">E-mail</span>
            <a
              href={`mailto:${EMAIL}`}
              className="font-display text-lg italic text-bone hover:text-red"
            >
              {EMAIL}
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
            <span className="eyebrow text-bone-dim">Behance</span>
            <a
              href="https://www.behance.net/rafaelanr"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-lg italic text-bone hover:text-red"
            >
              behance.net/rafaelanr
            </a>
          </div>
          <div className="flex flex-col gap-1">
            <span className="eyebrow text-bone-dim">Baseada em</span>
            <span className="font-display text-lg italic text-bone">
              S&atilde;o Paulo, Brasil
            </span>
          </div>
        </div>
      </Panel>
    </>
  );
}
