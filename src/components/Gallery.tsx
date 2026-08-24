import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Droplets, Sparkles, ArrowLeftRight } from "lucide-react";

/**
 * WashBayVisual — inline SVG/CSS illustration of a stylized wash bay.
 * No external assets: fully self-contained, on-brand, with parallax layers.
 */
function WashBayVisual({ y }: { y?: ReturnType<typeof useTransform> }) {
  return (
    <div className="relative h-[115%] w-full overflow-hidden">
      {/* base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0E14] via-[#0C1820] to-[#0A0E14]" />
      {/* grid pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,217,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,255,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* parallax SVG layer */}
      <motion.div
        style={y ? { y } : undefined}
        className="absolute inset-0 flex items-center justify-center"
      >
        <svg
          viewBox="0 0 400 250"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          {/* floor line */}
          <line
            x1="20"
            y1="200"
            x2="380"
            y2="200"
            stroke="#2A3340"
            strokeWidth="1.5"
          />
          {/* floor reflection gradient */}
          <defs>
            <linearGradient id="floorGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#00D9FF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="carBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1A212B" />
              <stop offset="50%" stopColor="#131820" />
              <stop offset="100%" stopColor="#0A0E14" />
            </linearGradient>
            <linearGradient id="carHighlight" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#00D9FF" stopOpacity="0" />
              <stop offset="50%" stopColor="#00D9FF" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#00D9FF" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="sprayGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#00D9FF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="20" y="200" width="360" height="40" fill="url(#floorGlow)" />

          {/* overhead spray glow */}
          <ellipse cx="200" cy="60" rx="120" ry="50" fill="url(#sprayGlow)" />

          {/* water spray streams from top */}
          {[120, 160, 200, 240, 280].map((x, i) => (
            <line
              key={x}
              x1={x}
              y1="30"
              x2={x + (i - 2) * 4}
              y2="120"
              stroke="#00D9FF"
              strokeWidth="1.5"
              strokeOpacity={0.35 + (i % 2) * 0.15}
              strokeLinecap="round"
            />
          ))}

          {/* water droplets */}
          {[
            [100, 90], [310, 95], [85, 130], [325, 135],
            [110, 160], [295, 165], [95, 180], [305, 185],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={1.5 + (i % 3) * 0.5}
              fill="#00D9FF"
              fillOpacity={0.3 + (i % 2) * 0.2}
            />
          ))}

          {/* car silhouette — stylized sedan side profile */}
          <g>
            {/* body */}
            <path
              d="M 90 200 L 90 165 Q 95 150 115 148 L 150 145 Q 165 120 195 118 L 235 118 Q 260 120 275 148 L 305 150 Q 325 152 330 165 L 330 200 Z"
              fill="url(#carBody)"
              stroke="#00D9FF"
              strokeWidth="1.5"
              strokeOpacity="0.6"
            />
            {/* windows */}
            <path
              d="M 155 145 Q 168 125 195 123 L 232 123 Q 255 125 268 145 Z"
              fill="#0A0E14"
              stroke="#00D9FF"
              strokeWidth="1"
              strokeOpacity="0.4"
            />
            {/* window divider */}
            <line x1="210" y1="123" x2="210" y2="145" stroke="#2A3340" strokeWidth="1" />
            {/* highlight stripe */}
            <rect x="95" y="158" width="230" height="2" fill="url(#carHighlight)" />
            {/* wheels */}
            <circle cx="130" cy="200" r="18" fill="#0A0E14" stroke="#2A3340" strokeWidth="2" />
            <circle cx="130" cy="200" r="9" fill="#131820" stroke="#00D9FF" strokeWidth="1" strokeOpacity="0.5" />
            <circle cx="290" cy="200" r="18" fill="#0A0E14" stroke="#2A3340" strokeWidth="2" />
            <circle cx="290" cy="200" r="9" fill="#131820" stroke="#00D9FF" strokeWidth="1" strokeOpacity="0.5" />
            {/* headlight */}
            <ellipse cx="325" cy="160" rx="4" ry="3" fill="#00D9FF" fillOpacity="0.7" />
            {/* taillight */}
            <ellipse cx="95" cy="160" rx="3" ry="2.5" fill="#FF6B35" fillOpacity="0.6" />
          </g>

          {/* foam bubbles on car */}
          {[
            [140, 155], [175, 140], [220, 138], [255, 152],
            [165, 168], [210, 165], [245, 170],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={2 + (i % 3)}
              fill="#F0F4F8"
              fillOpacity={0.15 + (i % 2) * 0.1}
            />
          ))}
        </svg>
      </motion.div>

      {/* brand treatment overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0E14] via-[#0A0E14]/20 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mix-blend-color bg-[#00D9FF]/10"
      />
      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5 sm:p-6">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00D9FF]">
            Ambiente · Conceito
          </span>
          <p className="mt-1 max-w-xs font-display text-lg font-600 text-[#F0F4F8]">
            Organização que você sente desde a recepção.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={ref}
      id="experiencia"
      className="relative border-t border-[#2A3340] bg-[#131820] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-14 max-w-2xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#00D9FF]">
              05 — A experiência
            </span>
            <span className="h-px w-16 bg-[#00D9FF]/40" />
          </div>
          <h2 className="font-display text-4xl font-700 leading-[1.05] tracking-tight text-[#F0F4F8] sm:text-5xl">
            Um espaço pensado
            <br />
            <span className="text-[#8B96A5]">para o carro e para você.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#8B96A5]">
            Ambiente organizado, limpo e funcional. Enquanto o seu carro
            recebe o cuidado, você acompanha de perto — sem pressa, sem
            desconforto. Cada detalhe do espaço existe para tornar a espera
            parte da experiência, não um tempo perdido.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* treated visual */}
          <motion.figure
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative col-span-1 overflow-hidden rounded-2xl border border-[#2A3340] lg:col-span-7"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <WashBayVisual y={prefersReduced ? undefined : imgY} />
            </div>
            <figcaption className="flex items-center gap-2 border-t border-[#2A3340] px-5 py-3">
              <Droplets size={12} className="text-[#8B96A5]" strokeWidth={2} />
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8B96A5]">
                Visual conceitual · Ilustração própria Speed Wash
              </span>
            </figcaption>
          </motion.figure>

          {/* transformation visual */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-1 flex flex-col gap-6 lg:col-span-5"
          >
            <div className="relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-[#2A3340] bg-[#0A0E14] p-6">
              <div className="mb-5 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8B96A5]">
                  Antes / Depois
                </span>
                <ArrowLeftRight
                  size={15}
                  className="text-[#00D9FF]"
                  strokeWidth={2.2}
                />
              </div>

              <div className="flex flex-1 flex-col gap-4">
                {/* before */}
                <div className="relative h-24 overflow-hidden rounded-lg">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#2A2418] via-[#3A3020] to-[#1A1410]" />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-40"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 20% 30%, rgba(80,70,50,0.6) 1px, transparent 2px), radial-gradient(circle at 70% 60%, rgba(60,55,40,0.5) 1px, transparent 2px), radial-gradient(circle at 45% 80%, rgba(70,60,45,0.4) 1px, transparent 2px)",
                      backgroundSize: "40px 40px, 60px 60px, 50px 50px",
                    }}
                  />
                  <span className="absolute bottom-2 left-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8B96A5]">
                    Antes — opaco, com sujeira
                  </span>
                </div>
                {/* after */}
                <div className="relative h-32 overflow-hidden rounded-lg">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0A0E14] via-[#0C2A33] to-[#00D9FF]/30" />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(115deg, transparent 35%, rgba(0,217,255,0.25) 50%, transparent 65%)",
                    }}
                  />
                  <span className="absolute bottom-2 left-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#00D9FF]">
                    Depois — brilho de showroom
                  </span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#8B96A5]">
                A transformação não é só visual: é a sensação de entrar num
                carro que parece ter saído da concessionária.
              </p>
            </div>

            {/* feature pill */}
            <div className="flex items-center gap-3 rounded-xl border border-[#2A3340] bg-[#131820] p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00D9FF]/30 bg-[#00D9FF]/10">
                <Sparkles size={18} className="text-[#00D9FF]" strokeWidth={2.2} />
              </span>
              <p className="text-sm leading-relaxed text-[#8B96A5]">
                <span className="font-600 text-[#F0F4F8]">Espera que vale a pena.</span>{" "}
                Ambiente coberto, sombra e café enquanto o carro recebe cada
                etapa do protocolo.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
