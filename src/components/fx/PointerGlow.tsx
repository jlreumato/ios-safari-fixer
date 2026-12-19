import { useEffect } from "react";

const TARGETS = ".btn-champagne, .btn-ink-outline, .glass-card";

/**
 * Informa a posição do cursor a botões e cartões (variáveis --mx / --my),
 * para que o preenchimento e o brilho nasçam de onde o cursor está.
 */
export default function PointerGlow() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const el = target?.closest?.(TARGETS) as HTMLElement | null;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}
