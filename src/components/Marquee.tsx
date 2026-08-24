import { motion, useReducedMotion } from "framer-motion";
import { Droplets, Sparkles, Shield, Gauge, Zap, Leaf } from "lucide-react";

const ITEMS = [
  { icon: Droplets, text: "Brilho de showroom" },
  { icon: Shield, text: "Proteção contra o tempo" },
  { icon: Zap, text: "Velocidade sem atropelo" },
  { icon: Sparkles, text: "Cuidado em cada detalhe" },
  { icon: Gauge, text: "Técnica de precisão" },
  { icon: Leaf, text: "Produtos equilibrados" },
];

/**
 * Marquee — infinite horizontal bridge between hero and manifesto.
 * Pauses on reduced-motion (renders static row).
 */
export default function Marquee() {
  const prefersReduced = useReducedMotion();
  const row = [...ITEMS, ...ITEMS];

  return (
    <section
      aria-label="Pilares da Speed Wash"
      className="relative overflow-hidden border-y border-[#2A3340] bg-[#131820] py-5"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#131820] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#131820] to-transparent" />

      {prefersReduced ? (
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5">
          {ITEMS.map((it) => (
            <span
              key={it.text}
              className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.16em] text-[#8B96A5]"
            >
              <it.icon size={14} className="text-[#00D9FF]" strokeWidth={2.2} />
              {it.text}
            </span>
          ))}
        </div>
      ) : (
        <motion.div
          className="flex w-max gap-10"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 28,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {row.map((it, i) => (
            <span
              key={i}
              className="flex shrink-0 items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.16em] text-[#8B96A5]"
            >
              <it.icon
                size={14}
                className="text-[#00D9FF]"
                strokeWidth={2.2}
              />
              {it.text}
              <span className="ml-6 text-[#2A3340]">/</span>
            </span>
          ))}
        </motion.div>
      )}
    </section>
  );
}
