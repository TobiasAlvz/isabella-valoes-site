import { test } from 'node:test';
import assert from 'node:assert/strict';
import { googleReviewsResponse, normalizePlace } from '../server/google-reviews.ts';
import { GOOGLE_PLACE_ID } from '../src/data/google.ts';

// Synthetic fixtures are confined to this test file and never served to visitors.
const fixture = {
  rating: 3.5, userRatingCount: 9,
  reviews: [
    { name: 'fixture-1', authorAttribution: { displayName: 'Avaliador de teste', uri: 'https://www.google.com/maps/contrib/test', photoUri: 'https://lh3.googleusercontent.com/test' }, rating: 2, text: { text: 'Comentário fictício para teste automatizado.', languageCode: 'pt-BR' }, originalText: { text: 'Synthetic fixture', languageCode: 'en' }, relativePublishTimeDescription: 'há uma semana', googleMapsUri: 'https://www.google.com/maps/place/test-review' },
    { name: 'fixture-2', authorAttribution: { displayName: 'Outro teste' }, rating: 5, text: { text: 'Fixture' }, googleMapsUri: 'https://www.google.com/maps/place/test-review-2' },
    { name: 'fixture-invalid', authorAttribution: { displayName: 'Teste inválido' }, rating: 5, googleMapsUri: 'javascript:alert(1)' },
  ],
};
const request = () => new Request('http://localhost/api/reviews', { headers: { 'X-IV-Reviews': '1' } });

test('Disabled without key or explicit feature opt-in; no paid upstream requests', async () => {
  let calls = 0;
  const fetcher = async () => { calls++; throw new Error('Not expected'); };
  for (const settings of [{}, { GOOGLE_PLACES_API_KEY: 'fake' }, { GOOGLE_REVIEWS_ENABLED: 'true' }]) {
    const response = await googleReviewsResponse(request(), settings, fetcher);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).status, 'disabled');
    assert.match(response.headers.get('cache-control'), /no-store/);
  }
  assert.equal(calls, 0);
});
test('Keys never enter query or response; authentic API mapping preserves order', async () => {
  let calls = 0;
  const response = await googleReviewsResponse(request(), { GOOGLE_REVIEWS_ENABLED:'true', GOOGLE_PLACES_API_KEY:'synthetic-test-key' }, async (url, options) => {
    calls++;
    assert.equal(url.pathname, '/v1/places/' + GOOGLE_PLACE_ID);
    assert.ok(!String(url).includes('synthetic-test-key'));
    assert.equal(options.headers['X-Goog-Api-Key'], 'synthetic-test-key');
    assert.match(options.headers['X-Goog-FieldMask'], /reviews/);
    return Response.json(fixture);
  });
  const text = await response.text();
  assert.ok(!text.includes('synthetic-test-key'));
  const data = JSON.parse(text);
  assert.equal(calls, 1);
  assert.equal(data.status, 'ok');
  assert.equal(data.total, 9);
  assert.deepEqual(data.reviews.map(r=>r.stars), [2,5]);
  assert.equal(data.reviews[0].translated, true);
  assert.equal(data.reviews[0].sourceUrl, 'https://www.google.com/maps/place/test-review');
});
test('Provider error returns fallback; no upstream credential or error leakage', async () => {
  for (const fetcher of [async()=>new Response('secret failure', {status:403}), async()=>{ throw Error('secret failure'); }]) {
    const response = await googleReviewsResponse(request(), { GOOGLE_REVIEWS_ENABLED:'true', GOOGLE_PLACES_API_KEY:'fake' }, fetcher);
    assert.equal(response.status, 502);
    assert.deepEqual(await response.json(), { status: 'unavailable' });
  }
});
test('Reject cross-site and unmarked requests before upstream fetch', async () => {
  const fetcher = async()=>{ throw Error('Should not fetch'); };
  for (const req of [new Request('http://localhost/api/reviews'), new Request('http://localhost/api/reviews', { headers:{'x-iv-reviews':'1', 'sec-fetch-site':'cross-site'} })]) {
    assert.equal((await googleReviewsResponse(req, { GOOGLE_REVIEWS_ENABLED:'true', GOOGLE_PLACES_API_KEY:'fake' }, fetcher)).status, 403);
  }
  assert.equal((await googleReviewsResponse(new Request('http://localhost/api/reviews',{method:'POST'}),{},fetcher)).status,405);
});
test('Malformed content returns unavailable', () => {
  assert.deepEqual(normalizePlace({ rating: '5', userRatingCount: 9 }), { status: 'unavailable' });
});
