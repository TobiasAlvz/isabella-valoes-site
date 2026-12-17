import { googleReviewsResponse } from "../server/google-reviews.ts";

// Vercel Node.js Function. The API key is server-side only.
export function GET(request: Request) {
  return googleReviewsResponse(request, process.env);
}
