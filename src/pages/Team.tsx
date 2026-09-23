import { ArrowUpRight } from "lucide-react";

export default function TeamPage() {
  return (
    <>
      <section className="bg-[#202739] px-6 pb-20 pt-36 text-white lg:px-8 lg:pb-28 lg:pt-44">
        <div className="mx-auto max-w-[1280px]">
          <span className="mb-6 block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#f3a05d]">
            Nossa equipe
          </span>

          <h1 className="max-w-[850px] font-serif text-[clamp(3rem,6vw,6rem)] font-normal leading-[0.95] tracking-[-0.05em]">
            Profissionais que estão por trás do{" "}
            <span className="text-[#f3a05d]">
              atendimento.
            </span>
          </h1>

          <p className="mt-8 max-w-[650px] text-[16px] leading-8 text-white/55 lg:text-[18px]">
            Conheça os profissionais do escritório, suas formações e áreas de
            atuação.
          </p>
        </div>
      </section>

      <section className="bg-[#f9f0e9] py-24 lg:py-32">
        <div className="mx-auto max-w-[1000px] px-6 lg:px-8">
          <article className="grid overflow-hidden bg-white shadow-[0_25px_70px_rgba(32,39,57,0.08)] md:grid-cols-[0.7fr_1.3fr]">
            <div className="flex min-h-[430px] items-end bg-[#202739] p-8">
              <div>
                <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#f3a05d]">
                  Perfil profissional
                </span>

                <div className="mt-4 h-px w-10 bg-[#e87822]" />
              </div>
            </div>

            <div className="p-8 lg:p-12">
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#e87822]">
                Advogada
              </span>

              <h2 className="mt-4 font-serif text-[42px] text-[#202739]">
                Isabella Valões
              </h2>

              <p className="mt-2 text-[12px] font-medium uppercase tracking-[0.14em] text-[#62666b]">
                OAB — informação a confirmar
              </p>

              <div className="my-8 h-px bg-[#e4ddd7]" />

              <p className="text-[15px] leading-7 text-[#62666b]">
                A biografia profissional, formação acadêmica, especializações
                e demais informações serão inseridas após confirmação com o
                escritório.
              </p>

              <a
                href="/contato"
                className="group mt-8 inline-flex items-center gap-3 bg-[#202739] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#e87822]"
              >
                Falar com o escritório

                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}