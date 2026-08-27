"use client";

import { usePathname } from "next/navigation";

export default function Footer() {
  const year = new Date().getFullYear();
  const pathname = usePathname();

  // a home e o artboard, sem rodape
  if (pathname === "/") return null;

  return (
    <footer className="border-t border-line bg-ink px-6 py-6 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="eyebrow text-bone-dim">
          © {year} Rafaela Neves — todos os direitos reservados
        </p>
        <p className="eyebrow text-bone-dim">
          Portfólio construído a partir do trabalho em{" "}
          <a
            href="https://www.behance.net/rafaelanr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-bone hover:text-red"
          >
            behance.net/rafaelanr
          </a>
        </p>
      </div>
    </footer>
  );
}
