import { MessageCircle, Phone } from "lucide-react";
import { contact } from "../../data/contact";

export default function FloatingWhatsApp() {
  return <a className="iv-floating-whatsapp" href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer"
    aria-label={`Abrir WhatsApp do escritório: ${contact.whatsappLabel}`} title="Falar no WhatsApp">
    <span className="iv-whatsapp-icon" aria-hidden="true">
      <MessageCircle size={35} strokeWidth={2.1} />
      <Phone className="iv-whatsapp-phone" size={17} strokeWidth={2.5} />
    </span>
  </a>;
}
