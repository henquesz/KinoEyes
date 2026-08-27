"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // A home e o artboard: todo o conteudo dela e position:fixed, entao este
  // wrapper fica com altura zero. Um clip-path aqui recortaria os filhos fixos
  // contra uma caixa de 0px (= tela preta), por isso a home entra so no opacity.
  const isBoard = pathname === "/";

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        className="min-h-dvh"
        initial={
          isBoard
            ? { opacity: 0 }
            : { opacity: 0, clipPath: "inset(8% 8% 8% 8%)" }
        }
        animate={
          isBoard
            ? { opacity: 1 }
            : { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }
        }
        exit={{ opacity: 0 }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
