import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Content is never hidden by default, including on browsers without IntersectionObserver.
export default function ScrollReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("iv-reveal-visible");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    document.querySelectorAll(".iv-service-card, .iv-about-art, .iv-location-card, .iv-social-panel").forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
