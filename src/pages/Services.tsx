import { services } from "../data/services";
import ServiceCard from "../components/ui/ServiceCard";

export default function ServicesPage() {
  return <section className="iv-page iv-soft">
    <div className="iv-container">
      <h1 className="iv-page-title">Benefícios do INSS</h1>
      <p className="iv-lead">Conheça nossas áreas de atuação. Atendimento online em todo o Brasil.</p>
      <div className="iv-service-grid">{services.map(service => <ServiceCard key={service.slug} service={service} />)}</div>
    </div>
  </section>;
}
