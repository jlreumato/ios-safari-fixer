import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/fx/Reveal";

const WHATSAPP_NUMBER = "5582999872509";

export default function WhatsAppForm() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [queixa, setQueixa] = useState("");
  const [preferencia, setPreferencia] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg =
      `Olá, Dra. Juliana! Gostaria de agendar uma consulta.\n\n` +
      `• Nome: ${nome || "-"}\n` +
      `• Telefone: ${telefone || "-"}\n` +
      `• Queixa principal: ${queixa || "-"}\n` +
      `• Melhor horário para retorno: ${preferencia || "-"}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputCls =
    "w-full rounded-sm border border-ink/15 bg-white/80 px-4 py-3 text-base text-ink placeholder:text-ink-soft/70 outline-none transition-[border-color,box-shadow] duration-200 focus:border-gold focus:ring-2 focus:ring-gold/25";

  return (
    <section id="agendar" className="relative py-20 sm:py-24">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="flex flex-col justify-center">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-deep">
              Fale diretamente comigo
            </p>
          </Reveal>
          <Reveal variant="mask" className="mt-4">
            <h2 className="text-balance font-display text-4xl font-normal leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Vamos conversar sobre a sua <span className="italic text-gold">dor.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft">
              Preencha as informações abaixo e envie diretamente para o meu WhatsApp.
              Você receberá um retorno humano, atento e sem pressa.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
        <form
          onSubmit={handleSubmit}
          className="glass-card flex flex-col gap-4 p-6 sm:p-8"
        >
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">
              Nome completo
            </span>
            <input
              type="text"
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className={inputCls}
              placeholder="Como devo te chamar?"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">
              Telefone / WhatsApp
            </span>
            <input
              type="tel"
              required
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              className={inputCls}
              placeholder="(82) 90000-0000"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">
              Queixa principal
            </span>
            <textarea
              required
              value={queixa}
              onChange={(e) => setQueixa(e.target.value)}
              rows={3}
              className={inputCls}
              placeholder="Conte brevemente onde dói e há quanto tempo."
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">
              Melhor horário para retorno
            </span>
            <input
              type="text"
              value={preferencia}
              onChange={(e) => setPreferencia(e.target.value)}
              className={inputCls}
              placeholder="Ex.: manhãs, após 18h..."
            />
          </label>

          <button
            type="submit"
            className="btn-champagne mt-2 inline-flex h-12 items-center justify-center gap-3 px-8"
          >
            Enviar pelo WhatsApp
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
        </Reveal>
      </div>
    </section>
  );
}
