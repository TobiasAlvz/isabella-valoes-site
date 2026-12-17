import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { publicRoutes } from "../../data/routes";
import { services } from "../../data/services";

const titles: Record<string, string> = {
  "/": "Direito Previdenciário",
  "/escritorio": "O escritório",
  "/equipe": "Equipe",
  "/atuacao": "Benefícios do INSS",
  "/como-funciona": "Como funciona o atendimento",
  "/conteudos": "Entenda seus direitos",
  "/duvidas-frequentes": "Dúvidas frequentes",
  "/contato": "Contato e unidades",
  "/politica-de-privacidade": "Privacidade",
};

// Atualiza as tags existentes, sem duplicar metadados no HTML.
export default function PageMetadata() {
  const { pathname } = useLocation();
  const service = services.find(item => pathname === `/atuacao/${item.slug}`);
  const title = `Isabella Valões Advocacia | ${service?.title ?? titles[pathname] ?? "Página não encontrada"}`;
  const description = service
    ? `${service.short} Atendimento online em todo o Brasil — Isabella Valões Advocacia.`
    : pathname === "/" || pathname === "/contato"
      ? "Isabella Valões Advocacia. Direito Previdenciário, atendimento online em todo o Brasil e presencial em Serra Talhada e Arcoverde (PE)."
      : `${titles[pathname] ?? "Página não encontrada"} — Isabella Valões Advocacia.${publicRoutes.some(path => path === pathname) && pathname !== "/politica-de-privacidade" ? " Atendimento online em todo o Brasil." : ""}`;

  useEffect(() => {
    document.title = title;
    const update = (selector: string, content: string) => document.querySelector(selector)?.setAttribute("content", content);
    update('meta[name="description"]', description);
    update('meta[property="og:title"]', title);
    update('meta[property="og:description"]', description);
    const indexable = import.meta.env.VITE_INDEXABLE === "true";
    const validRoute = publicRoutes.some(path => path === pathname);
    update('meta[name="robots"]', indexable && validRoute ? "index, follow" : "noindex, nofollow");
    if (indexable) {
      const origin = new URL(import.meta.env.VITE_SITE_URL || "https://isabella-valoes-site.vercel.app").origin;
      document.querySelector('link[rel="canonical"]')?.setAttribute("href", `${origin}${pathname}`);
    }
  }, [title, description, pathname]);

  return null;
}
