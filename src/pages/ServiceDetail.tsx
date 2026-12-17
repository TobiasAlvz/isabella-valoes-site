import { useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Check, FileText, Globe } from "lucide-react";
import { services } from "../data/services";
import { contact } from "../data/contact";
import ContactLink from "../components/ui/ContactLink";
import NotFound from "./NotFound";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find(item => item.slug === slug);
  if (!service) return <NotFound />;
  const Icon = service.icon;
  return <section className="iv-page iv-soft">
    <div className="iv-container iv-narrow">
      <a href="/atuacao" className="iv-text-link"><ArrowLeft size={18} aria-hidden="true" /> Todos os benefícios</a>
      <div className="iv-detail-card iv-guide-intro">
        <span className="iv-service-icon"><Icon size={30} aria-hidden="true" /></span>
        <h1 className="iv-page-title">{service.title}</h1>
        <p className="iv-lead">{service.description}</p>
        <div className="iv-guide-contact"><ContactLink label="Falar com o escritório" /><span><Globe size={19} aria-hidden="true" /> {contact.coverage}</span></div>
      </div>
      <div className="iv-guide-grid">
        <section className="iv-guide-card"><h2>Em quais situações?</h2><ul>{service.points.map(point => <li key={point}><Check size={19} aria-hidden="true" />{point}</li>)}</ul></section>
        <section className="iv-guide-card"><h2>O que ter em mãos</h2><ul>{service.documents.map(doc => <li key={doc}><FileText size={19} aria-hidden="true" />{doc}</li>)}</ul></section>
      </div>
      <section className="iv-guide-answer">
        <h2>{service.question}</h2><p>{service.answer}</p>
        <a href={service.source} target="_blank" rel="noopener noreferrer" className="iv-text-link">Informações oficiais do INSS <ArrowUpRight size={17} aria-hidden="true" /></a>
      </section>
    </div>
  </section>;
}
