"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";

export default function Panel({
  open,
  label,
  onClose,
  children,
}: {
  open: boolean;
  label: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-ink/70 backdrop-blur-[3px]"
          />

          <motion.aside
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label={label}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
            className="fixed right-0 top-0 z-50 flex h-[100dvh] w-full flex-col border-l border-line bg-ink/95 backdrop-blur-xl sm:max-w-[34rem]"
          >
            <header className="flex shrink-0 items-center justify-between border-b border-line px-6 py-4 md:px-8">
              <span className="eyebrow text-red">({label})</span>
              <button
                type="button"
                onClick={onClose}
                data-cursor=""
                className="eyebrow border border-line px-3 py-1.5 text-bone-dim transition-colors hover:border-bone/50 hover:text-bone"
              >
                Fechar
              </button>
            </header>

            <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-8 md:px-8">
              {children}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
