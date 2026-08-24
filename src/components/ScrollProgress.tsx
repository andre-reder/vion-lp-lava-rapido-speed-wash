import { motion, useScroll, useSpring } from "framer-motion";

/**
 * ScrollProgress — thin cyan progress bar fixed at the very top.
 * Uses page scroll progress with spring smoothing.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[70] h-[3px] w-full origin-left bg-gradient-to-r from-[#00D9FF] via-[#00D9FF] to-[#FF6B35]"
    />
  );
}
