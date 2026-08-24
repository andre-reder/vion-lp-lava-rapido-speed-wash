import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  Droplets,
  Gauge,
  MessageCircle,
  Shield,
  Sparkles,
  Star,
} from "lucide-react";

const WHATSAPP = "https://wa.me/551239414254";

/** Magnetic CTA — subtle attraction toward cursor on pointer:fine. */
function MagneticCTA({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const prefersReduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 200, damping: 15 });
  const sy = useSpring(my, { stiffness: 200, damping: 15 });

  const onMove = (e: React.MouseEvent) => {
    if (prefersReduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    mx.set(dx * 0.25);
    my.set(dy * 0.35);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.97 }}
      className="group relative flex items-center gap-2.5 overflow-hidden rounded-md bg-[#00D9FF] px-7 py-4 font-mono text-[13px] font-600 uppercase tracking-[0.14em] text-[#0A0E14] shadow-[0_0_30px_-8px_rgba(0,217,255,0.6)]"
    >
      <span className="relative z-10 flex items-center gap-2.5">
        {children}
        <ArrowRight
          size={16}
          strokeWidth={2.6}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </span>
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
    </motion.a>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const visualY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.09, delayChildren: 0.1 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-hidden bg-[#0A0E14]"
    >
      {/* Ambient grid + glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,217,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,255,0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 40%, #000 30%, transparent 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[680px] -translate-x-1/2 rounded-full bg-[#00D9FF]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-[#FF6B35]/8 blur-[100px]"
      />

      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl grid-cols-1 items-center gap-10 px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-12 md:grid-cols-12 md:gap-8 lg:px-12 lg:pt-16">
        {/* Left — copy */}
        <motion.div
          style={prefersReduced ? undefined : { y: textY, opacity: fade }}
          variants={container}
          initial="hidden"
          animate="show"
          className="md:col-span-7"
        >
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-[#00D9FF]/30 bg-[#00D9FF]/5 px-3.5 py-1.5"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00D9FF] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#00D9FF]" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B96A5]">
              São José dos Campos · Lavagem de precisão
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-[2.25rem] font-700 leading-[0.98] tracking-tight text-[#F0F4F8] sm:text-6xl lg:text-[5.25rem]"
          >
            Mais que limpo.
            <br />
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-[#00D9FF] via-[#00D9FF] to-[#FF6B35] bg-clip-text text-transparent">
                Impecável.
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 300 14"
                className="absolute -bottom-2 left-0 h-3 w-full text-[#00D9FF]/40"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 8 Q 75 2 150 7 T 298 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-xl text-base leading-relaxed text-[#8B96A5] sm:text-lg"
          >
            Lavagem automotiva que trata cada veículo como uma peça de
            engenharia. Água, espuma, cera e técnica na medida certa — para
            devolver o brilho de showroom e proteger o que você dirige todos
            os dias.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-row flex-wrap items-center gap-4"
          >
            <MagneticCTA href={WHATSAPP}>
              <MessageCircle size={16} strokeWidth={2.6} />
              Agendar agora
            </MagneticCTA>
            <a
              href="#servicos"
              className="group flex items-center gap-2 rounded-md border-2 border-white/25 bg-white/5 px-6 py-4 font-mono text-[13px] uppercase tracking-[0.14em] text-[#F0F4F8] backdrop-blur-sm transition-colors hover:border-[#00D9FF]/60 hover:bg-white/10"
            >
              Ver serviços
              <ArrowRight
                size={15}
                strokeWidth={2.4}
                className="text-[#00D9FF] transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </motion.div>

          {/* Social proof */}
          <motion.div
            variants={item}
            className="mt-9 hidden items-center gap-5 sm:flex"
          >
            <div className="flex items-center gap-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  size={15}
                  className="fill-[#00D9FF] text-[#00D9FF]"
                  strokeWidth={1.5}
                />
              ))}
            </div>
            <p className="font-mono text-[12px] leading-relaxed text-[#8B96A5]">
              Avaliações de clientes do segmento
              <span className="text-[#F0F4F8]/70"> · exemplos ilustrativos</span>
            </p>
          </motion.div>
        </motion.div>

        {/* Right — wash console */}
        <motion.div
          style={prefersReduced ? undefined : { y: visualY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative md:col-span-5"
        >
          <WashConsole />
        </motion.div>
      </div>
    </section>
  );
}

/** Stylized "wash console" — engineered spec panel with animated progress. */
function WashConsole() {
  const stages = [
    { label: "Pré-lavagem", pct: 100, icon: Droplets },
    { label: "Espuma ativa", pct: 88, icon: Sparkles },
    { label: "Enxágue", pct: 64, icon: Gauge },
    { label: "Secagem + Cera", pct: 32, icon: Shield },
  ];

  return (
    <div className="relative mx-auto max-w-md md:max-w-none lg:max-w-none">
      {/* glow behind */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-[#00D9FF]/15 to-[#FF6B35]/10 blur-2xl"
      />
      <div className="relative overflow-hidden rounded-2xl border border-[#2A3340] bg-[#131820]/80 shadow-2xl backdrop-blur-sm">
        {/* header */}
        <div className="flex items-center justify-between border-b border-[#2A3340] px-5 py-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B35]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#00D9FF]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#8B96A5]/40" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8B96A5]">
            speed-wash · console
          </span>
        </div>

        {/* body */}
        <div className="p-5 sm:p-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8B96A5]">
                Veículo em atendimento
              </p>
              <p className="mt-1 font-display text-xl font-600 text-[#F0F4F8]">
                Sedan · Cor prata
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8B96A5]">
                ETA
              </p>
              <p className="font-mono text-xl font-600 text-[#00D9FF]">
                00:18
              </p>
            </div>
          </div>

          {/* progress stages */}
          <div className="mt-6 flex flex-col gap-3.5">
            {stages.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.label}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon
                        size={13}
                        className="text-[#00D9FF]"
                        strokeWidth={2.2}
                      />
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F0F4F8]/85">
                        {s.label}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#8B96A5]">
                      {s.pct}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#0A0E14]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.pct}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.1,
                        delay: 0.4 + i * 0.18,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-[#00D9FF] to-[#00D9FF]/60"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* footer stats */}
          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[#2A3340] pt-5">
            {[
              { k: "Pressão", v: "120 bar" },
              { k: "Espuma", v: "pH neutro" },
              { k: "Cera", v: "Carnaúba" },
            ].map((stat) => (
              <div key={stat.k}>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#8B96A5]">
                  {stat.k}
                </p>
                <p className="mt-1 font-mono text-sm font-500 text-[#F0F4F8]">
                  {stat.v}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
