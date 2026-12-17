import { ArrowUpRight } from "lucide-react";

const articles = [
  {
    category: "Aposentadoria",
    title:
      "Quais documentos podem ser importantes para uma análise previdenciária?",
  },
  {
    category: "BPC / LOAS",
    title:
      "Quem pode ter direito ao BPC e quais critérios devem ser analisados?",
  },
  {
    category: "INSS",
    title: "O que fazer quando um benefício é negado pelo INSS?",
  },
];

export default function BlogPage() {
  return (
    <>
      <section className="bg-[#202739] px-6 pb-20 pt-36 text-white lg:px-8 lg:pb-28 lg:pt-44">
        <div className="mx-auto max-w-[1280px]">
          <span className="mb-6 block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#f3a05d]">
            Conteúdos
          </span>

          <h1 className="max-w-[850px] font-serif text-[clamp(3rem,6vw,6rem)] font-normal leading-[0.95] tracking-[-0.05em]">
            Informação jurídica para{" "}
            <span className="text-[#f3a05d]">
              entender seus direitos.
            </span>
          </h1>
        </div>
      </section>

      <section className="bg-[#f9f0e9] py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <div className="grid gap-5 lg:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.title}
                className="group bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(32,39,57,0.08)]"
              >
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#e87822]">
                  {article.category}
                </span>

                <h2 className="mt-12 font-serif text-[27px] leading-[1.1] text-[#202739]">
                  {article.title}
                </h2>

                <p className="mt-5 text-[14px] leading-7 text-[#62666b]">
                  Tema de orientação previdenciária. Consulte as informações gerais disponíveis nas dúvidas frequentes.
                </p>

                <a
                  href="/duvidas-frequentes"
                  className="mt-8 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#202739]"
                >
                  Consultar dúvidas frequentes

                  <ArrowUpRight
                    size={14}
                    className="text-[#e87822] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}