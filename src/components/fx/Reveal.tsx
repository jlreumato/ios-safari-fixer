import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Atraso em segundos, para escalonar elementos vizinhos. */
  delay?: number;
  /** "blur": surge desfocado e sobe. "mask": sobe de trás de uma máscara (títulos). */
  variant?: "blur" | "mask";
}

const EASE = [0.22, 1, 0.36, 1] as const;

/** Entrada ao rolar: o conteúdo ganha foco e sobe uma única vez. */
export default function Reveal({ children, className, delay = 0, variant = "blur" }: RevealProps) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  if (variant === "mask") {
    return (
      <div className={className} style={{ overflow: "hidden", paddingBottom: "0.12em" }}>
        <motion.div
          initial={{ y: "105%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: EASE, delay }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
