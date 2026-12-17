import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
const titles: Record<string, string> = {
  "/": "Direito Previdenciário",
  "/escritorio": "O escritório",
  "/equipe": "Equipe",
  "/atuacao": "Áreas de atuação",
  "/como-funciona": "Como funciona o atendimento",
  "/conteudos": "Conteúdos previdenciários",
  "/duvidas-frequentes": "Dúvidas frequentes",
  "/contato": "Contato e unidades",
  "/politica-de-privacidade": "Privacidade",
};
export default function PageMetadata() {
  const { pathname } = useLocation();
  const title = titles[pathname] ?? "Página não encontrada";
  const description = pathname === "/contato"
    ? "Canais de atendimento da Isabella Valões Advocacia em Serra Talhada e Arcoverde."
    : `${title} — Isabella Valões Advocacia, orientação em Direito Previdenciário.`;
  return <Helmet>
    <title>{`Isabella Valões Advocacia | ${title}`}</title>
    <meta name="description" content={description} />
    <meta property="og:title" content={`Isabella Valões Advocacia | ${title}`} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content="website" />
    <meta name="robots" content="noindex, nofollow" />
  </Helmet>;
}
