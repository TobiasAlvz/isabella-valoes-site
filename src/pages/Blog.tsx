import { services } from "../data/services";
import ServiceCard from "../components/ui/ServiceCard";

export default function BlogPage() {
  return <section className="iv-page iv-soft">
    <div className="iv-container">
      <h1 className="iv-page-title">Entenda seus direitos</h1>
      <p className="iv-lead">Guias para entender os benefícios do INSS, situações comuns e documentos úteis.</p>
      <div className="iv-service-grid">{services.map(service => <ServiceCard key={service.slug} service={service} />)}</div>
      <a className="iv-text-link" href="/duvidas-frequentes">Mais perguntas e respostas</a>
    </div>
  </section>;
}
