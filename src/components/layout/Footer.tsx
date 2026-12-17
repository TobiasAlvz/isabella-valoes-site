import { contact } from "../../data/contact";
import { AtSign, Mail, MessageCircle } from "lucide-react";

export default function Footer() {
  return <footer className="iv-footer">
    <div className="iv-container">
      <div className="iv-footer-grid">
        <div>
          <a href="/" className="iv-brand">
            <img src="/marca/simbolo.webp" width="52" height="52" alt="" />
            <span><strong>Isabella Valões</strong><small>Advocacia</small></span>
          </a>
          <p>Direito Previdenciário.<br /><strong>{contact.coverage}.</strong><br />{contact.inPerson}.</p><p className="iv-registration">{contact.attorney}<br />{contact.registration}</p>
        </div>
        <div><h2>Conheça</h2>
          <nav aria-label="Navegação no rodapé">
            <a href="/atuacao">Benefícios</a><a href="/escritorio">Escritório</a><a href="/equipe">Equipe</a><a href="/como-funciona">Como funciona</a><a href="/duvidas-frequentes">Dúvidas</a>
          </nav>
        </div>
        <div><h2>Contato</h2>
          <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} aria-hidden="true" /> {contact.whatsappLabel}</a>
          <a href={`mailto:${contact.email}`}><Mail size={16} aria-hidden="true" /> {contact.email}</a>
          <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer"><AtSign size={16} aria-hidden="true" /> {contact.instagram}</a>
        </div>
      </div>
      <div className="iv-footer-bottom"><span>© {new Date().getFullYear()} Isabella Valões Advocacia</span><a href="/politica-de-privacidade">Privacidade</a></div>
    </div>
  </footer>;
}
