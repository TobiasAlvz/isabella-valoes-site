import { ArrowUpRight, Check } from "lucide-react";
import logo from "../assets/images/logo.jpg";

const values = [
  {
    title: "Clareza",
    text: "Informações apresentadas de forma compreensível, sem complicar aquilo que pode ser explicado de maneira objetiva.",
  },
  {
    title: "Responsabilidade",
    text: "Cada situação possui características próprias e deve ser analisada de acordo com suas particularidades.",
  },
  {
    title: "Proximidade",
    text: "Um atendimento que busca manter o cliente informado sobre as etapas relacionadas à sua demanda.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#202739] px-6 pb-20 pt-36 text-white lg:px-8 lg:pb-28 lg:pt-44">
        <div className="mx-auto max-w-[1280px]">
          <span className="mb-6 block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#f3a05d]">
            O escritório
          </span>

          <h1 className="max-w-[850px] font-serif text-[clamp(3rem,6vw,6rem)] font-normal leading-[0.95] tracking-[-0.05em]">
            Direito Previdenciário com{" "}
            <span className="text-[#f3a05d]">
              informação e proximidade.
            </span>
          </h1>

          <p className="mt-8 max-w-[650px] text-[16px] leading-8 text-white/55 lg:text-[18px]">
            Conheça a Isabella Valões Advocacia, sua atuação e a forma como o
            escritório busca orientar pessoas em questões relacionadas ao
            Direito Previdenciário.
          </p>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1280px] gap-16 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <span className="mb-5 block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#e87822]">
              Nossa atuação
            </span>

            <h2 className="font-serif text-[clamp(2.7rem,4vw,4.4rem)] font-normal leading-[0.98] tracking-[-0.045em] text-[#202739]">
              Uma atuação voltada ao{" "}
              <span className="text-[#e87822]">
                Direito Previdenciário.
              </span>
            </h2>
          </div>

          <div>
            <p className="text-[17px] leading-8 text-[#62666b]">
              O escritório atua em demandas relacionadas aos benefícios
              previdenciários e assistenciais, buscando apresentar ao cliente
              as informações relevantes para compreender sua situação.
            </p>

            <p className="mt-6 text-[15px] leading-7 text-[#62666b]">
              A atuação pode envolver orientação, análise documental,
              procedimentos administrativos e atuação judicial, conforme a
              natureza e as características de cada caso.
            </p>

            <div className="mt-9 grid gap-4 border-t border-[#e4ddd7] pt-7">
              {[
                "Atendimento presencial e remoto",
                "Orientação individualizada",
                "Informação clara sobre cada etapa",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-[13px] font-medium text-[#202739]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f9f0e9] text-[#e87822]">
                    <Check size={14} />
                  </span>

                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f9f0e9] py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.title}
                className="border border-[#ded4cc] bg-white p-8"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e87822]">
                  0{values.indexOf(value) + 1}
                </span>

                <h2 className="mt-10 font-serif text-[30px] text-[#202739]">
                  {value.title}
                </h2>

                <p className="mt-4 text-[14px] leading-7 text-[#62666b]">
                  {value.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#202739] py-24 text-white lg:py-32">
        <div className="mx-auto grid max-w-[1280px] gap-14 px-6 lg:grid-cols-[0.7fr_1.3fr] lg:items-center lg:px-8">
          <div className="flex justify-center">
            <div className="rounded-full border border-[#e87822]/30 p-6">
              <img
                src={logo}
                alt="Isabella Valões Advocacia"
                className="h-48 w-48 rounded-full object-cover"
              />
            </div>
          </div>

          <div>
            <span className="mb-5 block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#f3a05d]">
              Conheça nossa equipe
            </span>

            <h2 className="font-serif text-[clamp(2.7rem,4vw,4.4rem)] font-normal leading-[0.98] tracking-[-0.045em]">
              As pessoas por trás do{" "}
              <span className="text-[#f3a05d]">
                atendimento.
              </span>
            </h2>

            <p className="mt-7 max-w-[650px] text-[15px] leading-7 text-white/55">
              A apresentação da equipe será construída com as informações
              profissionais oficiais fornecidas pelo escritório.
            </p>

            <a
              href="/equipe"
              className="group mt-8 inline-flex items-center gap-3 bg-[#e87822] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#f3a05d]"
            >
              Conhecer equipe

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