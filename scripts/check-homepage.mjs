import assert from 'node:assert/strict';

const base = process.argv[2] || 'http://127.0.0.1:3024';
const response = await fetch(base);
assert.equal(response.status, 200, 'Homepage must be available');
const html = await response.text();
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, 'Anchor and form IDs must be unique');
assert.equal((html.match(/<h1\b/g) || []).length, 1, 'Homepage needs one primary heading');
for (const id of ['journey', 'process', 'decision', 'enquiry', 'factor-weight', 'factor-purity', 'factor-rate', 'factor-deductions']) {
  assert(ids.includes(id), `Missing navigation destination: ${id}`);
}
for (const label of ['Sell Gold', 'Release Pledged Gold', 'Silver &amp; Diamond Services']) {
  assert(html.includes(label), `Service must be available without animation: ${label}`);
}
assert(!/kada-(weight|story|loupe)\.webp/.test(html), 'Valuation must use the opening film ornament');
assert(html.includes('<noscript>'), 'Script-free educational content must remain available');
for (const asset of ['piece-held', 'piece-detail', 'piece-exchange']) {
  const result = await fetch(`${base}/images/${asset}.webp`);
  assert.equal(result.status, 200, `Missing film still: ${asset}`);
  assert(result.headers.get('content-type')?.includes('image/webp'));
  assert((await result.arrayBuffer()).byteLength > 1000, `Empty film still: ${asset}`);
}
for (const film of ['hero-exchange-desktop', 'hero-exchange-mobile', 'film-60s', 'film-30s-a', 'film-30s-b']) {
  const result = await fetch(`${base}/films/${film}.mp4`, {headers: {Range: 'bytes=0-31'}});
  assert.equal(result.status, 206, `Film must support range playback: ${film}`);
  assert(Buffer.from(await result.arrayBuffer()).includes(Buffer.from('ftyp')), `Invalid MP4: ${film}`);
}
console.log('PASS homepage anchors, semantic structure, service availability, ornament continuity, media and range playback');
