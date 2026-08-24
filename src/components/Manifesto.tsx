import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

const TEXT =
  "Um carro limpo não é só estética. É o respeito por algo que te leva a todos os lugares. Na Speed Wash, tratamos cada lavagem como um ritual de precisão: água na medida, espuma que respeita a pintura, secagem que não marca e cera que protege. O resultado não é apenas limpo — é impecável.";

/**
 * Manifesto — scroll-driven word-by-word highlight.
 * Tall rail, sticky stage, words brighten as progress passes.
 * Reduced-motion: full text shown bright, no scroll choreography.
 */
export default function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.4"],
  });

  const words = TEXT.split(" ");

  return (
    <section
      ref={ref}
      id="manifesto"
      className="relative bg-[#0A0E14] py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00D9FF]/5 blur-[140px]"
      />
      <div className="relative mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#00D9FF]">
            01 — Manifesto
          </span>
          <span className="h-px flex-1 bg-gradient-to-r from-[#00D9FF]/40 to-transparent" />
        </div>

        <p
          className={`font-display text-2xl font-500 leading-[1.35] tracking-tight sm:text-4xl sm:leading-[1.3] lg:text-[2.75rem] ${
            prefersReduced ? "text-[#F0F4F8]" : ""
          }`}
        >
          {prefersReduced
            ? TEXT
            : words.map((word, i) => {
                const start = i / words.length;
                const end = start + 1 / words.length;
                return (
                  <Word
                    key={i}
                    progress={scrollYProgress}
                    range={[start, end]}
                  >
                    {word}
                  </Word>
                );
              })}
        </p>

        <div className="mt-12 flex items-center gap-3 border-t border-[#2A3340] pt-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B96A5]">
            Speed Wash · São José dos Campos
          </span>
        </div>
      </div>
    </section>
  );
}

function Word({
  progress,
  range,
  children,
}: {
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
  children: string;
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const color = useTransform(
    progress,
    range,
    ["#3A4452", "#F0F4F8"]
  );
  return (
    <motion.span style={{ opacity, color }} className="mr-[0.28em] inline-block">
      {children}
    </motion.span>
  );
}
