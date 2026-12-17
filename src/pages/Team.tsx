import { contact } from "../data/contact";
import ContactLink from "../components/ui/ContactLink";

export default function TeamPage() {
  return <section className="iv-page">
    <div className="iv-container iv-about-grid">
      <div>
        <p className="iv-overline">Advogada</p><h1 className="iv-page-title">Dra. Isabella Valões</h1>
        <p className="iv-lead">{contact.attorney}<br />{contact.registration}</p><p>Atuação em Direito Previdenciário, com atendimento online em todo o Brasil e unidades presenciais em Serra Talhada e Arcoverde (PE).</p><div className="iv-actions"><a className="iv-text-link" href="/atuacao">Conheça as áreas de atuação</a></div>
        <ContactLink label="Falar com o escritório" />
      </div>
      <img src="/marca/vertical.webp" alt="Isabella Valões Advocacia" width="2048" height="2048" className="iv-about-image" />
    </div>
  </section>;
}
