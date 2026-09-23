import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

const contacts = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "Número a confirmar",
  },
  {
    icon: Phone,
    title: "Telefone",
    value: "Número a confirmar",
  },
  {
    icon: Mail,
    title: "E-mail",
    value: "E-mail a confirmar",
  },
  {
    icon: MapPin,
    title: "Endereço",
    value: "Endereço a confirmar",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-[#202739] px-6 pb-20 pt-36 text-white lg:px-8 lg:pb-28 lg:pt-44">
        <div className="mx-auto max-w-[1280px]">
          <span className="mb-6 block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#f3a05d]">
            Contato
          </span>

          <h1 className="max-w-[850px] font-serif text-[clamp(3rem,6vw,6rem)] font-normal leading-[0.95] tracking-[-0.05em]">
            Fale com a{" "}
            <span className="text-[#f3a05d]">
              Isabella Valões Advocacia.
            </span>
          </h1>

          <p className="mt-8 max-w-[620px] text-[16px] leading-8 text-white/55 lg:text-[18px]">
            Entre em contato pelos canais oficiais do escritório para obter
            informações sobre atendimento.
          </p>
        </div>
      </section>

      <section className="bg-[#f9f0e9] py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1280px] gap-5 px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {contacts.map((contact) => {
            const Icon = contact.icon;

            return (
              <article
                key={contact.title}
                className="bg-white p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center border border-[#e4ddd7] text-[#e87822]">
                  <Icon size={19} strokeWidth={1.5} />
                </div>

                <h2 className="mt-8 font-serif text-[23px] text-[#202739]">
                  {contact.title}
                </h2>

                <p className="mt-3 text-[13px] leading-6 text-[#62666b]">
                  {contact.value}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[900px] px-6 lg:px-8">
          <div className="border border-[#e4ddd7] p-7 lg:p-12">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#e87822]">
              Atendimento
            </span>

            <h2 className="mt-5 font-serif text-[38px] text-[#202739]">
              Entre em contato com a equipe.
            </h2>

            <p className="mt-5 max-w-[650px] text-[14px] leading-7 text-[#62666b]">
              Os dados definitivos de contato e o formulário serão configurados
              após a confirmação das informações oficiais do escritório.
            </p>

            <a
              href="#"
              className="group mt-8 inline-flex items-center gap-3 bg-[#e87822] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#202739]"
            >
              Entrar em contato

              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}