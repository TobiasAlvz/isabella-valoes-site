import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import ContactLink from "../ui/ContactLink";

const navigation = [
  { label: "Início", href: "/" },
  { label: "Benefícios", href: "/atuacao" },
  { label: "Escritório", href: "/escritorio" },
  { label: "Dúvidas", href: "/duvidas-frequentes" },
  { label: "Contato", href: "/contato" },
];

export default function Header() {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [isOpen]);

  return (
    <header className="iv-header">
      <a href="#conteudo-principal" className="iv-skip">Ir para o conteúdo</a>
      <div className="iv-container iv-header-inner">
        <a href="/" className="iv-brand">
          <img src="/marca/simbolo.webp" width="54" height="54" alt="" />
          <span><strong>Isabella Valões</strong><small>Advocacia</small></span>
        </a>
        <nav className="iv-desktop-nav" aria-label="Navegação principal">
          {navigation.map(item => <a href={item.href} key={item.href} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</a>)}
        </nav>
        <ContactLink label="WhatsApp" className="iv-header-contact" />
        <button className="iv-menu-button" ref={menuButton} type="button" aria-label={isOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={isOpen} aria-controls="mobile-navigation" onClick={() => setIsOpen(open => !open)}>
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav id="mobile-navigation" className="iv-mobile-nav" aria-label="Menu mobile" hidden={!isOpen}>
        {navigation.map(item => <a href={item.href} key={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={() => setIsOpen(false)}>{item.label}</a>)}
        <ContactLink />
      </nav>
    </header>
  );
}
