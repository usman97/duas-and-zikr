/* Offline support: caches the app, font and recitations so it works without internet (e.g. during Hajj). */
const CACHE = 'duas-6c9c8e6705';
const FILES = ['./', 'index.html', 'indopak.woff2', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'audio/001006.mp3', 'audio/001007.mp3', 'audio/002125.mp3', 'audio/002127.mp3', 'audio/002128.mp3', 'audio/002158.mp3', 'audio/002201.mp3', 'audio/003008.mp3', 'audio/003173.mp3', 'audio/003191.mp3', 'audio/003192.mp3', 'audio/003193.mp3', 'audio/003194.mp3', 'audio/007023.mp3', 'audio/007126.mp3', 'audio/010085.mp3', 'audio/010086.mp3', 'audio/012101.mp3', 'audio/014040.mp3', 'audio/014041.mp3', 'audio/018010.mp3', 'audio/020025.mp3', 'audio/020026.mp3', 'audio/020027.mp3', 'audio/020028.mp3', 'audio/020114.mp3', 'audio/021083.mp3', 'audio/021087.mp3', 'audio/023097.mp3', 'audio/023098.mp3', 'audio/025065.mp3', 'audio/025066.mp3', 'audio/025074.mp3', 'audio/026083.mp3', 'audio/026085.mp3', 'audio/027019.mp3', 'audio/028016.mp3', 'audio/028021.mp3', 'audio/028024.mp3', 'audio/029030.mp3', 'audio/040044.mp3', 'audio/046015.mp3', 'audio/059010.mp3', 'audio/060004.mp3', 'audio/066008.mp3', 'audio/066011.mp3', 'audio/071028.mp3'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  /* Google Fonts: cache after first use */
  if (url.host.endsWith('googleapis.com') || url.host.endsWith('gstatic.com')) {
    e.respondWith(caches.open(CACHE).then(c => c.match(req).then(r => r || fetch(req).then(res => { c.put(req, res.clone()); return res; }))));
    return;
  }
  if (url.origin !== location.origin) return;
  e.respondWith(caches.match(req.url, {ignoreSearch: true}).then(r => {
    if (!r) return fetch(req);
    const range = req.headers.get('range');
    if (!range) return r;
    /* iPhone plays audio through byte-range requests: answer them from the cache */
    return r.arrayBuffer().then(buf => {
      const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
      const start = m[1] ? +m[1] : 0, end = m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1;
      return new Response(buf.slice(start, end + 1), {status: 206, headers: {
        'Content-Type': r.headers.get('Content-Type') || 'audio/mpeg',
        'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`,
        'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes'}});
    });
  }));
});
