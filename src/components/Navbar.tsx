import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Menu, MessageCircle, Phone, X, Droplets } from "lucide-react";

const NAV = [
  { label: "Manifesto", href: "#manifesto" },
  { label: "Serviços", href: "#servicos" },
  { label: "Processo", href: "#processo" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Avaliações", href: "#avaliacoes" },
  { label: "Contato", href: "#contato" },
];

const WHATSAPP = "https://wa.me/551239414254";
const PHONE_DISPLAY = "+55 (12) 3941-4254";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0.35, 0.92]);
  const blur = useTransform(scrollY, [0, 80], [6, 14]);
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 0.6]);

  // Active section detection
  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive("#" + e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Lock scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        style={{
          backgroundColor: useTransform(
            bgOpacity,
            (o) => `rgba(10,14,20,${o})`
          ),
          backdropFilter: useTransform(blur, (b) => `blur(${b}px)`),
          borderColor: useTransform(
            borderOpacity,
            (o) => `rgba(42,51,64,${o})`
          ),
        }}
        className="sticky top-0 z-50 border-b"
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Logo */}
          <a
            href="#top"
            className="group flex items-center gap-2.5"
            aria-label="Lava Rápido Speed Wash — início"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-md border border-[#00D9FF]/40 bg-[#00D9FF]/10">
              <Droplets
                size={18}
                className="text-[#00D9FF]"
                strokeWidth={2.4}
              />
              <span className="absolute inset-0 rounded-md bg-[#00D9FF]/20 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[15px] font-700 tracking-tight text-[#F0F4F8]">
                Speed Wash
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#8B96A5]">
                Lava Rápido
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-7 lg:flex">
            {NAV.map((item) => {
              const isActive = active === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group relative font-mono text-[12px] uppercase tracking-[0.14em] text-[#F0F4F8]/85 transition-colors hover:text-[#00D9FF]"
                  >
                    {item.label}
                    <span
                      className={`absolute -bottom-1.5 left-0 h-px bg-[#00D9FF] transition-transform duration-300 ${
                        isActive
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }`}
                      style={{ transformOrigin: "left" }}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-md border-2 border-[#00D9FF]/50 bg-[#00D9FF]/10 px-4 py-2 font-mono text-[12px] uppercase tracking-[0.12em] text-[#F0F4F8] transition-colors hover:border-[#00D9FF] hover:bg-[#00D9FF]/20"
            >
              <MessageCircle size={14} strokeWidth={2.4} />
              Agendar
            </a>
            <a
              href={`tel:+551239414254`}
              className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.12em] text-[#8B96A5] transition-colors hover:text-[#00D9FF]"
            >
              <Phone size={13} strokeWidth={2.2} />
              {PHONE_DISPLAY}
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(true)}
            aria-label="Abrir menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/5 text-[#F0F4F8] lg:hidden"
          >
            <Menu size={20} strokeWidth={2.2} />
          </button>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[55] bg-black/70 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed right-0 top-0 z-[56] flex h-[100dvh] w-[82vw] max-w-[340px] flex-col border-l border-[#2A3340] bg-[#0A0E14] px-6 py-6 lg:hidden"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B96A5]">
                  Navegação
                </span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Fechar menu"
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/5 text-[#F0F4F8]"
                >
                  <X size={20} strokeWidth={2.2} />
                </button>
              </div>

              <ul className="mt-10 flex flex-col gap-1">
                {NAV.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between border-b border-white/5 py-4 font-display text-lg font-500 text-[#F0F4F8] transition-colors hover:text-[#00D9FF]"
                    >
                      {item.label}
                      <span className="font-mono text-[11px] text-[#8B96A5]">
                        0{i + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto flex flex-col gap-3 pt-8">
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-md bg-[#00D9FF] px-5 py-3.5 font-mono text-[13px] font-600 uppercase tracking-[0.12em] text-[#0A0E14]"
                >
                  <MessageCircle size={16} strokeWidth={2.4} />
                  Agendar pelo WhatsApp
                </a>
                <a
                  href="tel:+551239414254"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-md border-2 border-[#00D9FF]/40 px-5 py-3.5 font-mono text-[13px] uppercase tracking-[0.12em] text-[#F0F4F8]"
                >
                  <Phone size={15} strokeWidth={2.2} />
                  {PHONE_DISPLAY}
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
