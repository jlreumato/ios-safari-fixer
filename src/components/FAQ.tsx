import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Reveal from "@/components/fx/Reveal";

const faqs = [
  {
    q: "Quando devo procurar um Reumatologista?",
    a: "Você deve procurar um reumatologista se sentir dores persistentes nas articulações, músculos ou ossos, especialmente se acompanhadas de inchaço, vermelhidão, rigidez matinal ou fadiga intensa. Sintomas como dificuldade para movimentar-se, febre de origem desconhecida e lesões de pele também são sinais de alerta.",
  },
  {
    q: '"Reumatismo" é uma doença única?',
    a: 'Não. O termo "reumatismo" é popularmente usado para descrever dores no corpo, mas na verdade, ele engloba mais de 120 doenças diferentes que afetam o aparelho locomotor (articulações, ossos, músculos, tendões). Artrite reumatoide, artrose, gota e lúpus são exemplos de doenças reumáticas, cada uma com diagnóstico e tratamento específicos.',
  },
  {
    q: "Artrite e Artrose são a mesma coisa?",
    a: "Não. Embora ambas afetem as articulações, a artrite é uma doença inflamatória (como a artrite reumatoide), onde o próprio sistema imune ataca as articulações. Já a artrose (ou osteoartrite) é uma doença degenerativa, causada pelo desgaste da cartilagem ao longo do tempo. Os tratamentos são diferentes para cada caso.",
  },
  {
    q: "O tratamento reumatológico é para a vida toda?",
    a: "Muitas doenças reumáticas são crônicas, o que significa que não têm cura, mas têm controle. O tratamento visa controlar a inflamação, aliviar os sintomas, prevenir danos às articulações e manter a qualidade de vida. Com o acompanhamento correto, é possível entrar em remissão, período em que a doença fica inativa e a medicação pode ser ajustada ou até suspensa, sempre sob orientação médica.",
  },
];

export default function FAQ() {
  return (
    <section className="py-28 lg:py-40">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-deep">Dúvidas</p>
          </Reveal>
          <Reveal variant="mask" className="mt-6">
            <h2 className="text-balance font-display text-[clamp(2.25rem,6vw,4rem)] font-normal leading-[1.05] tracking-tight text-ink">
              Perguntas <span className="italic text-gold">Frequentes</span>
            </h2>
          </Reveal>
        </div>

        <Accordion type="single" collapsible className="mt-16 flex flex-col gap-4">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.08}>
              <AccordionItem value={`faq-${i}`} className="glass-card px-6 sm:px-8">
                <AccordionTrigger className="py-6 text-left font-display text-2xl font-medium text-ink hover:text-gold-deep hover:no-underline lg:text-[1.75rem]">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-7 text-base font-light leading-relaxed text-ink-soft lg:text-lg">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            </Reveal>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
