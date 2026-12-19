import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

const WHATSAPP_URL = "https://wa.me/5582999872509?text=Olá! Gostaria de agendar uma consulta com a Dra. Juliana Leal.";

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp"
      className="wa-pulse fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-paper/80 backdrop-blur-md transition-transform duration-200 hover:scale-110 active:scale-95"
      style={{ boxShadow: "0 12px 30px -10px rgba(42,34,51,0.3)" }}
    >
      <WhatsAppIcon size={30} />
    </a>
  );
}
