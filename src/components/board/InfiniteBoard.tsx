"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/lib/projects";
import { prefersReducedMotion } from "@/lib/motion";

const COLS = 6;
const ROWS = 6;

/**
 * Posicao de cada quadro dentro do bloco base, em celulas:
 * [coluna, linha, largura, altura]. O bloco e 6x6 e se repete infinitamente
 * nos dois eixos, entao os 12 quadros precisam cobrir as 36 celulas sem sobra
 * e sem sobreposicao — qualquer celula vazia vira um buraco que se repete pela
 * tela inteira. Areas: 4+2+4+1+1+2+4+1+4+3+6+4 = 36.
 */
const cells: ReadonlyArray<readonly [number, number, number, number]> = [
  [0, 0, 2, 2],
  [2, 0, 2, 1],
  [4, 0, 2, 2],
  [2, 1, 1, 1],
  [3, 1, 1, 1],
  [0, 2, 1, 2],
  [1, 2, 2, 2],
  [3, 2, 1, 1],
  [4, 2, 2, 2],
  [3, 3, 1, 3],
  [0, 4, 3, 2],
  [4, 4, 2, 2],
];

type Dims = {
  cw: number;
  ch: number;
  bw: number;
  bh: number;
  copiesX: number;
  copiesY: number;
  gap: number;
  maxBlur: number;
};

/**
 * Chute de desktop usado no render do servidor, so pra o HTML ja sair com os
 * 12 quadros (e seus links) dentro. No mount o measure() corrige pra tela real.
 */
const initialDims: Dims = {
  cw: 1440 * 0.2,
  ch: 900 * 0.24,
  bw: 1440 * 0.2 * COLS,
  bh: 900 * 0.24 * ROWS,
  copiesX: 2,
  copiesY: 2,
  gap: 12,
  maxBlur: 4.5,
};

/** dobra v no intervalo [-size, 0) */
function wrap(v: number, size: number) {
  if (!size) return 0;
  const m = v % size;
  return m > 0 ? m - size : m;
}

export default function InfiniteBoard({
  paused = false,
  onFirstMove,
}: {
  paused?: boolean;
  onFirstMove?: () => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const moverRef = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState<Dims>(initialDims);

  // o motor roda fora do React, entao le estas props por ref
  const pausedRef = useRef(paused);
  const firstMoveRef = useRef(false);
  const onFirstMoveRef = useRef(onFirstMove);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    onFirstMoveRef.current = onFirstMove;
  }, [onFirstMove]);

  // medidas do bloco, recalculadas no resize
  useEffect(() => {
    const measure = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobile = vw < 768;

      const cw = mobile ? vw * 0.46 : vw * 0.2;
      const ch = mobile ? vh * 0.19 : vh * 0.24;
      const bw = cw * COLS;
      const bh = ch * ROWS;

      setDims({
        cw,
        ch,
        bw,
        bh,
        copiesX: Math.ceil(vw / bw) + 1,
        copiesY: Math.ceil(vh / bh) + 1,
        gap: mobile ? 6 : 12,
        maxBlur: mobile ? 2.5 : 4.5,
      });
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // motor: roda do mouse, arraste, teclado, inercia e desfoque por velocidade
  useEffect(() => {
    const el = wrapRef.current;
    const mover = moverRef.current;
    if (!el || !mover || !dims.bw || !dims.bh) return;

    const reduced = prefersReducedMotion();
    const s = {
      tx: 0,
      ty: 0,
      cx: 0,
      cy: 0,
      vx: 0,
      vy: 0,
      lastX: 0,
      lastY: 0,
      dragging: false,
      moved: 0,
      drift: !reduced,
    };

    let lastBlur = -1;
    let raf = 0;

    const markMove = () => {
      s.drift = false;
      if (!firstMoveRef.current) {
        firstMoveRef.current = true;
        onFirstMoveRef.current?.();
      }
    };

    const push = (dx: number, dy: number) => {
      if (pausedRef.current) return;
      s.tx += dx;
      s.ty += dy;
      markMove();
    };

    const onWheel = (e: WheelEvent) => {
      if (pausedRef.current) return;
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1;
      push(-e.deltaX * unit * 1.05, -e.deltaY * unit * 1.05);
    };

    // sem setPointerCapture de proposito: capturar o ponteiro muda o alvo do
    // clique e o link do quadro deixaria de navegar
    const onPointerDown = (e: PointerEvent) => {
      if (pausedRef.current || e.button !== 0) return;
      s.dragging = true;
      s.moved = 0;
      s.vx = 0;
      s.vy = 0;
      s.lastX = e.clientX;
      s.lastY = e.clientY;
      el.classList.add("is-dragging");
    };

    // delta calculado na mao: movementX nao e confiavel em ponteiros de toque
    const onPointerMove = (e: PointerEvent) => {
      if (!s.dragging || pausedRef.current) return;
      const dx = e.clientX - s.lastX;
      const dy = e.clientY - s.lastY;
      s.lastX = e.clientX;
      s.lastY = e.clientY;
      s.moved += Math.abs(dx) + Math.abs(dy);
      s.vx = dx;
      s.vy = dy;
      push(dx, dy);
    };

    const endDrag = () => {
      if (!s.dragging) return;
      s.dragging = false;
      el.classList.remove("is-dragging");
      // inercia ao soltar
      s.tx += s.vx * 9;
      s.ty += s.vy * 9;
    };

    // se arrastou, o clique nao vira navegacao
    const onClickCapture = (e: MouseEvent) => {
      if (s.moved > 9) {
        e.preventDefault();
        e.stopPropagation();
        s.moved = 0;
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (pausedRef.current) return;
      const step = 240;
      if (e.key === "ArrowLeft") push(step, 0);
      else if (e.key === "ArrowRight") push(-step, 0);
      else if (e.key === "ArrowUp") push(0, step);
      else if (e.key === "ArrowDown") push(0, -step);
      else return;
      e.preventDefault();
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);

      // deriva lenta ate a primeira interacao, so pra mostrar que o quadro vive
      if (s.drift && !pausedRef.current) {
        s.tx -= 0.16;
        s.ty -= 0.09;
      }

      const ease = reduced ? 1 : 0.09;
      s.cx += (s.tx - s.cx) * ease;
      s.cy += (s.ty - s.cy) * ease;

      const dx = s.tx - s.cx;
      const dy = s.ty - s.cy;
      const speed = Math.min(1, Math.hypot(dx, dy) / 240);

      const ox = wrap(s.cx, dims.bw);
      const oy = wrap(s.cy, dims.bh);
      mover.style.transform =
        "translate3d(" +
        ox.toFixed(2) +
        "px, " +
        oy.toFixed(2) +
        "px, 0) scale(" +
        (1 - speed * 0.028).toFixed(4) +
        ")";

      if (!reduced) {
        // desfoque de movimento, quantizado em 0.5px pra nao repintar a toa
        const blur = Math.round(speed * dims.maxBlur * 2) / 2;
        if (blur !== lastBlur) {
          mover.style.filter = blur > 0 ? `blur(${blur}px)` : "";
          lastBlur = blur;
        }
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("click", onClickCapture, true);
    // move/up ficam na janela pra o arraste continuar fora do quadro
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    window.addEventListener("blur", endDrag);
    window.addEventListener("keydown", onKey);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      window.removeEventListener("blur", endDrag);
      window.removeEventListener("keydown", onKey);
    };
  }, [dims]);

  // trava o scroll da pagina enquanto o quadro esta montado
  useEffect(() => {
    document.documentElement.classList.add("board-mode");
    return () => document.documentElement.classList.remove("board-mode");
  }, []);

  const blocks = [];
  for (let ky = 0; ky < dims.copiesY; ky++) {
    for (let kx = 0; kx < dims.copiesX; kx++) {
      const primary = kx === 0 && ky === 0;
      blocks.push(
        <div
          key={`${kx}-${ky}`}
          className="absolute left-0 top-0"
          style={{
            width: dims.bw,
            height: dims.bh,
            transform: `translate(${kx * dims.bw}px, ${ky * dims.bh}px)`,
          }}
          aria-hidden={!primary}
        >
          {projects.map((project, i) => {
            const [c, r, w, h] = cells[i];
            return (
              <Link
                key={project.slug}
                href={`/trabalho/${project.slug}`}
                data-cursor="Abrir"
                tabIndex={primary ? 0 : -1}
                draggable={false}
                className="board-tile group absolute overflow-hidden bg-ink-2"
                style={
                  {
                    left: c * dims.cw + dims.gap / 2,
                    top: r * dims.ch + dims.gap / 2,
                    width: w * dims.cw - dims.gap,
                    height: h * dims.ch - dims.gap,
                    "--i": i,
                  } as React.CSSProperties
                }
              >
                <Image
                  src={project.cover}
                  alt={project.title}
                  fill
                  draggable={false}
                  sizes="(min-width: 768px) 42vw, 92vw"
                  priority={primary}
                  loading={primary ? undefined : "eager"}
                  className="scale-[1.02] object-cover brightness-[0.82] contrast-[1.15] grayscale transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
                />

                {/* mesma foto em cor, revelada do centro pra fora no hover */}
                <div className="color-bloom pointer-events-none absolute inset-0">
                  <Image
                    src={project.cover}
                    alt=""
                    aria-hidden
                    fill
                    draggable={false}
                    sizes="(min-width: 768px) 42vw, 92vw"
                    loading="eager"
                    className="scale-[1.02] object-cover contrast-[1.05] saturate-[1.08] transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
                  />
                </div>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/25 opacity-90 transition-opacity duration-700 group-hover:opacity-50" />
                <div className="pointer-events-none absolute inset-0 border border-line/40 transition-colors duration-500 group-hover:border-bone/50" />

                <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-3 md:p-4">
                  <span className="eyebrow text-[9px] text-bone/70 transition-colors duration-500 group-hover:text-bone md:text-[10px]">
                    N&ordm; {project.frame}
                  </span>
                  <div>
                    <h2 className="font-display text-sm italic leading-tight text-bone opacity-80 transition-opacity duration-500 group-hover:opacity-100 md:text-xl">
                      {project.title}
                    </h2>
                    <p className="eyebrow mt-1 translate-y-1 text-[9px] text-bone-dim opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:text-[10px]">
                      {project.category} &mdash; abrir
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      );
    }
  }

  return (
    <div
      ref={wrapRef}
      className="board fixed inset-0 z-0 touch-none select-none overflow-hidden bg-ink"
    >
      <div
        ref={moverRef}
        className="absolute left-0 top-0 will-change-transform"
      >
        {dims.bw > 0 && blocks}
      </div>
    </div>
  );
}
