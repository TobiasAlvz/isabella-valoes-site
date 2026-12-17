import { Download, AtSign, Mail, Globe } from "lucide-react";
import { contact } from "../data/contact";
import ContactLink from "../components/ui/ContactLink";
import { GoogleReviews, LocationsGrid } from "../components/home/Locations";

export default function ContactPage() {
  return <section className="iv-page iv-soft">
    <div className="iv-container">
      <h1 className="iv-page-title">Fale com a gente.</h1>
      <div className="iv-national-contact"><span className="iv-national-contact-icon"><Globe size={26} strokeWidth={1.8} aria-hidden="true" /></span><div><h2>{contact.coverage}</h2><p>Onde quer que você esteja, comece pelo WhatsApp. Se preferir o atendimento presencial, visite nossas unidades em Pernambuco.</p></div></div>
      <div className="iv-contact-grid">
        <article className="iv-location-card">
          <h2>Contato</h2>
          <ContactLink />
          <p className="iv-contact-number">{contact.whatsappLabel}</p>
          <a className="iv-text-link" href={`mailto:${contact.email}`}><Mail size={20} aria-hidden="true" />{contact.email}</a>
          <a className="iv-text-link" href={contact.instagramUrl} target="_blank" rel="noopener noreferrer"><AtSign size={20} aria-hidden="true" />{contact.instagram}</a>
          <p>Não envie senhas ou documentos pessoais no primeiro contato.</p>
        </article>
        <article className="iv-location-card iv-card-download">
          <img src="/marca/cartao.webp" width="2048" height="1137" loading="lazy" alt="Cartão do escritório com WhatsApp, e-mail, Instagram e QR Code para contato. Os dados também estão disponíveis em texto nesta página." />
          <a href="/marca/cartao.webp" download="cartao-isabella-valoes.webp" className="iv-text-link"><Download size={18} aria-hidden="true" /> Baixar cartão do escritório</a>
        </article>
      </div>
      <GoogleReviews />
      <h2 className="iv-section-title iv-contact-heading">Nossas unidades presenciais</h2>
      <LocationsGrid />
    </div>
  </section>;
}
