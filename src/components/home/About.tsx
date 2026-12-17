import { ArrowRight } from "lucide-react";

export default function About() {
  return <section className="iv-section iv-soft">
    <div className="iv-container iv-about-grid">
      <img src="/marca/horizontal.webp" className="iv-about-image" alt="Identidade visual Isabella Valões Advocacia" width="2048" height="1137" loading="lazy" />
      <div>
        <h2 className="iv-section-title">Direito perto de você.</h2>
        <p className="iv-lead">Somos um escritório voltado ao Direito Previdenciário. Ouvimos sua história, analisamos sua situação e explicamos os próximos passos de forma clara.</p>
        <a className="iv-text-link" href="/escritorio">Conheça o escritório <ArrowRight size={18} aria-hidden="true" /></a>
      </div>
    </div>
  </section>;
}
