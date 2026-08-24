import { motion } from "framer-motion";
import {
  Gauge,
  Leaf,
  ShieldCheck,
  Users,
  Clock,
  Award,
} from "lucide-react";

const DIFFS = [
  {
    icon: Gauge,
    title: "Técnica, não improviso",
    desc: "Pressão calibrada, produtos na diluição certa e sequência estudada. Cada etapa tem razão de ser — nada é feito por hábito.",
  },
  {
    icon: Leaf,
    title: "Produtos equilibrados",
    desc: "Shampoos de pH neutro, espuma que não agride a pintura e ceras que protegem de verdade. Cuidado que respeita o verniz do seu carro.",
  },
  {
    icon: ShieldCheck,
    title: "Padrão de inspeção",
    desc: "Antes da entrega, o carro passa por uma conferência contra o protocolo. Se algo ficou abaixo do padrão, refazemos — sem custo.",
  },
  {
    icon: Users,
    title: "Atendimento direto",
    desc: "Você fala com quem executa. Sem terceirização, sem repasse de informação. Dúvida, sugestão ou observação chega na hora certa.",
  },
  {
    icon: Clock,
    title: "Tempo respeitado",
    desc: "Horário marcado é horário cumprido. Estimamos o tempo com honestidade e avisamos antes se algo pedir um ajuste.",
  },
  {
    icon: Award,
    title: "Foco no detalhe",
    desc: "Soleiras, emblemas, freios, cantos do painel. O que costuma passar batido em lavagem rápida é exatamente o que a gente cuida.",
  },
];

export default function Differentials() {
  return (
    <section
      id="diferenciais"
      className="relative border-t border-[#2A3340] bg-[#0A0E14] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* sticky heading */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="mb-5 flex items-center gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#00D9FF]">
                  04 — Diferenciais
                </span>
                <span className="h-px w-16 bg-[#00D9FF]/40" />
              </div>
              <h2 className="font-display text-4xl font-700 leading-[1.05] tracking-tight text-[#F0F4F8] sm:text-5xl">
                Por que a Speed Wash
                <br />
                <span className="text-[#8B96A5]">não é só mais um lava-rápido.</span>
              </h2>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-[#8B96A5]">
                A diferença está no que ninguém vê no Instagram: o método por
                trás do brilho. Seis razões concretas para confiar seu carro a
                quem leva a sério.
              </p>
              <div className="mt-8 inline-flex items-center gap-2 rounded-md border border-[#00D9FF]/30 bg-[#00D9FF]/5 px-4 py-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00D9FF]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F0F4F8]/85">
                  Método Speed Wash
                </span>
              </div>
            </div>
          </div>

          {/* list */}
          <div className="lg:col-span-8">
            <div className="flex flex-col">
              {DIFFS.map((d, i) => {
                const Icon = d.icon;
                return (
                  <motion.div
                    key={d.title}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{
                      duration: 0.6,
                      delay: i * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group grid grid-cols-[auto_1fr] gap-5 border-b border-[#2A3340] py-7 first:pt-0 last:border-b-0"
                  >
                    <span className="font-mono text-sm font-500 text-[#3A4452] transition-colors group-hover:text-[#00D9FF]">
                      0{i + 1}
                    </span>
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-md border border-[#2A3340] bg-[#131820] transition-colors group-hover:border-[#00D9FF]/40">
                          <Icon
                            size={17}
                            className="text-[#00D9FF]"
                            strokeWidth={2.2}
                          />
                        </span>
                        <h3 className="font-display text-xl font-600 text-[#F0F4F8]">
                          {d.title}
                        </h3>
                      </div>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#8B96A5]">
                        {d.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
