import { useState } from "react";
import { GOOGLE_MAP_EMBED } from "../../data/google";
import { ArrowUpRight, MapPin } from "lucide-react";
import { contact } from "../../data/contact";
import ContactLink from "../ui/ContactLink";
import GoogleReviews from "./GoogleReviews";
export { default as GoogleReviews } from "./GoogleReviews";

export function LocationsGrid() {
  const [open, setOpen] = useState(false);
  return <><div className="iv-location-grid">
    {contact.units.map(unit => <article className="iv-location-card" key={unit.city}>
      <MapPin size={25} className="iv-gold-icon" aria-hidden="true" />
      <h3>{unit.city}</h3>
      <address>{unit.address}<br />{unit.district}<br />{unit.city} — {unit.state}</address>
      <a href={unit.mapUrl} target="_blank" rel="noopener noreferrer" className="iv-text-link">Ver no mapa <ArrowUpRight size={18} aria-hidden="true" /></a>
    </article>)}
  </div>
    <button type="button" className="iv-text-link iv-map-toggle" aria-expanded={open} aria-controls="google-map-panel" onClick={() => setOpen(!open)}>
      <MapPin size={17} aria-hidden="true" />{open ? "Ocultar mapa" : "Mostrar mapa de Serra Talhada"}
    </button>
    <div id="google-map-panel" hidden={!open}>
      {open && <iframe className="iv-google-embed" src={GOOGLE_MAP_EMBED} title="Google Maps — Isabella Valões Advocacia em Serra Talhada" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />}
    </div>
  </>;
}

export default function Locations() {
  return <section className="iv-section iv-locations-section" id="unidades">
    <div className="iv-container">
      <GoogleReviews />
      <div className="iv-section-heading"><h2 className="iv-section-title">Nossas unidades presenciais</h2><ContactLink label="Falar com a equipe" /></div>
      <p className="iv-location-intro">Atendimento presencial em Pernambuco e online em qualquer estado do Brasil.</p>
      <LocationsGrid />

    </div>
  </section>;
}
