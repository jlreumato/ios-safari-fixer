import Reveal from "@/components/fx/Reveal";
import ReelCarousel from "@/components/testimonials/ReelCarousel";

export default function Testimonials() {
  return (
    <section id="depoimentos" className="overflow-hidden py-28 lg:py-40">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-deep">Depoimentos</p>
        </Reveal>
        <Reveal variant="mask" className="mt-6">
          <h2 className="text-balance font-display text-[clamp(2.25rem,6vw,4rem)] font-normal leading-[1.05] tracking-tight text-ink">
            Histórias reais, <span className="italic text-gold">em vídeo</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-6 max-w-[42ch] text-base font-light leading-relaxed text-ink-soft sm:text-lg">
            Pacientes contam, com suas próprias palavras, o que mudou.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 lg:mt-20">
        <ReelCarousel />
      </div>
    </section>
  );
}
