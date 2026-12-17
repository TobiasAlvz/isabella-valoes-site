import { QuestionsList } from "../components/home/Questions";
import ContactLink from "../components/ui/ContactLink";

export default function FAQPage() {
  return <section className="iv-page iv-soft">
    <div className="iv-container iv-narrow">
      <h1 className="iv-page-title">Dúvidas frequentes</h1>
      <QuestionsList />
      <div className="iv-actions"><ContactLink /></div>
    </div>
  </section>;
}
