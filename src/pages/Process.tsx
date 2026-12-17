import { MessageCircle, FileSearch, Compass } from "lucide-react";
import ContactLink from "../components/ui/ContactLink";

const steps = [
  { title: "Conte sua história", text: "Pelo WhatsApp, de qualquer estado do Brasil, ou em uma de nossas unidades, explique o que aconteceu: seu trabalho, seu benefício ou a decisão do INSS.", icon: MessageCircle },
  { title: "Separe os documentos", text: "O escritório orienta quais documentos são úteis para entender sua situação, como carteira de trabalho, extratos do INSS ou relatórios médicos.", icon: FileSearch },
  { title: "Entenda seu próximo passo", text: "Depois da análise, você recebe orientação sobre os caminhos jurídicos possíveis e as etapas do atendimento.", icon: Compass },
];

export function AppointmentSteps() {
  return <ol className="iv-appointment-steps">{steps.map(({ title, text, icon: Icon }) => <li key={title}><span className="iv-appointment-icon"><Icon size={26} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></li>)}</ol>;
}

export default function ProcessPage() {
  return <section className="iv-page iv-soft">
    <div className="iv-container">
      <h1 className="iv-page-title">Seu atendimento, passo a passo.</h1>
      <p className="iv-lead">Atendemos online em todo o Brasil. Você pode começar sem sair de casa, pelo WhatsApp.</p>
      <AppointmentSteps />
      <div className="iv-actions"><ContactLink /><a href="/contato" className="iv-button iv-button-secondary">Ver unidades</a></div>
    </div>
  </section>;
}
