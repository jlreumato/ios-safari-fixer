import { motion, useScroll, useSpring } from "framer-motion";

/** Linha dourada no topo que acompanha o avanço da leitura. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-gold via-champagne to-lilac"
      style={{ scaleX }}
    />
  );
}
