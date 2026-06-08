import { MessageCircle } from "lucide-react";
import { contact } from "../data/site";

export function FloatingWhatsApp() {
  const message = encodeURIComponent(
    "Olá, Proflux Tecnologia! Quero conversar sobre um sistema, aplicativo ou dashboard para minha empresa.",
  );

  return (
    <a
      href={`https://wa.me/${contact.whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Conversar com a Proflux pelo WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-lg bg-techGreen text-ink shadow-[0_0_34px_rgba(60,255,176,0.38)] transition hover:-translate-y-1 hover:bg-white"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
