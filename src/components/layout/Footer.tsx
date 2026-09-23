import { ArrowUpRight } from "lucide-react";
import logo from "../../assets/images/logo.jpg";

const navigation = [
  { label: "Escritório", href: "/escritorio" },
  { label: "Atuação", href: "/atuacao" },
  { label: "Como funciona", href: "/como-funciona" },
  { label: "Conteúdos", href: "/conteudos" },
];

const whatsapp = "https://wa.me/5587991388383";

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

            <p className="mt-6 max-w-[420px] text-[13px] leading-6 text-white/45">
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
              WhatsApp · (87) 9 9138-8383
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
                  className="text-[13px] text-white/45 transition-colors duration-200 hover:text-white"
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

            <div className="mt-5 space-y-4 text-[13px] text-white/45">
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
                  (87) 9 9138-8383
                </a>
              </div>

              <div>
                <span className="block text-white/70">
                  Serra Talhada
                </span>

                <span>
                  Rua do Caroá, nº 84
                  <br />
                  Loteamento Rocha
                  <br />
                  Serra Talhada — PE
                </span>
              </div>

              <div>
                <span className="block text-white/70">
                  Arcoverde
                </span>

                <span>
                  Rua Padre José de Anchieta, nº 173
                  <br />
                  São Cristóvão
                  <br />
                  Arcoverde — PE
                </span>
              </div>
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
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-[10px] text-white/30 md:flex-row">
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