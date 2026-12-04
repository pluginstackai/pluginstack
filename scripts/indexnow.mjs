#!/usr/bin/env node
// Tell Bing (and other IndexNow search engines) about new or changed pages. Run it AFTER a deploy.
// It reads the LIVE sitemap, so deploy first. It does nothing but print unless you pass --send.
//
//   node scripts/indexnow.mjs --since 2026-12-03     # preview: pages whose sitemap lastmod is on/after that date
//   node scripts/indexnow.mjs --since 2026-12-03 --send
//   node scripts/indexnow.mjs --all --send           # every page in the sitemap (one-time catch-up)
//   node scripts/indexnow.mjs --url https://www.pluginstackai.com/guides/ --send
//
// The key file is public/009dda439789c3aa21ef0a650af8f5ef.txt (served at /009dda439789c3aa21ef0a650af8f5ef.txt). The key is public by design;
// it only proves we own the site.
const HOST = 'www.pluginstackai.com';
const KEY = '009dda439789c3aa21ef0a650af8f5ef';
const SITE = `https://${HOST}`;
const KEY_LOCATION = `${SITE}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const val = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const send = flag('--send');

async function liveSitemap() {
  const res = await fetch(`${SITE}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g)].map(m => ({ loc: m[1], lastmod: (m[2] || '').slice(0, 10) }));
}

async function main() {
  let urls = [];
  const explicit = args.flatMap((a, i) => (a === '--url' ? [args[i + 1]] : []));
  if (explicit.length) urls = explicit;
  else if (flag('--all')) urls = (await liveSitemap()).map(u => u.loc);
  else if (val('--since')) {
    const since = val('--since');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(since)) throw new Error('--since needs a date like 2026-12-03');
    urls = (await liveSitemap()).filter(u => u.lastmod && u.lastmod >= since).map(u => u.loc);
  } else { console.error('Pick one: --since YYYY-MM-DD, --all, or --url <https://...>. Add --send to actually ping.'); process.exit(2); }

  urls = [...new Set(urls)];
  if (urls.some(u => new URL(u).host !== HOST)) throw new Error(`Every URL must be on ${HOST}`);
  if (!urls.length) { console.log('No matching URLs. Nothing to send.'); return; }
  if (urls.length > 10000) throw new Error('IndexNow takes at most 10,000 URLs per request');

  console.log(`${urls.length} URL(s):`); urls.forEach(u => console.log('  ' + u));
  if (!send) { console.log('\nPreview only. Nothing was sent. Add --send to ping IndexNow.'); return; }

  // The key file must be live first, or IndexNow rejects the request.
  const k = await fetch(KEY_LOCATION);
  if (!k.ok || (await k.text()).trim() !== KEY) throw new Error(`Key file is not live at ${KEY_LOCATION}. Deploy first.`);

  const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls }) });
  console.log(`IndexNow answered ${res.status} ${res.statusText}`);
  // 200 = accepted. 202 = accepted, key check pending. 4xx = rejected (400 bad request, 403 key problem, 422 URL/key mismatch, 429 too many).
  if (res.status !== 200 && res.status !== 202) process.exit(1);
}
main().catch(e => { console.error('Error: ' + e.message); process.exit(1); });
