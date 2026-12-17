import { ArrowRight } from "lucide-react";
import type { services } from "../../data/services";

export default function ServiceCard({ service }: { service: (typeof services)[number] }) {
  const Icon = service.icon;
  return <a href={`/atuacao/${service.slug}`} className="iv-service-card">
    <span className="iv-service-icon"><Icon size={25} strokeWidth={1.7} aria-hidden="true" /></span>
    <h3>{service.title}</h3>
    <p>{service.short}</p>
    <span className="iv-service-link">Saiba mais <ArrowRight size={17} aria-hidden="true" /></span>
  </a>;
}
