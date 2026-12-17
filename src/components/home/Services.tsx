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
    number: "01",
    title: "Aposentadorias",
    description:
      "Análise das possibilidades de aposentadoria, requisitos e documentação aplicáveis a cada situação.",
    icon: Landmark,
  },
  {
    number: "02",
    title: "BPC / LOAS",
    description:
      "Orientação sobre o benefício assistencial e os critérios que devem ser considerados em cada caso.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Benefícios por incapacidade",
    description:
      "Orientação jurídica relacionada a situações de incapacidade para o trabalho e benefícios correspondentes.",
    icon: HeartPulse,
  },
  {
    number: "04",
    title: "Pensão por morte",
    description:
      "Orientação para dependentes em situações envolvendo o benefício previdenciário.",
    icon: Users,
  },
  {
    number: "05",
    title: "Auxílio-acidente",
    description:
      "Análise de situações relacionadas ao benefício decorrente de acidente e suas consequências.",
    icon: BriefcaseBusiness,
  },
  {
    number: "06",
    title: "Planejamento previdenciário",
    description:
      "Organização das informações previdenciárias para compreender possibilidades e cenários.",
    icon: FileText,
  },
];

export default function Services() {
  return (
    <section
      id="atuacao"
      className="bg-[#f9f0e9] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div>
            <span className="mb-5 block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#e87822]">
              Nossa atuação
            </span>

            <h2 className="max-w-[700px] font-serif text-[clamp(2.7rem,4vw,4.4rem)] font-normal leading-[0.98] tracking-[-0.045em] text-[#202739]">
              Orientação para diferentes{" "}
              <span className="text-[#e87822]">necessidades previdenciárias.</span>
            </h2>
          </div>

          <p className="max-w-[430px] text-[15px] leading-7 text-[#62666b]">
            Conheça algumas das principais situações em que o escritório
            oferece orientação jurídica especializada.
          </p>
        </div>

        <div className="grid border-l border-t border-[#dcd2ca] md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className="group relative min-h-[280px] border-b border-r border-[#dcd2ca] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(32,39,57,0.08)] lg:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="font-serif text-[16px] text-[#e87822]">
                    {service.number}
                  </span>

                  <div className="flex h-10 w-10 items-center justify-center border border-[#e4ddd7] text-[#202739] transition-colors duration-300 group-hover:border-[#e87822] group-hover:bg-[#e87822] group-hover:text-white">
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                </div>

                <h3 className="mt-12 font-serif text-[27px] font-normal leading-tight tracking-[-0.025em] text-[#202739]">
                  {service.title}
                </h3>

                <p className="mt-3 max-w-[340px] text-[13px] leading-6 text-[#62666b]">
                  {service.description}
                </p>

                <a
                  href="/atuacao"
                  className="group/link mt-6 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#202739]"
                >
                  Ver áreas de atuação

                  <ArrowUpRight
                    size={14}
                    className="text-[#e87822] transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}