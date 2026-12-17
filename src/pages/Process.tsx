import ContactLink from "../components/ui/ContactLink";

const steps = [
  ["Entre em contato", "Conte brevemente a sua situação."],
  ["Análise do caso", "A equipe orienta sobre as informações e documentos necessários."],
  ["Orientação", "Conheça os próximos passos que podem ser avaliados."],
];

export default function ProcessPage() {
  return <section className="iv-page iv-soft">
    <div className="iv-container iv-narrow">
      <h1 className="iv-page-title">Como funciona</h1>
      <ol className="iv-steps">{steps.map(([title, text], i) => <li key={title}><span>{i + 1}</span><div><h2>{title}</h2><p>{text}</p></div></li>)}</ol>
      <ContactLink />
    </div>
  </section>;
}
