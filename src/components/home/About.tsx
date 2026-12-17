import { ArrowRight, MessageCircle, Scale, MapPin } from "lucide-react";

export default function About() {
  return <section className="iv-section iv-about-section">
    <div className="iv-container iv-about-grid">
      <div className="iv-about-art">
        <img src="/marca/horizontal.webp" className="iv-about-image" alt="Isabella Valões Advocacia" width="2048" height="1137" loading="lazy" />
      </div>
      <div>
        <p className="iv-overline">Sobre o escritório</p>
        <h2 className="iv-section-title">Direito perto de você.</h2>
        <p className="iv-lead">Somos um escritório voltado ao Direito Previdenciário. Ouvimos sua história, analisamos sua situação e explicamos os próximos passos de forma clara.</p>
        <ul className="iv-about-points">
          <li><MessageCircle aria-hidden="true" size={20} /> Atendimento com linguagem simples</li>
          <li><Scale aria-hidden="true" size={20} /> Orientação individualizada</li>
          <li><MapPin aria-hidden="true" size={20} /> Presencial ou online</li>
        </ul>
        <a className="iv-text-link" href="/escritorio">Conheça o escritório <ArrowRight size={18} aria-hidden="true" /></a>
      </div>
    </div>
  </section>;
}
