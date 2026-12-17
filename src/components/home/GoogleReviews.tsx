import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MapPin, Star } from "lucide-react";
import { contact } from "../../data/contact";
import { GOOGLE_MAP_EMBED, type GoogleReviewResult, type GoogleReview } from "../../data/google";

const numberFormat = new Intl.NumberFormat("pt-BR");
const decimalFormat = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

function Stars({ rating }: { rating: number }) {
  return <span className="iv-review-stars" role="img" aria-label={`${decimalFormat.format(rating)} de 5 estrelas`}>
    {Array.from({ length: 5 }, (_, i) => <Star key={i} size={19} aria-hidden="true" fill={i < Math.round(rating) ? "currentColor" : "none"} />)}
  </span>;
}

function ReviewCard({ review }: { review: GoogleReview }) {
  const [avatarFailed, setAvatarFailed] = useState(false);
  return <article className="iv-review-card">
    <div className="iv-review-author">
      {review.avatarUrl && !avatarFailed
        ? <img src={review.avatarUrl} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setAvatarFailed(true)} width="46" height="46" />
        : <span className="iv-review-avatar" aria-hidden="true">{review.author.charAt(0).toUpperCase()}</span>}
      <div>
        {review.authorUrl
          ? <a href={review.authorUrl} target="_blank" rel="noopener noreferrer" className="iv-review-name">{review.author}</a>
          : <span className="iv-review-name">{review.author}</span>}
        {review.time && <p className="iv-review-time">{review.time}</p>}
      </div>
    </div>
    <Stars rating={review.stars} />
    {review.text && <p className="iv-review-text">{review.text}</p>}
    {review.translated && <p className="iv-review-time">Traduzido pelo Google.</p>}
    <div className="iv-review-links">
      <a href={review.sourceUrl} target="_blank" rel="noopener noreferrer" className="iv-text-link">Ver avaliação original <ArrowUpRight size={15} aria-hidden="true" /></a>
      {review.reportUrl && <a href={review.reportUrl} target="_blank" rel="noopener noreferrer" className="iv-review-report">Denunciar conteúdo</a>}
    </div>
  </article>;
}

export default function GoogleReviews() {
  const ref = useRef<HTMLElement>(null);
  const [result, setResult] = useState<GoogleReviewResult | null>(null);
  const [requested, setRequested] = useState(false);
  const [mapVisible, setMapVisible] = useState(true);

  // Lazy load when the section is near the viewport. Avoid unnecessary API calls.
  useEffect(() => {
    const target = ref.current;
    if (!target) return;
    if (typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => setRequested(true), 0);
      return () => window.clearTimeout(timer);
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        setRequested(true);
      }
    }, { rootMargin: "180px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!requested) return;
    if (import.meta.env.VITE_PORTABLE_PREVIEW === "true") {
      const timer = window.setTimeout(() => setResult({ status: "disabled" }), 0);
      return () => window.clearTimeout(timer);
    }
    let active = true;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 10_000);
    fetch("/api/reviews", { headers: { "X-IV-Reviews": "1" }, cache: "no-store", signal: controller.signal })
      .then(async response => {
        if (!response.ok || !response.headers.get("content-type")?.includes("application/json")) throw new Error("Unavailable");
        const data: GoogleReviewResult = await response.json();
        if (!active) return;
        if (data.status === "ok" && Array.isArray(data.reviews) && Array.isArray(data.attributions)) {
          setResult(data);
        } else {
          setResult({ status: data.status === "disabled" ? "disabled" : "unavailable" });
        }
      })
      .catch(() => { if (active) setResult({ status: "unavailable" }); })
      .finally(() => window.clearTimeout(timer));
    return () => { active = false; window.clearTimeout(timer); controller.abort(); };
  }, [requested]);

  return <section className="iv-reviews" ref={ref} aria-labelledby="google-reviews-title">
    <div className="iv-reviews-header">
      <div>
        <p className="iv-review-source" translate="no">Google Maps</p>
        <h3 id="google-reviews-title">Avaliações no Google</h3>
        <p className="iv-review-subtitle">Perfil de Serra Talhada</p>
      </div>
      <a className="iv-button iv-button-secondary" href={contact.googleProfile} target="_blank" rel="noopener noreferrer">Ver avaliações no Google <ArrowUpRight size={19} aria-hidden="true" /></a>
    </div>
    {result?.status === "ok" ? <>
      <div className="iv-review-summary"><strong>{decimalFormat.format(result.rating)}</strong><Stars rating={result.rating} /><span>{numberFormat.format(result.total)} avaliações</span></div>
      {result.reviews.length > 0 ? <>
        <p className="iv-review-order">Avaliações fornecidas pelo Google, ordenadas por relevância.</p>
        <div className="iv-review-grid">{result.reviews.map(review => <ReviewCard key={review.id} review={review} />)}</div>
      </> : <p className="iv-review-subtitle">Consulte os comentários no perfil oficial.</p>}
      <div className="iv-reviews-footnote"> <span className="iv-review-source" translate="no">Google Maps</span> · Avaliações não verificadas individualmente pelo Google. <a href="https://support.google.com/contributionpolicy/answer/7400114?hl=pt-BR" target="_blank" rel="noopener noreferrer">Política de conteúdo</a>.
        {result.attributions.map((item, i) => <span key={i}> · {item.url ? <a href={item.url} target="_blank" rel="noopener noreferrer">{item.name}</a> : item.name}</span>)}
      </div>
    </> : <div className="iv-review-fallback">
      {requested && !result && <p role="status" className="iv-review-subtitle">Consultando avaliações no Google…</p>}
      <div className="iv-review-map-header">
        <div><strong>Perfil oficial do escritório</strong><p className="iv-review-subtitle">Mapa e informações diretamente do Google.</p></div>
        {result && <button type="button" className="iv-button iv-button-secondary" aria-expanded={mapVisible} aria-controls="google-map-panel" onClick={() => setMapVisible(!mapVisible)}>
          <MapPin size={18} aria-hidden="true" />{mapVisible && result ? "Ocultar mapa" : "Mostrar perfil no mapa"}
        </button>}
      </div>
      <div id="google-map-panel" hidden={!mapVisible || !result}>
        {mapVisible && result && <iframe className="iv-google-embed" src={GOOGLE_MAP_EMBED} title="Google Maps — perfil Isabella Valões Advocacia em Serra Talhada" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />}
      </div>
      {result?.status === "unavailable" && <p className="iv-review-subtitle" role="status">Consulte todas as avaliações no perfil do Google Maps.</p>}
      {result?.status === "disabled" && <p className="iv-review-subtitle">Consulte todas as avaliações no perfil do Google Maps.</p>}
    </div>}
  </section>;
}
