import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { publicRecord, reviewPage } from "../../data/reviewExcerpts";
import { type GoogleReviewResult, type GoogleReview } from "../../data/google";

const numberFormat = new Intl.NumberFormat("pt-BR");
const decimalFormat = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

function Stars({ rating }: { rating: number }) {
  return <span className="iv-review-stars" role="img" aria-label={`${decimalFormat.format(rating)} de 5 estrelas`}>
    {Array.from({ length: 5 }, (_, i) => <Star key={i} size={19} aria-hidden="true" fill={i < Math.round(rating) ? "currentColor" : "none"} />)}
  </span>;
}

function ReviewCard({ review, excerpt }: { review: GoogleReview; excerpt: boolean }) {
  const [avatarFailed, setAvatarFailed] = useState(false);
  return <article className="iv-review-card">
    <div className="iv-review-author">
      {review.avatarUrl && !avatarFailed
        ? <img src={review.avatarUrl} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setAvatarFailed(true)} width="46" height="46" />
        : <span className="iv-review-avatar" aria-hidden="true">{review.author.split(/\s+/).slice(0,2).map(part => part[0]).join("").toUpperCase()}</span>}
      <div>
        {review.authorUrl
          ? <a href={review.authorUrl} target="_blank" rel="noopener noreferrer" className="iv-review-name">{review.author}</a>
          : <span className="iv-review-name">{review.author}</span>}
        {review.time && <p className="iv-review-time">{review.time}</p>}
      </div>
    </div>
    <Stars rating={review.stars} />
    {review.text && <blockquote className="iv-review-text">{excerpt ? `“${review.text}”` : review.text}</blockquote>}
    {review.translated && <p className="iv-review-time">Traduzido pelo Google.</p>}
    <div className="iv-review-links">
      <a href={review.sourceUrl} target="_blank" rel="noopener noreferrer" aria-label={`Ver avaliação original de ${review.author}`} className="iv-text-link">Ver avaliação original <ArrowUpRight size={15} aria-hidden="true" /></a>
      {review.reportUrl && <a href={review.reportUrl} target="_blank" rel="noopener noreferrer" className="iv-review-report">Denunciar conteúdo</a>}
    </div>
  </article>;
}

export default function GoogleReviews() {
  const ref = useRef<HTMLElement>(null);
  const [result, setResult] = useState<GoogleReviewResult | null>(null);
  const [requested, setRequested] = useState(false);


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

  const live = result?.status === "ok" && result.reviews.some(r => typeof r?.text === "string" && r.text.trim()) ? result : null;
  const display = live ?? publicRecord;
  return <section ref={ref} className="iv-reviews" id="avaliacoes" aria-labelledby="google-reviews-title">
    <div className="iv-reviews-header">
      <div>
        <h2 id="google-reviews-title">Avaliações no Google</h2>
        <p className="iv-review-subtitle">Unidade de Serra Talhada (PE)</p>
      </div>
      <div className="iv-review-summary">
        <strong>{decimalFormat.format(display.rating)}</strong>
        <div><Stars rating={display.rating} /><span>{numberFormat.format(display.total)} avaliações</span></div>
      </div>
    </div>
    <div className="iv-review-grid">
      {display.reviews.map(review => <ReviewCard key={review.id} review={review} excerpt={!live} />)}
    </div>
    <div className="iv-review-end">
      <p className="iv-review-order"><span className="iv-review-source" translate="no">Google Maps</span> · {live
        ? "Avaliações por ordem de relevância"
        : `Trechos e nota consultados em ${publicRecord.date}`}</p>
      <a className="iv-button iv-button-secondary" href={reviewPage} target="_blank" rel="noopener noreferrer">Ver todas no Google <ArrowUpRight size={18} aria-hidden="true" /></a>
    </div>
    {live && <div className="iv-reviews-footnote">Avaliações não verificadas individualmente pelo Google. <a href="https://support.google.com/contributionpolicy/answer/7400114?hl=pt-BR" target="_blank" rel="noopener noreferrer">Política de conteúdo</a>.
      {live.attributions.map((item, i) => <span key={i}> · {item.url ? <a href={item.url} target="_blank" rel="noopener noreferrer">{item.name}</a> : item.name}</span>)}
    </div>}
  </section>;
}
