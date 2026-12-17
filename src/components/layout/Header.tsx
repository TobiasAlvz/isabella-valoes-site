import { useEffect, useState } from "react";
import { contact } from "../../data/contact";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logo from "../../assets/images/logo.jpg";

const navigation = [
  { label: "Escritório", href: "/escritorio" },
  { label: "Atuação", href: "/atuacao" },
  { label: "Como funciona", href: "/como-funciona" },
  { label: "Conteúdos", href: "/conteudos" },
];

const whatsapp = contact.whatsappUrl;

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setIsOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      {/* Barra superior */}
      <div className="hidden bg-[#0c1014] text-white md:block">
        <div className="mx-auto flex h-9 max-w-[1280px] items-center justify-between px-6 text-[10px] font-medium uppercase tracking-[0.12em]">
          <span className="text-white/70">
            Isabella Valões Advocacia
          </span>

          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/50 transition-colors hover:text-[#e87822]"
          >
            WhatsApp · {contact.whatsappLabel}
          </a>
        </div>
      </div>

      {/* Navegação */}
      <div className="border-b border-[#202739]/10 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-[1280px] items-center justify-between px-6 lg:px-8">
          <a
            href="/"
            className="group flex items-center gap-3"
            aria-label="Isabella Valões Advocacia - início"
          >
            <img
              src={logo}
              alt="Isabella Valões Advocacia"
              className="h-12 w-12 rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
            />

            <div className="leading-none">
              <span className="block font-serif text-[19px] tracking-[-0.025em] text-[#202739]">
                Isabella Valões
              </span>

              <span className="mt-1.5 block text-[9px] font-semibold uppercase tracking-[0.28em] text-[#e87822]">
                Advocacia
              </span>
            </div>
          </a>

          {/* Menu desktop */}
          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Navegação principal"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative text-[13px] font-medium text-[#3f454d] transition-colors duration-200 hover:text-[#e87822]"
              >
                {item.label}

                <span className="absolute -bottom-2 left-0 h-px w-0 bg-[#e87822] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}

            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 bg-[#202739] px-5 py-3 text-[12px] font-semibold text-white transition-all duration-300 hover:bg-[#e87822]"
            >
              <span>Fale conosco</span>

              <ArrowUpRight
                size={15}
                strokeWidth={1.8}
                className="text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </nav>

          {/* Botão mobile */}
          <button
            type="button"
            onClick={() => setIsOpen((value) => !value)}
            className="flex h-11 w-11 items-center justify-center border border-[#202739]/15 text-[#202739] transition-colors hover:border-[#e87822] hover:text-[#e87822] lg:hidden"
            aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        id="mobile-navigation"
        inert={!isOpen}
        aria-hidden={!isOpen}
        className={`overflow-hidden border-b border-[#202739]/10 bg-white transition-all duration-300 lg:hidden ${
          isOpen ? "max-h-[calc(100dvh-78px)] overflow-y-auto" : "max-h-0"
        }`}
      >
        <nav
          className="mx-auto max-w-[1280px] px-6 py-5"
          aria-label="Menu mobile"
        >
          <div className="flex flex-col">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="border-b border-[#e4ddd7] py-4 text-[14px] font-medium text-[#202739] transition-colors hover:text-[#e87822]"
              >
                {item.label}
              </a>
            ))}

            <a
              href="/equipe"
              onClick={closeMenu}
              className="border-b border-[#e4ddd7] py-4 text-[14px] font-medium text-[#202739] transition-colors hover:text-[#e87822]"
            >
              Equipe
            </a>

            <a
              href="/duvidas-frequentes"
              onClick={closeMenu}
              className="border-b border-[#e4ddd7] py-4 text-[14px] font-medium text-[#202739] transition-colors hover:text-[#e87822]"
            >
              Dúvidas frequentes
            </a>

            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="mt-5 flex items-center justify-center gap-2 bg-[#202739] px-5 py-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#e87822]"
            >
              <span>Fale conosco pelo WhatsApp</span>
              <ArrowUpRight size={16} />
            </a>

            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="mt-3 text-center text-[12px] font-medium text-[#62666b]"
            >
              {contact.whatsappLabel}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}