import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <span className="eyebrow text-red">Quadro em branco</span>
      <h1 className="mt-6 font-display text-[22vw] font-light leading-none text-bone md:text-[12vw]">
        404
      </h1>
      <p className="mt-6 max-w-sm text-bone-dim">
        Esse rolo não foi revelado — a página que você procura não existe ou
        foi movida.
      </p>
      <Link
        href="/"
        data-cursor=""
        className="mt-10 inline-flex items-center gap-2 border-b border-red pb-1 font-display text-lg italic text-bone transition-opacity hover:opacity-70"
      >
        ← Voltar para o início
      </Link>
    </main>
  );
}
