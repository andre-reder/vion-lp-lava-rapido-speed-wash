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
  MessageCircle,
  Phone,
  MapPin,
  Globe,
  ArrowRight,
  Droplets,
  type LucideIcon,
} from "lucide-react";

const WHATSAPP = "https://wa.me/551239414254";
const PHONE_DISPLAY = "+55 (12) 3941-4254";
const FACEBOOK = "https://www.facebook.com/470309246766880";

function MagneticButton({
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
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.2);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={onMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      whileTap={{ scale: 0.97 }}
      style={{ x: sx, y: sy }}
      className="group relative flex items-center justify-center gap-3 overflow-hidden rounded-md bg-[#00D9FF] px-9 py-5 font-mono text-[14px] font-600 uppercase tracking-[0.14em] text-[#0A0E14] shadow-[0_0_40px_-10px_rgba(0,217,255,0.7)]"
    >
      <span className="relative z-10 flex items-center gap-3">
        {children}
        <ArrowRight
          size={18}
          strokeWidth={2.6}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </span>
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
    </motion.a>
  );
}

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const glowX = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section
      ref={ref}
      id="contato"
      className="relative overflow-hidden border-t border-[#2A3340] bg-[#0A0E14] py-24 sm:py-32"
    >
      <motion.div
        aria-hidden="true"
        style={{ x: glowX }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00D9FF]/10 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,217,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,255,0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 50%, #000 20%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-5 flex items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#00D9FF]">
            08 — Agende
          </span>
          <span className="h-px w-16 bg-[#00D9FF]/40" />
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* CTA copy */}
          <div className="lg:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-700 leading-[1.02] tracking-tight text-[#F0F4F8] sm:text-6xl lg:text-[4.5rem]"
            >
              Seu carro merece
              <br />
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#FF6B35] bg-clip-text text-transparent">
                sair impecável.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#8B96A5] sm:text-lg"
            >
              Agende pelo WhatsApp em segundos. Informe o modelo, o serviço
              desejado e o melhor horário — cuidamos do resto. Sem fila, sem
              surpresa, sem pressa.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <MagneticButton href={WHATSAPP}>
                <MessageCircle size={18} strokeWidth={2.6} />
                Agendar pelo WhatsApp
              </MagneticButton>
              <a
                href="tel:+551239414254"
                className="group flex items-center justify-center gap-2 rounded-md border-2 border-[#00D9FF]/40 bg-white/5 px-7 py-5 font-mono text-[13px] uppercase tracking-[0.14em] text-[#F0F4F8] backdrop-blur-sm transition-colors hover:border-[#00D9FF] hover:bg-white/10"
              >
                <Phone size={16} strokeWidth={2.4} className="text-[#00D9FF]" />
                {PHONE_DISPLAY}
              </a>
            </motion.div>
          </div>

          {/* contact cards */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-4"
            >
              <ContactCard
                icon={MapPin}
                label="Onde estamos"
                value="São José dos Campos · SP"
                hint="Endereço confirmado no agendamento"
              />
              <ContactCard
                icon={Phone}
                label="Telefone"
                value={PHONE_DISPLAY}
                href="tel:+551239414254"
              />
              <ContactCard
                icon={MessageCircle}
                label="WhatsApp"
                value="Atendimento direto"
                href={WHATSAPP}
              />
              <ContactCard
                icon={Globe}
                label="Facebook"
                value="Speed Wash no Facebook"
                href={FACEBOOK}
              />
            </motion.div>
          </div>
        </div>

        {/* footer band inside contact */}
        <div className="mt-20 flex flex-col items-center gap-4 border-t border-[#2A3340] pt-8 text-center">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#00D9FF]/40 bg-[#00D9FF]/10">
              <Droplets size={16} className="text-[#00D9FF]" strokeWidth={2.4} />
            </span>
            <span className="font-display text-base font-700 tracking-tight text-[#F0F4F8]">
              Lava Rápido Speed Wash
            </span>
          </div>
          <p className="max-w-md font-mono text-[11px] leading-relaxed text-[#8B96A5]">
            Proposta conceitual não oficial. Conteúdo e dados podem ser
            fictícios e devem ser confirmados antes da publicação.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8B96A5]">
            São José dos Campos · Lavagem de precisão
          </p>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  icon: Icon,
  label,
  value,
  hint,
  href,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  hint?: string;
  href?: string;
}) {
  const inner = (
    <div className="group flex items-start gap-4 rounded-xl border border-[#2A3340] bg-[#131820] p-5 transition-colors duration-300 hover:border-[#00D9FF]/40">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#00D9FF]/30 bg-[#00D9FF]/10 transition-colors group-hover:border-[#00D9FF]/60">
        <Icon size={18} className="text-[#00D9FF]" strokeWidth={2.2} />
      </span>
      <div className="min-w-0">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8B96A5]">
          {label}
        </p>
        <p className="mt-1 break-words font-display text-base font-600 text-[#F0F4F8]">
          {value}
        </p>
        {hint && (
          <p className="mt-1 font-mono text-[11px] leading-relaxed text-[#8B96A5]">
            {hint}
          </p>
        )}
      </div>
    </div>
  );

  return href ? (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="block"
    >
      {inner}
    </a>
  ) : (
    inner
  );
}
