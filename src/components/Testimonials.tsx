import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const REVIEWS = [
  {
    name: "Rafael Monteiro",
    role: "Cliente frequente · Sedan",
    stars: 5,
    text: "Levo meu carro lá há meses e o padrão não cai nunca. Sai sempre com aquele brilho de loja. O atendimento é direto e honesto com o tempo.",
  },
  {
    name: "Camila Ferreira",
    role: "Higienização interna",
    stars: 5,
    text: "Fizeram a higienização dos bancos e o interior ficou outro carro. Sumiu aquele cheiro de uso e os bancos pareceram novos. Recomendo de olhos fechados.",
  },
  {
    name: "Diego Almeida",
    role: "Polimento & detailing",
    stars: 5,
    text: "O polimento tirou riscos que eu achava que só pintura resolvia. O reflexo da pintura voltou. Profissional que entende do que faz.",
  },
  {
    name: "Patrícia Souza",
    role: "Lavagem completa",
    stars: 4,
    text: "Atendimento bom e resultado caprichado. Demorou um pouco além do combinado, mas me avisaram antes e o resultado compensou. Voltaria com certeza.",
  },
  {
    name: "Lucas Pereira",
    role: "Lavagem expressa",
    stars: 5,
    text: "Rápido de verdade e não faz por fazer. Em vinte minutos o carro estava impecável, dentro e fora. Virou meu ponto de lavagem.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const card = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Testimonials() {
  return (
    <section
      id="avaliacoes"
      className="relative border-t border-[#2A3340] bg-[#0A0E14] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[700px] -translate-x-1/2 rounded-full bg-[#FF6B35]/6 blur-[140px]"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* header */}
        <div className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#00D9FF]">
                06 — Avaliações
              </span>
              <span className="h-px w-16 bg-[#00D9FF]/40" />
            </div>
            <h2 className="font-display text-4xl font-700 leading-[1.05] tracking-tight text-[#F0F4F8] sm:text-5xl">
              Quem confia o carro,
              <br />
              <span className="text-[#8B96A5]">volta com satisfação.</span>
            </h2>
          </div>
          <div className="flex items-center gap-3 rounded-md border border-[#2A3340] bg-[#131820] px-4 py-3">
            <div className="flex items-center gap-0.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  size={14}
                  className="fill-[#00D9FF] text-[#00D9FF]"
                  strokeWidth={1.5}
                />
              ))}
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8B96A5]">
              Exemplos ilustrativos
            </span>
          </div>
        </div>

        {/* grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {REVIEWS.map((r, i) => (
            <motion.figure
              key={r.name}
              variants={card}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className={`group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#2A3340] bg-[#131820] p-6 transition-colors duration-300 hover:border-[#00D9FF]/40 ${
                i === 0 ? "lg:row-span-2 lg:flex" : ""
              }`}
            >
              <Quote
                size={i === 0 ? 40 : 28}
                className="text-[#00D9FF]/30"
                strokeWidth={2}
              />
              <blockquote
                className={`mt-4 flex-1 leading-relaxed text-[#F0F4F8]/90 ${
                  i === 0 ? "text-lg" : "text-sm"
                }`}
              >
                {r.text}
              </blockquote>
              <figcaption className="mt-6 flex items-center justify-between border-t border-[#2A3340] pt-4">
                <div>
                  <p className="font-display text-sm font-600 text-[#F0F4F8]">
                    {r.name}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8B96A5]">
                    {r.role}
                  </p>
                </div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      size={12}
                      className={
                        s < r.stars
                          ? "fill-[#00D9FF] text-[#00D9FF]"
                          : "text-[#2A3340]"
                      }
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>

        <p className="relative z-10 mt-14 max-w-2xl px-4 mx-auto w-full text-center font-mono text-[11px] leading-relaxed text-[#8B96A5]">
          Avaliações acima são exemplos representativos de clientes do
          segmento, criados para ilustrar a experiência. Não são depoimentos
          reais de clientes identificados.
        </p>
      </div>
    </section>
  );
}
