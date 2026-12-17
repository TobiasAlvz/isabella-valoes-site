import { ArrowDown, MapPin } from "lucide-react";
import ContactLink from "../ui/ContactLink";

export default function Hero() {
  return <section className="iv-hero">
    <div className="iv-container iv-hero-grid">
      <div className="iv-hero-copy">
        <p className="iv-overline">Advocacia previdenciária</p>
        <h1>Seu direito,<br className="hidden sm:block" /> <span>sem complicação.</span></h1>
        <p className="iv-lead">Tem dúvidas sobre aposentadoria, BPC ou outro benefício do INSS? A gente explica os caminhos de forma simples.</p>
        <div className="iv-actions">
          <ContactLink />
          <a href="#atuacao" className="iv-button iv-button-secondary">Ver benefícios <ArrowDown size={18} aria-hidden="true" /></a>
        </div>
        <p className="iv-location-line"><MapPin size={18} aria-hidden="true" /> Serra Talhada e Arcoverde • Atendimento online</p>
      </div>
      <div className="iv-hero-art">
        <img src="/marca/vertical.webp" width="2048" height="2048" alt="Isabella Valões Advocacia" fetchPriority="high" />
      </div>
    </div>
  </section>;
}
