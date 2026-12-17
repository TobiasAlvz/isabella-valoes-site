import { ArrowUpRight } from "lucide-react";
import { contact } from "../../data/contact";
import logo from "../../assets/images/logo.jpg";

const navigation = [
  { label: "Escritório", href: "/escritorio" },
  { label: "Atuação", href: "/atuacao" },
  { label: "Como funciona", href: "/como-funciona" },
  { label: "Conteúdos", href: "/conteudos" },
  { label: "Equipe", href: "/equipe" },
  { label: "Dúvidas frequentes", href: "/duvidas-frequentes" },
  { label: "Contato", href: "/contato" },
];

const whatsapp = contact.whatsappUrl;

export default function Footer() {
  return (
    <footer className="bg-[#0c1014] text-white">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr_0.8fr]">

          {/* Marca */}
          <div>
            <a
              href="/"
              className="inline-flex items-center gap-3"
              aria-label="Isabella Valões Advocacia"
            >
              <img
                src={logo}
                alt="Isabella Valões Advocacia"
                className="h-12 w-12 rounded-full object-cover"
              />

              <div>
                <span className="block font-serif text-[20px]">
                  Isabella Valões
                </span>

                <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.28em] text-[#e87822]">
                  Advocacia
                </span>
              </div>
            </a>

            <p className="mt-6 max-w-[420px] text-[13px] leading-6 text-white/75">
              Direito Previdenciário e orientação jurídica especializada,
              com atendimento claro e próximo.
            </p>

            {/* WhatsApp */}
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-white/70 transition-colors duration-200 hover:text-[#f3a05d]"
            >
              WhatsApp · {contact.whatsappLabel}
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Navegação */}
          <div>
            <h3 className="font-serif text-[19px]">
              Navegação
            </h3>

            <nav className="mt-5 flex flex-col gap-3">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[13px] text-white/75 transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-serif text-[19px]">
              Contato
            </h3>

            <div className="mt-5 space-y-4 text-[13px] text-white/75">
              <div>
                <span className="block text-white/70">
                  WhatsApp
                </span>

                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#f3a05d]"
                >
                  {contact.whatsappLabel}
                </a>
              </div>

              {contact.units.map((unit) => (
                <address key={unit.city} className="not-italic">
                  <span className="block text-white/90">{unit.city}</span>
                  {unit.address}<br />{unit.district}<br />{unit.city} — {unit.state}
                </address>
              ))}
            </div>

            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#f3a05d] transition-colors duration-200 hover:text-white"
            >
              <span>Fale conosco</span>

              <ArrowUpRight
                size={14}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>

        {/* Rodapé inferior */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-[10px] text-white/70 md:flex-row">
          <span>
            © 2026 Isabella Valões Advocacia. Todos os direitos reservados.
          </span>

          <a
            href="/politica-de-privacidade"
            className="transition-colors hover:text-white/60"
          >
            Política de Privacidade
          </a>
        </div>
      </div>
    </footer>
  );
}