import { ArrowUpRight, MapPin, Search } from "lucide-react";
import { contact } from "../../data/contact";
import ContactLink from "../ui/ContactLink";

export function LocationsGrid() {
  return <div className="iv-location-grid">
    {contact.units.map(unit => <article className="iv-location-card" key={unit.city}>
      <MapPin size={25} className="iv-gold-icon" aria-hidden="true" />
      <h3>{unit.city}</h3>
      <address>{unit.address}<br />{unit.district}<br />{unit.city} — {unit.state}</address>
      <a href={unit.mapUrl} target="_blank" rel="noopener noreferrer" className="iv-text-link">Ver no mapa <ArrowUpRight size={18} aria-hidden="true" /></a>
    </article>)}
  </div>;
}

export function GoogleReviews() {
  return <div className="iv-google-row">
    <div className="iv-google-copy">
      <span className="iv-google-icon"><Search size={26} aria-hidden="true" /></span><div><h3>Avaliações no Google</h3>
      <p>Veja o perfil de Serra Talhada e as avaliações publicadas diretamente no Google.</p></div>
    </div>
    <a className="iv-button iv-button-secondary" href={contact.googleProfile} target="_blank" rel="noopener noreferrer">Ver avaliações no Google <ArrowUpRight size={19} aria-hidden="true" /></a>
  </div>;
}

export default function Locations() {
  return <section className="iv-section iv-locations-section" id="unidades">
    <div className="iv-container">
      <div className="iv-section-heading"><h2 className="iv-section-title">Onde estamos</h2><ContactLink label="Falar com a equipe" /></div>
      <LocationsGrid />
      <GoogleReviews />
    </div>
  </section>;
}
