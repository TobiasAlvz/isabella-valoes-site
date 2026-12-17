import ContactLink from "../components/ui/ContactLink";

export default function AboutPage() {
  return <section className="iv-page">
    <div className="iv-container iv-about-grid">
      <div>
        <h1 className="iv-page-title">Direito perto de você.</h1>
        <p className="iv-lead">Somos a Isabella Valões Advocacia, um escritório de Direito Previdenciário com raízes no Sertão de Pernambuco e atendimento online em todo o Brasil. Nosso trabalho envolve aposentadorias, benefícios assistenciais, incapacidade, pensões e outros direitos relacionados ao INSS.</p>
        <p>Trabalhamos com o histórico de cada pessoa, seus documentos e as regras de cada benefício. Você pode iniciar seu atendimento pelo WhatsApp de qualquer lugar do país. Para quem prefere conversar pessoalmente, temos unidades em Serra Talhada e Arcoverde (PE).</p>
        <div className="iv-actions"><ContactLink /><a href="/equipe" className="iv-button iv-button-secondary">Nossa equipe</a></div>
      </div>
      <img src="/marca/assinatura-quadrada.webp" alt="Isabella Valões Advocacia" width="2048" height="2048" className="iv-about-image" />
    </div>
  </section>;
}
