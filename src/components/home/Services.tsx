import { services } from "../../data/services";
import ServiceCard from "../ui/ServiceCard";

export default function Services() {
  return <section className="iv-section iv-services-section" id="atuacao" aria-labelledby="beneficios-titulo">
    <div className="iv-container">
      <div className="iv-home-section-heading"><p className="iv-overline">Áreas de atuação</p><h2 id="beneficios-titulo" className="iv-section-title">Qual benefício você procura?</h2></div>
      <div className="iv-service-grid">{services.map(service => <ServiceCard key={service.slug} service={service} />)}</div>
    </div>
  </section>;
}
