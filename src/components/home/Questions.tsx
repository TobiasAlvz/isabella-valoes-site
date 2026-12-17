import { questions } from "../../data/questions";
import { Plus } from "lucide-react";

export function QuestionsList({ limit }: { limit?: number }) {
  return <div className="iv-questions">
    {questions.slice(0, limit ?? questions.length).map(item => <details key={item.question}>
      <summary>{item.question}<Plus size={20} aria-hidden="true" /></summary>
      <p>{item.answer}</p>
    </details>)}
  </div>;
}

export default function Questions() {
  return <section className="iv-section iv-soft" id="duvidas">
    <div className="iv-container iv-faq-grid">
      <div><p className="iv-overline">Informação clara</p><h2 className="iv-section-title">Dúvidas frequentes</h2><p className="iv-lead">Respostas diretas para quem quer entender seus direitos.</p></div><div>
      <QuestionsList limit={3} />
      <a href="/duvidas-frequentes" className="iv-text-link">Ver mais dúvidas</a></div>
    </div>
  </section>;
}
