import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

/**
 * ConceptBanner — floating, dismissible tag bottom-right.
 * Remembers dismissal via sessionStorage.
 */
export default function ConceptBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const dismissed = sessionStorage.getItem("lm_concept_dismissed");
      if (dismissed !== "1") setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem("lm_concept_dismissed", "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 right-4 z-[60] flex max-w-[320px] items-start gap-3 rounded-lg border border-white/10 bg-[#0A0E14]/95 p-4 text-left shadow-2xl backdrop-blur-sm"
          role="note"
        >
          <div className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#00D9FF] shadow-[0_0_8px_#00D9FF]" />
          <p className="font-mono text-[11px] leading-relaxed text-[#F0F4F8]/80">
            Proposta conceitual não oficial. Conteúdo e dados podem ser
            fictícios e devem ser confirmados antes da publicação.
          </p>
          <button
            onClick={close}
            aria-label="Fechar aviso"
            className="shrink-0 rounded p-0.5 text-[#8B96A5] transition-colors hover:text-[#00D9FF]"
          >
            <X size={14} strokeWidth={2.5} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
