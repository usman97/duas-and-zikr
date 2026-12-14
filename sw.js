/* Offline support: caches the app, font and recitations so it works without internet (e.g. during Hajj). */
const CACHE = 'duas-625163ff27';
const FONTS = 'duas-fonts';
const FILES = ['./', 'index.html', 'indopak.woff2', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'audio/001006.mp3', 'audio/001007.mp3', 'audio/002125_7-11.mp3', 'audio/002127_8-14.mp3', 'audio/002128_12-17.mp3', 'audio/002158_1-6.mp3', 'audio/002201_4-14.mp3', 'audio/002255.mp3', 'audio/003008.mp3', 'audio/003173_14-17.mp3', 'audio/003191_13-21.mp3', 'audio/003192.mp3', 'audio/003193.mp3', 'audio/003194.mp3', 'audio/007023_2-12.mp3', 'audio/007126_11-16.mp3', 'audio/010085_5-10.mp3', 'audio/010086.mp3', 'audio/012101_18-21.mp3', 'audio/014040.mp3', 'audio/014041.mp3', 'audio/018010_7-16.mp3', 'audio/020025_2-5.mp3', 'audio/020026.mp3', 'audio/020027.mp3', 'audio/020028.mp3', 'audio/020114_15-17.mp3', 'audio/021083_5-10.mp3', 'audio/021087_15-23.mp3', 'audio/023097_2-7.mp3', 'audio/023098.mp3', 'audio/025065_3-11.mp3', 'audio/025066.mp3', 'audio/025074_3-13.mp3', 'audio/026083.mp3', 'audio/026085.mp3', 'audio/027019.mp3', 'audio/028016_2-7.mp3', 'audio/028021_6-10.mp3', 'audio/028024_8-15.mp3', 'audio/029030_2-6.mp3', 'audio/040044_5-12.mp3', 'audio/046015_22-45.mp3', 'audio/059010_6-23.mp3', 'audio/060004_46-52.mp3', 'audio/066008_35-45.mp3', 'audio/066011_10-16.mp3', 'audio/071028_1-10.mp3', 'audio/112001.mp3', 'audio/112002.mp3', 'audio/112003.mp3', 'audio/112004.mp3', 'audio/113001.mp3', 'audio/113002.mp3', 'audio/113003.mp3', 'audio/113004.mp3', 'audio/113005.mp3', 'audio/114001.mp3', 'audio/114002.mp3', 'audio/114003.mp3', 'audio/114004.mp3', 'audio/114005.mp3', 'audio/114006.mp3', 'audio-alafasy/001006.mp3', 'audio-alafasy/001007.mp3', 'audio-alafasy/002125_7-11.mp3', 'audio-alafasy/002127_8-14.mp3', 'audio-alafasy/002128_12-17.mp3', 'audio-alafasy/002158_1-6.mp3', 'audio-alafasy/002201_4-14.mp3', 'audio-alafasy/002255.mp3', 'audio-alafasy/003008.mp3', 'audio-alafasy/003173_14-17.mp3', 'audio-alafasy/003191_13-21.mp3', 'audio-alafasy/003192.mp3', 'audio-alafasy/003193.mp3', 'audio-alafasy/003194.mp3', 'audio-alafasy/007023_2-12.mp3', 'audio-alafasy/007126_11-16.mp3', 'audio-alafasy/010085_5-10.mp3', 'audio-alafasy/010086.mp3', 'audio-alafasy/012101_18-21.mp3', 'audio-alafasy/014040.mp3', 'audio-alafasy/014041.mp3', 'audio-alafasy/018010_7-16.mp3', 'audio-alafasy/020025_2-5.mp3', 'audio-alafasy/020026.mp3', 'audio-alafasy/020027.mp3', 'audio-alafasy/020028.mp3', 'audio-alafasy/020114_15-17.mp3', 'audio-alafasy/021083_5-10.mp3', 'audio-alafasy/021087_15-23.mp3', 'audio-alafasy/023097_2-7.mp3', 'audio-alafasy/023098.mp3', 'audio-alafasy/025065_3-11.mp3', 'audio-alafasy/025066.mp3', 'audio-alafasy/025074_3-13.mp3', 'audio-alafasy/026083.mp3', 'audio-alafasy/026085.mp3', 'audio-alafasy/027019.mp3', 'audio-alafasy/028016_2-7.mp3', 'audio-alafasy/028021_6-10.mp3', 'audio-alafasy/028024_8-15.mp3', 'audio-alafasy/029030_2-6.mp3', 'audio-alafasy/040044_5-12.mp3', 'audio-alafasy/046015_22-45.mp3', 'audio-alafasy/059010_6-23.mp3', 'audio-alafasy/060004_46-52.mp3', 'audio-alafasy/066008_35-45.mp3', 'audio-alafasy/066011_10-16.mp3', 'audio-alafasy/071028_1-10.mp3', 'audio-alafasy/112001.mp3', 'audio-alafasy/112002.mp3', 'audio-alafasy/112003.mp3', 'audio-alafasy/112004.mp3', 'audio-alafasy/113001.mp3', 'audio-alafasy/113002.mp3', 'audio-alafasy/113003.mp3', 'audio-alafasy/113004.mp3', 'audio-alafasy/113005.mp3', 'audio-alafasy/114001.mp3', 'audio-alafasy/114002.mp3', 'audio-alafasy/114003.mp3', 'audio-alafasy/114004.mp3', 'audio-alafasy/114005.mp3', 'audio-alafasy/114006.mp3', 'audio-shuraym/001006.mp3', 'audio-shuraym/001007.mp3', 'audio-shuraym/002125_7-11.mp3', 'audio-shuraym/002127_8-14.mp3', 'audio-shuraym/002128_12-17.mp3', 'audio-shuraym/002158_1-6.mp3', 'audio-shuraym/002201_4-14.mp3', 'audio-shuraym/002255.mp3', 'audio-shuraym/003008.mp3', 'audio-shuraym/003173_14-17.mp3', 'audio-shuraym/003191_13-21.mp3', 'audio-shuraym/003192.mp3', 'audio-shuraym/003193.mp3', 'audio-shuraym/003194.mp3', 'audio-shuraym/007023_2-12.mp3', 'audio-shuraym/007126_11-16.mp3', 'audio-shuraym/010085_5-10.mp3', 'audio-shuraym/010086.mp3', 'audio-shuraym/012101_18-21.mp3', 'audio-shuraym/014040.mp3', 'audio-shuraym/014041.mp3', 'audio-shuraym/018010_7-16.mp3', 'audio-shuraym/020025_2-5.mp3', 'audio-shuraym/020026.mp3', 'audio-shuraym/020027.mp3', 'audio-shuraym/020028.mp3', 'audio-shuraym/020114_15-17.mp3', 'audio-shuraym/021083_5-10.mp3', 'audio-shuraym/021087_15-23.mp3', 'audio-shuraym/023097_2-7.mp3', 'audio-shuraym/023098.mp3', 'audio-shuraym/025065_3-11.mp3', 'audio-shuraym/025066.mp3', 'audio-shuraym/025074_3-13.mp3', 'audio-shuraym/026083.mp3', 'audio-shuraym/026085.mp3', 'audio-shuraym/027019.mp3', 'audio-shuraym/028016_2-7.mp3', 'audio-shuraym/028021_6-10.mp3', 'audio-shuraym/028024_8-15.mp3', 'audio-shuraym/029030_2-6.mp3', 'audio-shuraym/040044_5-12.mp3', 'audio-shuraym/046015_22-45.mp3', 'audio-shuraym/059010_6-23.mp3', 'audio-shuraym/060004_46-52.mp3', 'audio-shuraym/066008_35-45.mp3', 'audio-shuraym/066011_10-16.mp3', 'audio-shuraym/071028_1-10.mp3', 'audio-shuraym/112001.mp3', 'audio-shuraym/112002.mp3', 'audio-shuraym/112003.mp3', 'audio-shuraym/112004.mp3', 'audio-shuraym/113001.mp3', 'audio-shuraym/113002.mp3', 'audio-shuraym/113003.mp3', 'audio-shuraym/113004.mp3', 'audio-shuraym/113005.mp3', 'audio-shuraym/114001.mp3', 'audio-shuraym/114002.mp3', 'audio-shuraym/114003.mp3', 'audio-shuraym/114004.mp3', 'audio-shuraym/114005.mp3', 'audio-shuraym/114006.mp3', 'wbw/w1.mp3', 'wbw/w10.mp3', 'wbw/w11.mp3', 'wbw/w12.mp3', 'wbw/w13.mp3', 'wbw/w14.mp3', 'wbw/w15.mp3', 'wbw/w16.mp3', 'wbw/w17.mp3', 'wbw/w18.mp3', 'wbw/w19.mp3', 'wbw/w2.mp3', 'wbw/w20.mp3', 'wbw/w21.mp3', 'wbw/w22.mp3', 'wbw/w23.mp3', 'wbw/w24.mp3', 'wbw/w25.mp3', 'wbw/w26.mp3', 'wbw/w27.mp3', 'wbw/w28.mp3', 'wbw/w29.mp3', 'wbw/w3.mp3', 'wbw/w30.mp3', 'wbw/w31.mp3', 'wbw/w32.mp3', 'wbw/w33.mp3', 'wbw/w34.mp3', 'wbw/w35.mp3', 'wbw/w36.mp3', 'wbw/w37.mp3', 'wbw/w4.mp3', 'wbw/w40.mp3', 'wbw/w41.mp3', 'wbw/w5.mp3', 'wbw/w6.mp3', 'wbw/w7.mp3', 'wbw/w8.mp3', 'wbw/w9.mp3'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  /* Google Fonts: cache after first use */
  if (url.host.endsWith('googleapis.com') || url.host.endsWith('gstatic.com')) {
    e.respondWith(caches.open(FONTS).then(c => c.match(req).then(r => r || fetch(req).then(res => { c.put(req, res.clone()); return res; }))));
    return;
  }
  if (url.origin !== location.origin) return;
  /* the app page itself: newest from the network, the saved copy when offline */
  if (req.mode === 'navigate' || url.pathname.endsWith('/index.html')){
    e.respondWith(fetch(req, {cache: 'no-store'}).then(res => {
      if (res.ok){ const copy = res.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); }
      return res;
    }).catch(() => caches.match('index.html').then(r => r || caches.match('./'))));
    return;
  }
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
