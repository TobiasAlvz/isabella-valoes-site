import { GOOGLE_PLACE_ID, type GoogleReviewResult, type GoogleReview } from "../src/data/google.ts";

type Settings = { GOOGLE_PLACES_API_KEY?: string; GOOGLE_REVIEWS_ENABLED?: string };
type RecordValue = Record<string, unknown>;

const rec = (value: unknown): RecordValue =>
  value && typeof value === "object" && !Array.isArray(value) ? value as RecordValue : {};
const string = (value: unknown) => typeof value === "string" ? value : "";
const httpsUrl = (value: unknown, googleOnly = true): string | undefined => {
  try {
    const url = new URL(string(value));
    if (url.protocol !== "https:" || url.username || url.password) return undefined;
    if (googleOnly && !/^(?:[a-z0-9-]+\.)*(?:google\.com|googleusercontent\.com|gstatic\.com|goo\.gl)$/i.test(url.hostname)) return undefined;
    return url.href;
  } catch { return undefined; }
};

export function normalizePlace(value: unknown): GoogleReviewResult {
  const place = rec(value);
  const rating = place.rating;
  const total = place.userRatingCount;
  if (typeof rating !== "number" || rating < 1 || rating > 5 || typeof total !== "number" || !Number.isInteger(total) || total < 0) return { status: "unavailable" };

  // Preserve the order provided by Google. Never select only favorable reviews.
  const reviews: GoogleReview[] = (Array.isArray(place.reviews) ? place.reviews : []).slice(0, 5).flatMap(raw => {
    const item = rec(raw);
    const author = rec(item.authorAttribution);
    const text = rec(item.text);
    const original = rec(item.originalText);
    const sourceUrl = httpsUrl(item.googleMapsUri);
    const stars = item.rating;
    const id = string(item.name);
    // Do not publish an unattributed review or fabricate a source link.
    if (!id || !string(author.displayName) || !sourceUrl || typeof stars !== "number" || stars < 1 || stars > 5) return [];
    return [{
      id, author: string(author.displayName),
      authorUrl: httpsUrl(author.uri), avatarUrl: httpsUrl(author.photoUri),
      stars, text: string(text.text), time: string(item.relativePublishTimeDescription),
      sourceUrl, reportUrl: httpsUrl(item.flagContentUri),
      translated: Boolean(string(original.languageCode) && string(text.languageCode) && original.languageCode !== text.languageCode),
    }];
  });
  const attributions = (Array.isArray(place.attributions) ? place.attributions : []).flatMap(raw => {
    const item = rec(raw);
    const name = string(item.provider);
    return name ? [{ name, url: httpsUrl(item.providerUri, false) }] : [];
  });
  return { status: "ok", rating, total, reviews, attributions };
}

export async function googleReviewsResponse(
  request: Request,
  settings: Settings,
  fetcher: typeof fetch = fetch,
): Promise<Response> {
  const respond = (data: GoogleReviewResult | { error: string }, status = 200) => Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store, max-age=0", "X-Content-Type-Options": "nosniff" },
  });
  if (request.method !== "GET") return respond({ error: "Método não permitido." }, 405);
  // Reject simple embedded/cross-site requests. Enforce real quotas at Google Cloud
  // and, if available, a Vercel rate-limit rule; this isn't authentication.
  if (request.headers.get("sec-fetch-site") === "cross-site" || request.headers.get("x-iv-reviews") !== "1") {
    return respond({ error: "Solicitação não permitida." }, 403);
  }
  if (settings.GOOGLE_REVIEWS_ENABLED !== "true" || !settings.GOOGLE_PLACES_API_KEY?.trim()) {
    return respond({ status: "disabled" });
  }
  const url = new URL("https://places.googleapis.com/v1/places/" + GOOGLE_PLACE_ID);
  url.searchParams.set("languageCode", "pt-BR");
  try {
    const result = await fetcher(url, {
      method: "GET",
      headers: {
        "X-Goog-Api-Key": settings.GOOGLE_PLACES_API_KEY.trim(),
        "X-Goog-FieldMask": "rating,userRatingCount,reviews,attributions",
      },
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!result.ok) return respond({ status: "unavailable" }, 502);
    const data = normalizePlace(await result.json());
    return respond(data, data.status === "ok" ? 200 : 502);
  } catch {
    // Don't send provider error messages or credentials to the client.
    return respond({ status: "unavailable" }, 502);
  }
}
