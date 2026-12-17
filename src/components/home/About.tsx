import { ArrowUpRight, Check } from "lucide-react";

const highlights = [
  "Atuação especializada em Direito Previdenciário",
  "Atendimento presencial e remoto",
  "Orientação clara sobre cada etapa",
];

export default function About() {
  return (
    <section
      id="escritorio"
      className="relative overflow-hidden bg-[#202739] py-24 text-white lg:py-32"
    >
      <div className="pointer-events-none absolute right-[-180px] top-[-180px] h-[500px] w-[500px] rounded-full border border-[#e87822]/15" />

      <div className="pointer-events-none absolute bottom-[-220px] left-[-160px] h-[450px] w-[450px] rounded-full border border-white/5" />

      <div className="relative mx-auto grid max-w-[1280px] gap-14 px-6 lg:grid-cols-[0.72fr_1.28fr] lg:px-8">
        <div>
          <span className="mb-5 block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#f3a05d]">
            O escritório
          </span>

          <h2 className="max-w-[470px] font-serif text-[clamp(2.8rem,4vw,4.5rem)] font-normal leading-[0.98] tracking-[-0.045em]">
            Experiência jurídica com{" "}
            <span className="text-[#f3a05d]">
              atendimento próximo.
            </span>
          </h2>

          <div className="mt-10 h-px w-16 bg-[#e87822]" />
        </div>

        <div className="max-w-[720px]">
          <p className="text-[17px] leading-8 text-white/75 lg:text-[19px]">
            A Isabella Valões Advocacia atua com foco em Direito
            Previdenciário, oferecendo orientação jurídica para pessoas que
            precisam compreender seus direitos e os caminhos possíveis para
            sua situação.
          </p>

          <p className="mt-6 text-[15px] leading-7 text-white/50">
            Cada demanda possui características próprias. Por isso, o
            atendimento parte da compreensão da situação apresentada, da
            análise das informações relevantes e da definição dos próximos
            passos de acordo com o caso.
          </p>

          <div className="mt-9 grid gap-4 border-t border-white/10 pt-7">
            {highlights.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 text-[13px] font-medium text-white/85"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e87822] text-white">
                  <Check size={13} strokeWidth={2.4} />
                </span>

                {item}
              </div>
            ))}
          </div>

          <a
            href="/escritorio"
            className="group mt-9 inline-flex items-center gap-3 bg-[#e87822] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors duration-300 hover:bg-[#f3a05d]"
          >
            Conheça o escritório

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}