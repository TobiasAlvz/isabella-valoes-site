import { useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { services } from "../data/services";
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
      <div className="iv-detail-card">
        <span className="iv-service-icon"><Icon size={30} aria-hidden="true" /></span>
        <h1 className="iv-page-title">{service.title}</h1>
        <p className="iv-lead">{service.description}</p>
        <p>As informações são gerais. Cada situação precisa de uma análise individual.</p>
        <div className="iv-actions"><ContactLink /><a href="https://www.gov.br/inss/pt-br" target="_blank" rel="noopener noreferrer" className="iv-button iv-button-secondary">Informações do INSS</a></div>
      </div>
    </div>
  </section>;
}
