import { MessageCircle } from "lucide-react";
import { contact } from "../../data/contact";

export default function ContactLink({ label = "Falar no WhatsApp", className = "" }: { label?: string; className?: string }) {
  return <a className={`iv-button iv-button-primary ${className}`} href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer">
    <MessageCircle size={20} aria-hidden="true" />{label}
  </a>;
}
