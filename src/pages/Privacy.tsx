import { contact } from "../data/contact";

export default function Privacy() {
  return <section className="iv-page">
    <div className="iv-container iv-narrow">
      <h1 className="iv-page-title">Privacidade</h1>
      <p>Aviso preliminar, sujeito à revisão jurídica antes da publicação definitiva.</p>
      <h2 className="iv-section-title">Informações pessoais</h2>
      <p>O site apresenta informações institucionais e links para serviços de terceiros, como WhatsApp, Instagram e Google Maps. Estes serviços possuem práticas de privacidade próprias. Evite enviar documentos, senhas ou dados médicos antes de receber orientação da equipe.</p>
      <h2 className="iv-section-title">Dúvidas</h2>
      <p>Entre em contato pelo <a className="iv-text-link" href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp {contact.whatsappLabel}</a> ou pelo e-mail <a className="iv-text-link" href={`mailto:${contact.email}`}>{contact.email}</a>.</p>
    </div>
  </section>;
}
