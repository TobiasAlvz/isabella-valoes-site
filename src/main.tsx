import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";



import "./index.css";
import App from "./App";

// The downloadable presentation uses hash routing so every page works from a local HTML file.
const portable = import.meta.env.VITE_PORTABLE_PREVIEW === "true";
const Router = portable ? HashRouter : BrowserRouter;
if (portable) {
  document.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
    if (!anchor || anchor.hasAttribute("download") || anchor.target === "_blank") return;
    const href = anchor.getAttribute("href") ?? "";
    if (href.startsWith("/") && !href.startsWith("//") && !href.startsWith("/marca/")) {
      event.preventDefault();
      window.location.hash = href;
      window.scrollTo(0, 0);
    } else if (href.startsWith("#") && !href.startsWith("#/")) {
      const target = document.getElementById(href.slice(1));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "auto" });
        if (href === "#conteudo-principal") target.focus();
      }
    }
  });
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HelmetProvider>
      <Router>
        <App />
      </Router>
    </HelmetProvider>
  </StrictMode>,
);