import { motion } from "framer-motion";
import {
  Droplets,
  Sparkles,
  Shield,
  Wind,
  PaintBucket,
  Car,
  ArrowUpRight,
} from "lucide-react";

const SERVICES = [
  {
    n: "01",
    icon: Wind,
    title: "Lavagem Expressa",
    desc: "Para o dia a dia: pré-lavagem, espuma ativa, enxágue e secagem rápida. Devolve o brilho em minutos, ideal para quem precisa do carro pronto sem perder a tarde.",
    tag: "~20 min",
  },
  {
    n: "02",
    icon: Droplets,
    title: "Lavagem Completa",
    desc: "Lavagem externa detalhada com atenção a rodas, pneus e soleiras, mais limpeza interna de painel, bancos e carpete. O carro inteiro sai do mesmo padrão de fábrica.",
    tag: "~45 min",
  },
  {
    n: "03",
    icon: PaintBucket,
    title: "Polimento & Detailing",
    desc: "Remoção de swirls, riscos leves e opacidade da pintura com polimento técnico em etapas. Devolve profundidade, reflexo e aquele brilho que faz o carro parecer novo.",
    tag: "Sob avaliação",
  },
  {
    n: "04",
    icon: Sparkles,
    title: "Higienização Interna",
    desc: "Aspiração profunda, extração de manchas em bancos e carpete, hidratação de couro e revitalização de plásticos. O interior volta a cheirar e parecer cuidado.",
    tag: "~90 min",
  },
  {
    n: "05",
    icon: Shield,
    title: "Cera & Proteção",
    desc: "Aplicação de cera de carnaúba ou selante sintético para criar uma camada protetora contra sol, chuva e sujeira. O brilho dura mais e a próxima lavagem fica mais fácil.",
    tag: "~30 min",
  },
  {
    n: "06",
    icon: Car,
    title: "Lavagem de Motor",
    desc: "Limpeza segura do compartimento do motor com produtos adequados e secagem controlada. Elimina graxa e poeira acumulada sem comprometer componentes elétricos.",
    tag: "~25 min",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const card = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Services() {
  return (
    <section
      id="servicos"
      className="relative bg-[#0A0E14] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* header */}
        <div className="flex flex-col gap-6 border-b border-[#2A3340] pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#00D9FF]">
                02 — Serviços
              </span>
              <span className="h-px w-16 bg-[#00D9FF]/40" />
            </div>
            <h2 className="font-display text-4xl font-700 leading-[1.05] tracking-tight text-[#F0F4F8] sm:text-5xl">
              Lavagem com método.
              <br />
              <span className="text-[#8B96A5]">Resultado com padrão.</span>
            </h2>
          </div>
          <p className="max-w-sm font-mono text-[12px] leading-relaxed text-[#8B96A5] sm:text-right">
            Cada serviço segue um protocolo próprio. Você escolhe a profundidade
            do cuidado — a técnica é a mesma.
          </p>
        </div>

        {/* grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.n}
                variants={card}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#2A3340] bg-[#131820] p-6 transition-colors duration-300 hover:border-[#00D9FF]/40"
              >
                {/* hover glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#00D9FF]/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#00D9FF]/30 bg-[#00D9FF]/10">
                    <Icon
                      size={20}
                      className="text-[#00D9FF]"
                      strokeWidth={2.2}
                    />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#3A4452] transition-colors group-hover:text-[#00D9FF]">
                    {s.n}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-600 text-[#F0F4F8]">
                  {s.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#8B96A5]">
                  {s.desc}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-[#2A3340] pt-4">
                  <span className="self-start rounded-full border border-[#2A3340] bg-[#0A0E14] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8B96A5]">
                    {s.tag}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-[#3A4452] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00D9FF]"
                    strokeWidth={2.2}
                  />
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* note */}
        <p className="relative z-10 mt-16 max-w-2xl px-4 text-center font-mono text-[12px] leading-relaxed text-[#8B96A5] mx-auto w-full">
          Tempos estimados e podem variar conforme o tamanho e o estado do
          veículo. Pacotes combinados têm condição especial — consulte pelo
          WhatsApp.
        </p>
      </div>
    </section>
  );
}
