import { ArrowRight, MessageCircle, Scale, Globe } from "lucide-react";

import { contact } from "../../data/contact";

export default function About() {
  return <section className="iv-section iv-about-section">
    <div className="iv-container iv-about-grid">
      <div className="iv-about-art">
        <img src="/marca/horizontal.webp" className="iv-about-image" alt="Isabella Valões Advocacia" width="2048" height="1137" loading="lazy" />
      </div>
      <div>
        <p className="iv-overline">Sobre o escritório</p>
        <h2 className="iv-section-title">Direito perto de você.</h2>
        <p className="iv-lead">Por trás de cada benefício, existe uma história de vida. Na Isabella Valões Advocacia, você pode conversar sobre seu trabalho, sua saúde e suas dúvidas do INSS com uma equipe que atua em Direito Previdenciário.</p>
        <ul className="iv-about-points">
          <li><MessageCircle aria-hidden="true" size={20} /> Conversa em português claro</li>
          <li><Scale aria-hidden="true" size={20} /> Análise do histórico e dos documentos</li>
          <li><Globe aria-hidden="true" size={20} /> {contact.coverage}</li>
        </ul>
        <a className="iv-text-link" href="/escritorio">Conheça o escritório <ArrowRight size={18} aria-hidden="true" /></a>
      </div>
    </div>
  </section>;
}
