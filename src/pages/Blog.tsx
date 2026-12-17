import { services } from "../data/services";
import { ArrowRight } from "lucide-react";

export default function BlogPage() {
  return <section className="iv-page">
    <div className="iv-container iv-narrow">
      <h1 className="iv-page-title">Entenda seus direitos</h1>
      <div className="iv-info-list">
        {services.map(service => <a key={service.slug} className="iv-text-link" href={`/atuacao/${service.slug}`}>{service.title}<ArrowRight size={18} aria-hidden="true" /></a>)}
        <a className="iv-text-link" href="/duvidas-frequentes">Dúvidas frequentes<ArrowRight size={18} aria-hidden="true" /></a>
      </div>
    </div>
  </section>;
}
