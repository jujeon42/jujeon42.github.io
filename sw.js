// Keeps photos, fonts and built assets in the browser until their content changes. GitHub Pages limits
// every file to max-age=600 and gives unchanged files a new ETag on each deploy, so without this a
// returning reader downloads them again. HTML is never kept, so new text shows right after a deploy.
// scripts/service-worker.mjs fills in { path: content hash } after `next build`. See docs/caching.md.
const files = {
 "/42peer-group-400.webp": "af6c5897dc7371f3",
 "/42peer-group-800.webp": "066c637fd0892769",
 "/_next/static/chunks/0cz1d0mv5g_q7.js": "0973c1d64c88adc8",
 "/_next/static/chunks/0dpuclyh2f327.js": "d370370448ce2020",
 "/_next/static/chunks/0x-q2uasexif4.js": "e00a41ac2b20c803",
 "/_next/static/chunks/12zzghlqdi8c5.js": "94683818262d2804",
 "/_next/static/chunks/1geadwijuhws3.js": "0aeeeef28552523c",
 "/_next/static/chunks/1sn8hl1g2-09s.css": "dd7c40778d984b73",
 "/_next/static/chunks/21k1n81z92t31.css": "153eb2f9b90e1c71",
 "/_next/static/chunks/2i4zqd0ttr7a2.js": "f6080754d3a01bce",
 "/_next/static/chunks/3ac0hkah-fng1.js": "35839b3d840fca46",
 "/_next/static/chunks/3b2e2hlmp0878.js": "035975d46758e2d7",
 "/_next/static/chunks/3k4ov4q8dsmc1.js": "588b1a4987cdd740",
 "/_next/static/chunks/3ygjgdt--6cr1.js": "f5cda86893243f93",
 "/_next/static/chunks/turbopack-2lihmh2pdnr2x.js": "8425ce667e256941",
 "/_next/static/hq4EsgHPJb0nSuVNKwiu0/_buildManifest.js": "9476e0afd3f9da68",
 "/_next/static/hq4EsgHPJb0nSuVNKwiu0/_clientMiddlewareManifest.js": "5483e3295dc35dfe",
 "/_next/static/hq4EsgHPJb0nSuVNKwiu0/_ssgManifest.js": "a784954157d4ae7f",
 "/alex-requests.webp": "ec314d7ba373c2e6",
 "/alex-review-narrow.webp": "650c54180365bbfb",
 "/alex-review.webp": "c78400e384c536da",
 "/buses-480.webp": "f3c3685ce4c192ce",
 "/buses-960.webp": "7cb67ce49ab14278",
 "/chat-room.webp": "35fb5985f538d6b7",
 "/companion-full.webp": "7fc945fcc1073391",
 "/companion-list.webp": "b66db8210417db3d",
 "/companion-room.webp": "5171928558ea2e83",
 "/edge-design.webp": "a4f54c24f685d3f7",
 "/edge-mcp.webp": "0ee6ac576ceb0840",
 "/edge-spec.webp": "a7c11345153c887b",
 "/fonts/wanted-sans/hangul-common.woff2": "b7db3133552162cf",
 "/fonts/wanted-sans/hangul.woff2": "f7a7c36bb5ee2f58",
 "/fonts/wanted-sans/latin.woff2": "85f7754f9cc4ad53",
 "/garage-480.webp": "c6eb584a1013a4fc",
 "/garage-927.webp": "c1e399b2268b6785",
 "/handybus-web-1280.webp": "76f8cb4a7f7cb9c1",
 "/handybus-web-1922.webp": "93a559549163a791",
 "/handybus-web-800.webp": "ff75f778b334d948",
 "/handypot-choose.webp": "7b078e95534fd955",
 "/handypot-dispatch-1024.webp": "c00a4585a0adbb11",
 "/handypot-dispatch-2048.webp": "fed2292d75c35670",
 "/handypot-dispatch-list.webp": "96b475560ebb8685",
 "/handypot-dispatch-map.webp": "8e6a849cf2dfeb25",
 "/harness-after.webp": "5950d729078a66ee",
 "/harness-before.webp": "a868e3ec22a87abf",
 "/harness-design.webp": "af3d9777040405ed",
 "/innocon-opening-1422.webp": "96f65458f3264bc5",
 "/innocon-opening-800.webp": "d6961d9632531fa7",
 "/innocon-panel-400.webp": "ed9f9837c12107cb",
 "/innocon-panel-800.webp": "ee564b7c8cf7f140",
 "/irc-680.webp": "af1153b7b9a20398",
 "/irc-en-680.webp": "d5c62b9acffc5cb1",
 "/libft-680.webp": "a1b6916c6799b677",
 "/libft-en-680.webp": "d08668cd853f9b07",
 "/minirt-1600.webp": "409f70b83eef882d",
 "/minirt-680.webp": "f4b7450a949c78ed",
 "/minirt-800.webp": "b71fc4bfc5404786",
 "/minishell-680.webp": "1e97ac9acb0f8537",
 "/minishell-en-680.webp": "a87b6f42a60caa5c",
 "/nbbang-how.webp": "a53acccb6282d64d",
 "/nbbang-name.webp": "431bdd9a39d167f8",
 "/peer-spray.webp": "c97e86f31753739d",
 "/peer-whale.webp": "3dfa4a0afd57d391",
 "/peer-word.webp": "025650f8d1c96df2",
 "/photos/bukchon-alley-1200.webp": "b15b982636af0568",
 "/photos/bukchon-alley-1440.webp": "dd4ba0cf2204b13c",
 "/photos/bukchon-alley-1800.webp": "3cdac31abd3380b1",
 "/photos/bukchon-alley-2400.webp": "fb6fb33224bdee74",
 "/photos/bukchon-alley-800.webp": "eb7872c00561999b",
 "/photos/bukchon-alley-960.webp": "535c7d4887f644f8",
 "/photos/corridor-night-1200.webp": "57d68a105e9b2098",
 "/photos/corridor-night-1440.webp": "61cc91152bc8d240",
 "/photos/corridor-night-1800.webp": "2e0008b36f0f696c",
 "/photos/corridor-night-2400.webp": "0169b524314e1ea6",
 "/photos/corridor-night-800.webp": "b0de3a10eb0f50eb",
 "/photos/corridor-night-960.webp": "c6715f92c6b66849",
 "/photos/hanok-door-night-1200.webp": "38b7f34b059bf946",
 "/photos/hanok-door-night-1440.webp": "dfbc89caeee49ecf",
 "/photos/hanok-door-night-1800.webp": "50c062e51e27d420",
 "/photos/hanok-door-night-2400.webp": "39f59f0a5c41042f",
 "/photos/hanok-door-night-800.webp": "61acafbc002b779f",
 "/photos/hanok-door-night-960.webp": "e99b3a864aa774b7",
 "/photos/lantern-hanok-1200.webp": "7d11edb9b0487ffa",
 "/photos/lantern-hanok-1440.webp": "41eb95f8ed9562af",
 "/photos/lantern-hanok-1800.webp": "126d0470344402fe",
 "/photos/lantern-hanok-2400.webp": "7724c25f39a10ae3",
 "/photos/lantern-hanok-800.webp": "38881c46d7d3458b",
 "/photos/lantern-hanok-960.webp": "1dcc4e40e9030c55",
 "/photos/olympic-park-1200.webp": "84ea3da34ed684b5",
 "/photos/olympic-park-1440.webp": "3bb56fd9fdb4c876",
 "/photos/olympic-park-1800.webp": "40d05d5008fa3790",
 "/photos/olympic-park-2400.webp": "261179550b7f2c23",
 "/photos/olympic-park-800.webp": "0b29115cc3db2d1f",
 "/photos/olympic-park-960.webp": "d729c4c330680943",
 "/photos/palace-moon-1200.webp": "9fef58dcb4d3fc03",
 "/photos/palace-moon-1440.webp": "008293bb0a84964b",
 "/photos/palace-moon-1800.webp": "6001db2f1d5e8f64",
 "/photos/palace-moon-2400.webp": "84b18b30a48b5999",
 "/photos/palace-moon-800.webp": "565fa65aa0c448ac",
 "/photos/palace-moon-960.webp": "1b411e99d720aae3",
 "/photos/palace-roof-gold-1200.webp": "c9893b0ea713537e",
 "/photos/palace-roof-gold-1440.webp": "0389940495a7e885",
 "/photos/palace-roof-gold-1800.webp": "38bd05ca0ebeb3c3",
 "/photos/palace-roof-gold-2400.webp": "cd4fd81b49795dbe",
 "/photos/palace-roof-gold-800.webp": "c13596f671e88b1a",
 "/photos/palace-roof-gold-960.webp": "3a290c2e3bcdc56f",
 "/portrait-studio-400.webp": "25b0b963f8e41569",
 "/portrait-studio-600.webp": "94c9ae42894ca9f2",
 "/qa-corner-base.webp": "243ac9c6bd368620",
 "/qa-corner-head.webp": "e047c19e9bb043db",
 "/qa-table-base.webp": "91b0c4372fa573bb",
 "/qa-table-head.webp": "92c24a558c622dda",
 "/riders-1332.webp": "505a003c4c61a7a0",
 "/riders-760.webp": "c468953c05e8342e",
 "/seoul-1200.webp": "83e68487e71735db",
 "/seoul-1440.webp": "351212badeb01547",
 "/seoul-1800.webp": "ae849b7c262a6877",
 "/seoul-800.webp": "b5af5c079bc98e5e",
 "/seoul-960.webp": "1d96699244b5349a",
 "/shuttles-1024.webp": "25ac7d6a0d01049c",
 "/shuttles-640.webp": "c5b5486fbe01995d",
 "/wassup-42-1600.webp": "28a96650296037e9",
 "/wassup-42-800.webp": "c5af3f7fa9977c7d",
 "/wassup-42-band-265.webp": "a2594f3072fce761",
 "/wassup-42-talk-297.webp": "4b23f855f629427a"
};
const cacheName = 'files';

const keyOf = url => {
  const { origin, pathname } = new URL(url);
  return origin === location.origin && Object.hasOwn(files, pathname) ? `${pathname}?${files[pathname]}` : null;
};

async function matches(key, body) {
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', body));
  return Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('').startsWith(key.split('?')[1]);
}

async function read(key, event) {
  const cache = await caches.open(cacheName).catch(() => null);
  const kept = await cache?.match(key).catch(() => null);
  if (kept) return { body: await kept.arrayBuffer(), init: { headers: kept.headers } };
  const response = await fetch(key.split('?')[0]);
  const body = await response.arrayBuffer();
  // Right after a deploy the CDN or HTTP cache can still return the previous copy; never keep that one.
  if (response.status !== 200 || !await matches(key, body)) {
    held.delete(key);
    return { body, init: { status: response.status, headers: { 'content-type': response.headers.get('content-type') } } };
  }
  // The content is verified, so the browser never has to recheck this copy.
  const init = { headers: { 'content-type': response.headers.get('content-type'), 'cache-control': 'max-age=31536000, immutable' } };
  event.waitUntil(cache?.put(key, new Response(body, init)).catch(() => {}));
  return { body, init };
}

// Files read since the worker started. Safari can pause the worker for a second while it waits for storage,
// so a file it already read is answered from memory. This also shares one download between a preload and
// its image.
const held = new Map();
async function load(key, event) {
  if (!held.has(key)) held.set(key, read(key, event));
  try {
    const { body, init } = await held.get(key);
    return new Response(body, init);
  } catch {
    held.delete(key);
    return Response.error();
  }
}

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', event => event.waitUntil((async () => {
  await self.clients.claim();
  const cache = await caches.open(cacheName);
  for (const { url } of await cache.keys()) {
    if (keyOf(url) !== url.slice(location.origin.length)) await cache.delete(url);
  }
})()));

self.addEventListener('fetch', event => {
  const key = event.request.method === 'GET' ? keyOf(event.request.url) : null;
  if (key) event.respondWith(load(key, event));
});

// The first page loads before this worker runs, so it sends the files it already used.
self.addEventListener('message', event => {
  const keys = new Set(event.data.map(keyOf));
  event.waitUntil(Promise.all([...keys].map(key => key && load(key, event))));
});
