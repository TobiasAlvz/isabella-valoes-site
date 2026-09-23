const steps = [
  {
    number: "01",
    title: "Primeiro contato",
    description:
      "Você apresenta brevemente sua situação e entra em contato com a equipe.",
  },
  {
    number: "02",
    title: "Entendimento do caso",
    description:
      "As informações relevantes são reunidas para compreender a demanda apresentada.",
  },
  {
    number: "03",
    title: "Orientação jurídica",
    description:
      "São explicados os caminhos e procedimentos pertinentes à situação analisada.",
  },
  {
    number: "04",
    title: "Próximas etapas",
    description:
      "Com as informações necessárias, o escritório orienta sobre os próximos passos.",
  },
];

export default function Process() {
  return (
    <section
      id="processo"
      className="bg-[#202739] py-24 text-white lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <div>
            <span className="mb-5 block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#f3a05d]">
              Como funciona
            </span>

            <h2 className="max-w-[700px] font-serif text-[clamp(2.7rem,4vw,4.4rem)] font-normal leading-[0.98] tracking-[-0.045em]">
              Um processo claro desde o{" "}
              <span className="text-[#f3a05d]">primeiro contato.</span>
            </h2>
          </div>

          <p className="max-w-[430px] text-[14px] leading-7 text-white/55 lg:ml-auto">
            O atendimento começa pela compreensão da situação apresentada.
            Cada caso é analisado de acordo com suas próprias características.
          </p>
        </div>

        <div className="grid border-l border-t border-white/15 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <article
              key={step.number}
              className="min-h-[300px] border-b border-r border-white/15 p-7 lg:p-8"
            >
              <span className="font-serif text-[43px] font-normal text-[#e87822]">
                {step.number}
              </span>

              <h3 className="mt-10 font-serif text-[24px] font-normal text-white">
                {step.title}
              </h3>

              <p className="mt-3 text-[13px] leading-6 text-white/50">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}