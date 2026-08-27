"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/#trabalhos", label: "Trabalhos" },
  { href: "/#sobre", label: "Sobre" },
  { href: "/#contato", label: "Contato" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // a home e o artboard: a moldura dela vem do proprio BoardUI
  if (pathname === "/") return null;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? "bg-ink/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div
        className={`flex items-center justify-between border-b px-6 py-4 transition-colors duration-500 md:px-10 ${
          scrolled ? "border-line" : "border-transparent"
        }`}
      >
        <Link
          href="/"
          data-cursor=""
          className="font-display text-lg italic tracking-tight text-bone"
        >
          Rafaela Neves
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="eyebrow text-bone/80 transition-colors hover:text-red"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="https://instagram.com/kino.eyes"
          target="_blank"
          rel="noopener noreferrer"
          className="eyebrow flex items-center gap-2 text-bone/80 transition-colors hover:text-red"
        >
          <span className="hidden sm:inline">@kino.eyes</span>
          <span
            aria-hidden
            className="h-1.5 w-1.5 rounded-full bg-red"
          />
        </a>
      </div>
    </header>
  );
}
