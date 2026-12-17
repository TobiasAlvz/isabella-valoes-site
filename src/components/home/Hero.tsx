import { ArrowDown, Globe, MapPin } from "lucide-react";
import ContactLink from "../ui/ContactLink";
import { contact } from "../../data/contact";

export default function Hero() {
  return <section className="iv-hero">
    <div className="iv-container iv-hero-grid">
      <div className="iv-hero-copy">
        <p className="iv-overline">Dra. Isabella Valões · OAB/PE 61.641</p>
        <h1>Seu direito,<br /><span>sem complicação.</span></h1>
        <p className="iv-lead">Trabalhou na roça ou na cidade? Está com dificuldade para receber um benefício do INSS? Conheça seus direitos.</p>
        <div className="iv-hero-coverage"><Globe size={24} strokeWidth={1.8} aria-hidden="true" /><strong>{contact.coverage}</strong></div>
        <div className="iv-actions">
          <ContactLink />
          <a href="#atuacao" className="iv-button iv-button-secondary">Ver benefícios <ArrowDown size={18} aria-hidden="true" /></a>
        </div>
        <p className="iv-location-line"><MapPin size={18} aria-hidden="true" /> {contact.inPerson}</p>
      </div>
      <div className="iv-hero-art" aria-hidden="true">
        <div className="iv-hero-orbit" />
        <div className="iv-hero-image"><img src="/marca/simbolo.webp" width="2048" height="2048" alt="" fetchPriority="high" /></div>
        <div className="iv-hero-art-caption"><span>ISABELLA VALÕES</span><small>ADVOCACIA</small></div>
      </div>
    </div>
  </section>;
}
