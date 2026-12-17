import ContactLink from "../components/ui/ContactLink";

export default function AboutPage() {
  return <section className="iv-page">
    <div className="iv-container iv-about-grid">
      <div>
        <h1 className="iv-page-title">Conheça nosso escritório.</h1>
        <p className="iv-lead">A Isabella Valões Advocacia atua com Direito Previdenciário, orientando pessoas que buscam entender seus direitos junto ao INSS.</p>
        <p>Atendimento presencial em Serra Talhada e Arcoverde e também online.</p>
        <div className="iv-actions"><ContactLink /><a href="/equipe" className="iv-button iv-button-secondary">Nossa equipe</a></div>
      </div>
      <img src="/marca/assinatura-quadrada.webp" alt="Isabella Valões Advocacia" width="2048" height="2048" className="iv-about-image" />
    </div>
  </section>;
}
