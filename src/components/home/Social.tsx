import { ArrowUpRight, Camera, BookOpen, Users, CircleHelp } from "lucide-react";
import { contact } from "../../data/contact";

const highlights = [
  { label: "Benefícios", icon: BookOpen, url: "https://www.instagram.com/stories/highlights/18072152815945815/" },
  { label: "Dúvidas", icon: CircleHelp, url: "https://www.instagram.com/stories/highlights/18081715183838228/" },
  { label: "Equipe", icon: Users, url: "https://www.instagram.com/stories/highlights/17901694092089085/" },
];

export default function Social() {
  return <section className="iv-section iv-social-section" aria-labelledby="instagram-titulo">
    <div className="iv-container iv-social-panel">
      <div className="iv-social-copy">
        <p className="iv-overline"><Camera size={19} aria-hidden="true" /> Instagram</p>
        <h2 className="iv-section-title" id="instagram-titulo">Informação que faz parte do seu dia.</h2>
        <p className="iv-lead">Acompanhe nossas orientações, tire dúvidas sobre o INSS e conheça a rotina do escritório.</p>
        <a className="iv-button iv-button-secondary" href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">{contact.instagram}<ArrowUpRight size={18} aria-hidden="true" /></a>
      </div>
      <div className="iv-highlight-grid" aria-label="Destaques do Instagram">
        {highlights.map(({ label, url, icon: Icon }) => <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="iv-highlight">
          <span className="iv-highlight-icon"><Icon size={29} strokeWidth={1.5} aria-hidden="true" /></span>
          <strong>{label}</strong><ArrowUpRight size={15} aria-hidden="true" />
        </a>)}
      </div>
    </div>
  </section>;
}
