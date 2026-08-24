import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  CalendarCheck,
  ClipboardList,
  Search,
  Droplets,
  CheckCircle2,
} from "lucide-react";

const STEPS = [
  {
    n: "01",
    icon: CalendarCheck,
    title: "Agende seu horário",
    desc: "Pelo WhatsApp ou telefone, você escolhe o melhor momento. Informamos o serviço recomendado, o tempo estimado e qualquer preparo necessário antes de vir.",
  },
  {
    n: "02",
    icon: ClipboardList,
    title: "Recepção do veículo",
    desc: "Na chegada, registramos o estado atual e ouvimos suas observações. Transparência desde o início: você sabe exatamente o que será feito.",
  },
  {
    n: "03",
    icon: Search,
    title: "Diagnóstico & protocolo",
    desc: "Avaliamos pintura, rodas, interior e pontos de atenção. A partir daí definimos o protocolo certo para o seu carro — sem serviço genérico.",
  },
  {
    n: "04",
    icon: Droplets,
    title: "Lavagem de precisão",
    desc: "Executamos cada etapa no tempo certo: pré-lavagem, espuma, enxágue, secagem e proteção. Sem pressa, sem atropelo, sem pular detalhes.",
  },
  {
    n: "05",
    icon: CheckCircle2,
    title: "Inspeção & entrega",
    desc: "Antes de devolver, conferimos o resultado contra o protocolo. Você recebe o carro impecável — e só vai embora quando estiver 100% satisfeito.",
  },
];

export default function Process() {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.6", "end 0.6"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={ref}
      id="processo"
      className="relative border-t border-[#2A3340] bg-[#131820] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* header */}
        <div className="mb-16 max-w-2xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#00D9FF]">
              03 — Processo
            </span>
            <span className="h-px w-16 bg-[#00D9FF]/40" />
          </div>
          <h2 className="font-display text-4xl font-700 leading-[1.05] tracking-tight text-[#F0F4F8] sm:text-5xl">
            Do agendamento à entrega,
            <br />
            <span className="text-[#8B96A5]">sem surpresas.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#8B96A5]">
            Um fluxo enxuto e transparente. Você acompanha cada etapa e sabe
            exatamente o que está pagando — e por quê.
          </p>
        </div>

        {/* timeline */}
        <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {/* progress line (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[2.25rem] hidden h-px bg-[#2A3340] lg:block"
          >
            <motion.div
              style={prefersReduced ? undefined : { scaleX: lineScale }}
              className="h-full origin-left bg-gradient-to-r from-[#00D9FF] to-[#FF6B35]"
            />
          </div>

          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  duration: 0.6,
                  delay: prefersReduced ? 0 : i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* node */}
                <div className="relative z-10 mb-5 flex items-center gap-3">
                  <span className="flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center rounded-full border border-[#00D9FF]/30 bg-[#0A0E14]">
                    <Icon
                      size={22}
                      className="text-[#00D9FF]"
                      strokeWidth={2.2}
                    />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.18em] text-[#3A4452] lg:hidden">
                    {s.n}
                  </span>
                </div>
                <h3 className="font-display text-lg font-600 text-[#F0F4F8]">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#8B96A5]">
                  {s.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
