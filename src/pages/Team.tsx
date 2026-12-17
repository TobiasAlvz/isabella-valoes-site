import { contact } from "../data/contact";
import ContactLink from "../components/ui/ContactLink";

export default function TeamPage() {
  return <section className="iv-page">
    <div className="iv-container iv-about-grid">
      <div>
        <h1 className="iv-page-title">Nossa equipe</h1>
        <h2 className="iv-section-title">Isabella Valões</h2>
        <p className="iv-lead">{contact.attorney}<br />{contact.registration} · Direito Previdenciário</p>
        <ContactLink label="Falar com o escritório" />
      </div>
      <img src="/marca/vertical.webp" alt="Isabella Valões Advocacia" width="2048" height="2048" className="iv-about-image" />
    </div>
  </section>;
}
