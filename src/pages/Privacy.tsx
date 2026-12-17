import { contact } from "../data/contact";

export default function Privacy() {
  return <section className="iv-page">
    <div className="iv-container iv-narrow">
      <h1 className="iv-page-title">Privacidade</h1>
      <p>Este site institucional apresenta informações sobre o escritório Isabella Valões Advocacia, seus canais de contato e áreas de atuação.</p>
      <h2 className="iv-section-title">Navegação e contato</h2>
      <p>O site não possui cadastro, formulário de atendimento, área de cliente ou rastreador de publicidade incorporado. A hospedagem pode processar informações técnicas necessárias ao funcionamento e à segurança do serviço.</p>
      <p>Ao abrir WhatsApp, Instagram ou Google Maps, você passa a utilizar um serviço de terceiros, sujeito à sua própria política de privacidade. O contato com o escritório acontece fora deste site. Não envie senhas ou documentos pessoais no primeiro contato.</p>
      <h2 className="iv-section-title">Google Maps</h2>
      <p>O mapa do perfil pode ser carregado sob demanda quando a seção de avaliações estiver próxima da área visível da página. Você pode ocultá-lo pelo botão da seção. O serviço do Google pode receber dados técnicos, como endereço IP e informações do navegador. Quando a integração de avaliações está ativa, o site consulta a API do Google para apresentar dados públicos do perfil, incluindo nome, imagem e comentários de avaliadores. As avaliações não são armazenadas em um banco de dados do site. Saiba mais na <a className="iv-text-link" href="https://policies.google.com/privacy?hl=pt-BR" target="_blank" rel="noopener noreferrer">política de privacidade do Google</a> e nos <a className="iv-text-link" href="https://policies.google.com/terms?hl=pt-BR" target="_blank" rel="noopener noreferrer">termos do Google</a>.</p>
      <h2 className="iv-section-title">Seus dados</h2>
      <p>Para dúvidas sobre o tratamento de dados pessoais pelo escritório e solicitações relacionadas aos seus direitos, utilize o e-mail <a className="iv-text-link" href={`mailto:${contact.email}`}>{contact.email}</a> ou o <a className="iv-text-link" href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp {contact.whatsappLabel}</a>.</p>
      <h2 className="iv-section-title">Conteúdo informativo</h2>
      <p>As informações deste site são de caráter geral. Não substituem a análise individual feita por profissional habilitado.</p>
    </div>
  </section>;
}
