import { ArrowUpRight } from "lucide-react";

const articles = [
  {
    category: "Aposentadoria",
    title:
      "Quais documentos podem ser importantes para uma análise previdenciária?",
    description:
      "Informações gerais sobre documentação e organização dos dados previdenciários.",
  },
  {
    category: "BPC / LOAS",
    title:
      "Quem pode ter direito ao BPC e quais critérios devem ser analisados?",
    description:
      "Entenda, de forma geral, os principais pontos relacionados ao benefício assistencial.",
  },
  {
    category: "INSS",
    title: "O que fazer quando um benefício é negado pelo INSS?",
    description:
      "Conheça alguns dos caminhos que podem ser analisados diante de uma negativa.",
  },
];

export default function Articles() {
  return (
    <section
      id="conteudos"
      className="bg-[#202739] py-24 text-white lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div>
            <span className="mb-5 block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#f3a05d]">
              Conteúdo jurídico
            </span>

            <h2 className="max-w-[680px] font-serif text-[clamp(2.8rem,4vw,4.5rem)] font-normal leading-[0.98] tracking-[-0.045em]">
              Informação para{" "}
              <span className="text-[#f3a05d]">
                entender seus direitos.
              </span>
            </h2>
          </div>

          <p className="max-w-[430px] text-[15px] leading-7 text-white/50">
            Conteúdos organizados por temas para facilitar o acesso a
            informações previdenciárias.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {articles.map((article, index) => (
            <article
              key={article.title}
              className={`group flex min-h-[350px] flex-col p-7 transition-all duration-300 lg:p-8 ${
                index === 0
                  ? "bg-[#e87822] text-[#202739]"
                  : "border border-white/10 bg-[#293044] text-white hover:border-[#e87822]/50"
              }`}
            >
              <span
                className={`text-[9px] font-semibold uppercase tracking-[0.2em] ${
                  index === 0 ? "text-[#202739]" : "text-[#f3a05d]"
                }`}
              >
                {article.category}
              </span>

              <h3 className="mt-12 font-serif text-[26px] font-normal leading-[1.12] tracking-[-0.025em]">
                {article.title}
              </h3>

              <p
                className={`mt-4 text-[13px] leading-6 ${
                  index === 0 ? "text-[#202739]" : "text-white/50"
                }`}
              >
                {article.description}
              </p>

              <a
                href="/conteudos"
                className="mt-auto inline-flex items-center gap-2 pt-8 text-[10px] font-semibold uppercase tracking-[0.14em]"
              >
                Ver temas

                <ArrowUpRight
                  size={14}
                  className="text-[#f3a05d] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}