import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import heroReel from "@/assets/hero-reel-juliana.mp4";
import heroReelDesktop from "@/assets/hero-carousel-desktop-v3.mp4.asset.json";
import RollingText from "@/components/ui/RollingText";

const WHATSAPP_URL = "https://wa.me/5582999872509?text=Olá! Gostaria de agendar uma consulta com a Dra. Juliana Leal.";

export default function Hero() {
  const [revealed, setRevealed] = useState(false);
  const [colorized, setColorized] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const apply = () => setIsDesktop(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // Texto e botões sobem automaticamente e permanecem sobre o vídeo
  useEffect(() => {
    const t = window.setTimeout(() => setRevealed(true), 900);
    // Começa em preto e branco e ganha cor em 1,5s
    const c = window.setTimeout(() => setColorized(true), 400);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(c);
    };
  }, []);

  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden bg-paper">
      {/* Vídeo em tela cheia */}
      <div className="absolute inset-0 h-full w-full overflow-hidden">
        <video
          key={isDesktop ? "desktop" : "mobile"}
          className="h-full w-full origin-center object-cover"
          style={{
            imageRendering: "auto",
            filter: colorized ? "grayscale(0)" : "grayscale(1)",
            WebkitFilter: colorized ? "grayscale(0)" : "grayscale(1)",
            transition: "filter 1500ms ease-out, -webkit-filter 1500ms ease-out",
          }}
          src={isDesktop ? heroReelDesktop.url : heroReel}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-ink/10" />
      </div>

      {/* Conteúdo sobreposto na parte inferior */}
      <div className="pointer-events-none relative z-10 flex min-h-[100dvh] w-full flex-col justify-end pb-10 sm:pb-14">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] transition-opacity duration-500"
          style={{
            opacity: revealed ? 1 : 0,
            background:
              "linear-gradient(to top, rgba(255,253,248,0.98) 0%, rgba(255,253,248,0.9) 45%, rgba(255,253,248,0) 100%)",
          }}
        />

        <div
          className="pointer-events-auto relative transition-[opacity,transform] duration-700 ease-out"
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? "translateY(0)" : "translateY(48px)",
          }}
        >
          <div className="mx-auto w-full max-w-3xl px-4 text-center sm:px-6 lg:max-w-6xl">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-gold-deep">
              Reumatologia · Especialista em Dor
            </p>

            <h1
              className="text-balance font-display text-4xl font-normal leading-[1.02] tracking-tight text-ink sm:text-5xl lg:whitespace-nowrap lg:text-6xl"
            >
              Viver com <span className="italic text-gold">DOR</span> não é NORMAL
            </h1>

            <p className="mx-auto mt-5 max-w-[42ch] text-sm font-light leading-relaxed text-ink-soft sm:text-base">
              Dra. Juliana Leal · CRM/AL 6717 · RQE 4857
              <span className="mt-1 block">Pós-graduada em Dor Crônica pela USP — São Paulo</span>
            </p>
          </div>

          <div className="mx-auto mt-7 flex flex-col items-center gap-4 px-4 sm:flex-row sm:justify-center">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="btn-champagne btn-glow-ring group gap-2 px-8"
              >
                <WhatsAppIcon size={20} />
                <RollingText>Agendar Consulta</RollingText>
              </Button>
            </a>

            <a
              href="#sobre"
              className="btn-ink-outline group inline-flex h-12 items-center gap-2 px-8"
            >
              <RollingText>Conheça a Dra. Juliana</RollingText>
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <a
          href="#sobre"
          className="pointer-events-auto relative mx-auto mt-6 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-ink-soft transition-colors hover:text-ink"
        >
          Role para explorar
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
