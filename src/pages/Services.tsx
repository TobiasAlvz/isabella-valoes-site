import {
  ArrowUpRight,
  BriefcaseBusiness,
  FileText,
  HeartPulse,
  Landmark,
  ShieldCheck,
  Users,
} from "lucide-react";

const services = [
  {
    title: "Aposentadorias",
    description:
      "Orientação sobre possibilidades de aposentadoria, requisitos e documentação.",
    icon: Landmark,
  },
  {
    title: "BPC / LOAS",
    description:
      "Informações e orientação sobre o benefício assistencial e seus critérios.",
    icon: ShieldCheck,
  },
  {
    title: "Benefícios por incapacidade",
    description:
      "Orientação relacionada a situações de incapacidade para o trabalho.",
    icon: HeartPulse,
  },
  {
    title: "Pensão por morte",
    description:
      "Orientação para dependentes em situações relacionadas ao benefício.",
    icon: Users,
  },
  {
    title: "Auxílio-acidente",
    description:
      "Análise e orientação sobre situações relacionadas ao benefício.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Planejamento previdenciário",
    description:
      "Organização de informações para compreender possibilidades previdenciárias.",
    icon: FileText,
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-[#202739] px-6 pb-20 pt-36 text-white lg:px-8 lg:pb-28 lg:pt-44">
        <div className="mx-auto max-w-[1280px]">
          <span className="mb-6 block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#f3a05d]">
            Áreas de atuação
          </span>

          <h1 className="max-w-[900px] font-serif text-[clamp(3rem,6vw,6rem)] font-normal leading-[0.95] tracking-[-0.05em]">
            Soluções jurídicas para diferentes{" "}
            <span className="text-[#f3a05d]">
              situações previdenciárias.
            </span>
          </h1>
        </div>
      </section>

      <section className="bg-[#f9f0e9] py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group relative overflow-hidden bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(32,39,57,0.1)]"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-serif text-[18px] text-[#e87822]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="flex h-11 w-11 items-center justify-center border border-[#e4ddd7] text-[#202739] transition-colors group-hover:border-[#e87822] group-hover:bg-[#e87822] group-hover:text-white">
                      <Icon size={19} strokeWidth={1.5} />
                    </div>
                  </div>

                  <h2 className="mt-14 font-serif text-[29px] text-[#202739]">
                    {service.title}
                  </h2>

                  <p className="mt-4 text-[14px] leading-7 text-[#62666b]">
                    {service.description}
                  </p>

                  <a
                    href="/contato"
                    className="group/link mt-7 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#202739]"
                  >
                    Falar com o escritório

                    <ArrowUpRight
                      size={14}
                      className="text-[#e87822] transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                    />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}