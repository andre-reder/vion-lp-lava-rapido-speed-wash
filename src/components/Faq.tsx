import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "Como faço para agendar uma lavagem?",
    a: "O agendamento é simples: pelo WhatsApp ou telefone, você informa o modelo do veículo e o serviço desejado. Sugerimos o horário mais próximo e confirmamos o tempo estimado. Para polimento e detailing, recomendamos agendar com antecedência.",
  },
  {
    q: "Atende com hora marcada ou é por ordem de chegada?",
    a: "Trabalhamos preferencialmente com hora marcada para garantir que seu carro receba atenção total no horário combinado. Em horários de menor movimento, também aceitamos por ordem de chegada — mas o agendamento evita espera.",
  },
  {
    q: "Quais formas de pagamento são aceitas?",
    a: "Aceitamos dinheiro, cartões de débito e crédito, e Pix. Para pacotes combinados ou serviços de detailing mais longos, combinamos as condições no agendamento para você saber tudo antes.",
  },
  {
    q: "Fazem atendimento a domicílio ou buscam o carro?",
    a: "O atendimento padrão é realizado no nosso espaço, onde controlamos pressão, produtos e secagem. Para serviços específicos, consulte pelo WhatsApp a disponibilidade de atendimento a domicílio na região de São José dos Campos.",
  },
  {
    q: "Quanto tempo leva cada serviço?",
    a: "A lavagem expressa costuma levar cerca de 20 minutos; a completa, em torno de 45; a higienização interna, cerca de 90. Polimento e detailing variam conforme o estado da pintura e são avaliados caso a caso. Os tempos são estimados.",
  },
  {
    q: "Os produtos usados são seguros para a pintura?",
    a: "Sim. Usamos shampoos de pH neutro, espumas formuladas para não agredir o verniz e ceras de qualidade. A pressão da água é calibrada e a secagem feita com materiais adequados para evitar micro-riscos. O cuidado com a pintura é prioridade.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative border-t border-[#2A3340] bg-[#131820] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <div className="mb-14 max-w-2xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#00D9FF]">
              07 — Dúvidas
            </span>
            <span className="h-px w-16 bg-[#00D9FF]/40" />
          </div>
          <h2 className="font-display text-4xl font-700 leading-[1.05] tracking-tight text-[#F0F4F8] sm:text-5xl">
            Antes de vir,
            <br />
            <span className="text-[#8B96A5]">as respostas que importam.</span>
          </h2>
        </div>

        <div className="flex flex-col">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className="border-b border-[#2A3340] first:border-t"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span
                    className={`font-display text-lg font-600 transition-colors sm:text-xl ${
                      isOpen
                        ? "text-[#00D9FF]"
                        : "text-[#F0F4F8] group-hover:text-[#00D9FF]"
                    }`}
                  >
                    {f.q}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border transition-colors ${
                      isOpen
                        ? "border-[#00D9FF]/50 bg-[#00D9FF]/10"
                        : "border-[#2A3340] bg-[#0A0E14]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus
                        size={16}
                        className="text-[#00D9FF]"
                        strokeWidth={2.4}
                      />
                    ) : (
                      <Plus
                        size={16}
                        className="text-[#8B96A5] transition-colors group-hover:text-[#00D9FF]"
                        strokeWidth={2.4}
                      />
                    )}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.35,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pr-12 text-sm leading-relaxed text-[#8B96A5] sm:text-base">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
