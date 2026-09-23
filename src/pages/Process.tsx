const steps = [
  {
    number: "01",
    title: "Primeiro contato",
    text: "Você apresenta brevemente sua situação e entra em contato com a equipe.",
  },
  {
    number: "02",
    title: "Entendimento do caso",
    text: "As informações relevantes são reunidas para compreender a demanda apresentada.",
  },
  {
    number: "03",
    title: "Orientação jurídica",
    text: "São explicados os caminhos e procedimentos pertinentes à situação.",
  },
  {
    number: "04",
    title: "Próximas etapas",
    text: "O escritório orienta sobre os próximos passos de acordo com o caso.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <section className="bg-[#202739] px-6 pb-20 pt-36 text-white lg:px-8 lg:pb-28 lg:pt-44">
        <div className="mx-auto max-w-[1280px]">
          <span className="mb-6 block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#f3a05d]">
            Como funciona
          </span>

          <h1 className="max-w-[850px] font-serif text-[clamp(3rem,6vw,6rem)] font-normal leading-[0.95] tracking-[-0.05em]">
            Um processo claro desde o{" "}
            <span className="text-[#f3a05d]">
              primeiro contato.
            </span>
          </h1>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <div className="grid border-l border-t border-[#e4ddd7] md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <article
                key={step.number}
                className="min-h-[340px] border-b border-r border-[#e4ddd7] p-8"
              >
                <span className="font-serif text-[48px] text-[#e87822]">
                  {step.number}
                </span>

                <h2 className="mt-12 font-serif text-[27px] text-[#202739]">
                  {step.title}
                </h2>

                <p className="mt-4 text-[14px] leading-7 text-[#62666b]">
                  {step.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}