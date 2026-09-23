import { useState } from "react";
import { Plus } from "lucide-react";

const questions = [
  {
    question: "O que é Direito Previdenciário?",
    answer:
      "É a área jurídica relacionada às normas e relações envolvendo a Previdência Social e benefícios previdenciários e assistenciais.",
  },
  {
    question: "Quais benefícios podem ser analisados pelo escritório?",
    answer:
      "Entre as demandas estão aposentadorias, BPC/LOAS, benefícios por incapacidade, pensão por morte, auxílio-acidente e planejamento previdenciário, entre outras situações.",
  },
  {
    question: "O atendimento pode ser realizado de forma remota?",
    answer:
      "A modalidade de atendimento deve ser confirmada diretamente com o escritório de acordo com a situação apresentada.",
  },
  {
    question: "O escritório atende casos de negativa do INSS?",
    answer:
      "Situações de negativa podem ser analisadas para verificar quais medidas são juridicamente cabíveis no caso concreto.",
  },
  {
    question: "Quais documentos preciso apresentar?",
    answer:
      "A documentação varia conforme o benefício e a situação. A equipe poderá orientar quais informações são relevantes para a análise.",
  },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <section className="bg-[#202739] px-6 pb-20 pt-36 text-white lg:px-8 lg:pb-28 lg:pt-44">
        <div className="mx-auto max-w-[1280px]">
          <span className="mb-6 block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#f3a05d]">
            Dúvidas frequentes
          </span>

          <h1 className="max-w-[850px] font-serif text-[clamp(3rem,6vw,6rem)] font-normal leading-[0.95] tracking-[-0.05em]">
            Respostas para as{" "}
            <span className="text-[#f3a05d]">
              principais dúvidas.
            </span>
          </h1>
        </div>
      </section>

      <section className="bg-[#f9f0e9] py-24 lg:py-32">
        <div className="mx-auto max-w-[900px] px-6 lg:px-8">
          <div className="overflow-hidden border border-[#ddd1c8] bg-white">
            {questions.map((item, index) => {
              const isOpen = open === index;

              return (
                <article
                  key={item.question}
                  className="border-b border-[#e4ddd7] last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpen(isOpen ? null : index)
                    }
                    className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left lg:px-8"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-[20px] text-[#202739]">
                      {item.question}
                    </span>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center border border-[#e4ddd7] text-[#e87822] transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      <Plus size={16} />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr]"
                        : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-7 text-[14px] leading-7 text-[#62666b] lg:px-8">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}