// Service worker H-House Lampung: aplikasi, model 3D, dan lembar DED bisa dibuka tanpa sinyal.
// Templat: tools/build_offline.mjs mengisi VERSI dan FILES dari isi dist/ lalu menulisnya ke dist/sw.js.
// Kunci cache = alamat berkas + ?rev=<hash isi>, jadi berkas yang tidak berubah antar-terbitan tidak diunduh ulang.
// Nama cache memuat alamat situs: situs lain di origin yang sama (mis. arsip R0 di /rh-house-r0/) punya cache sendiri dan
// tidak saling menghapus. src/offline.js membuka cache dengan nama yang sama.
const VERSI = "2f034d0a8eed";
const FILES = [["assets/index-DP6u2nqs.css","4d9724c2d832","aplikasi",26603],["assets/index-SewsrDA7.js","6d748b123e3b","aplikasi",1498754],["assets/pdf.worker.min-B5Yc7dP4.mjs","a605348d3477","aplikasi",1327591],["icons/apple-touch-icon.png","6013463b8736","aplikasi",10010],["icons/icon-192.png","546a6867dff9","aplikasi",11304],["icons/icon-512.png","35411ce9ea60","aplikasi",29877],["icons/icon-maskable-512.png","b19348f70f9e","aplikasi",22092],["index.html","66176d9cd871","aplikasi",13856],["manifest.webmanifest","1e8a1a095037","aplikasi",654],["model/arsitektur.glb","4d12dfc17e3f","model",13440472],["model/instalasi.glb","6b7deaa1980e","model",177040],["model/kusen.json","b96415c9d797","model",43768],["model/layers.json","e860978d1004","model",3799],["model/listrik.json","ea8c780a1638","model",88582],["model/model.json","b4a7f0d8cc9a","model",109196],["model/names.json","882fc6806dbd","model",191355],["model/openings.json","32305f370dd2","model",7656],["model/perabot.glb","e997c52497f9","model",3929456],["model/pipa.json","646f0a0afed1","model",95927],["model/qa.json","f9c71d88a879","model",107],["model/struktur.glb","660abcb229b4","model",155948],["model/struktur.json","2f3055494880","model",100138],["model/vegetasi.glb","afc96f9e2e4e","model",3983308],["model/views.json","6a2cff88603b","model",11904],["model/zorder.json","db6c415456c8","model",3237],["sheets/p01.pdf","3706852c609e","lembar",26659],["sheets/p01.webp","54e3129dae7a","lembar",19884],["sheets/p02.pdf","f602ea414fb0","lembar",13319],["sheets/p02.webp","9b9e86b0dc6c","lembar",9808],["sheets/p03.pdf","afccbae88708","lembar",1725424],["sheets/p03.webp","1f458ea415e6","lembar",154806],["sheets/p04.pdf","6823dd03a000","lembar",1154049],["sheets/p04.webp","87c9153eb95b","lembar",130206],["sheets/p05.pdf","7a1fbef00d95","lembar",307007],["sheets/p05.webp","ac33c9ad3d19","lembar",97960],["sheets/p06.pdf","bb1b2e56ec4c","lembar",199465],["sheets/p06.webp","a6508f624289","lembar",90220],["sheets/p07.pdf","95d84744e513","lembar",279174],["sheets/p07.webp","9b9f62b62910","lembar",120782],["sheets/p08.pdf","48ba8a6ef6dc","lembar",443365],["sheets/p08.webp","76ba3970ebd4","lembar",124586],["sheets/p09.pdf","4df1057c2e05","lembar",226093],["sheets/p09.webp","b59f189fcfbb","lembar",84028],["sheets/p10.pdf","69adfdcd6678","lembar",1732394],["sheets/p10.webp","2cd4e886b76a","lembar",159442],["sheets/p11.pdf","db11b2128c15","lembar",1162771],["sheets/p11.webp","b56b03573038","lembar",138410],["sheets/p12.pdf","c1109bb53006","lembar",196185],["sheets/p12.webp","7172630ffbae","lembar",65538],["sheets/p13.pdf","5b0f81597625","lembar",186265],["sheets/p13.webp","131491ea5744","lembar",70146],["sheets/p14.pdf","d58a90fd88f4","lembar",1774048],["sheets/p14.webp","e97044678ca9","lembar",179662],["sheets/p15.pdf","edce036ead3d","lembar",1156117],["sheets/p15.webp","dc3e247c3fbd","lembar",147284],["sheets/p16.pdf","c51216902d05","lembar",1656148],["sheets/p16.webp","e869483ec754","lembar",191906],["sheets/p17.pdf","4c7550bb623f","lembar",1676480],["sheets/p17.webp","c5b9eef9eb80","lembar",175110],["sheets/p18.pdf","6fb3f504289d","lembar",1173479],["sheets/p18.webp","de573ef7fbd5","lembar",151618],["sheets/p19.pdf","0661946fd5d9","lembar",305208],["sheets/p19.webp","b08edd9f48c6","lembar",71590],["sheets/p20.pdf","30a1af667393","lembar",286776],["sheets/p20.webp","08714284e8d6","lembar",72292],["sheets/p21.pdf","adcb3156d260","lembar",156748],["sheets/p21.webp","3b7abe52a6bc","lembar",59886],["sheets/p22.pdf","a371ba2b654a","lembar",156827],["sheets/p22.webp","053eaa9fa57b","lembar",60498],["sheets/p23.pdf","09c61bebdf38","lembar",142220],["sheets/p23.webp","55d9d7f8dc26","lembar",62432],["sheets/p24.pdf","77ae6a70e3cb","lembar",151655],["sheets/p24.webp","2d3b7e66a2d5","lembar",66364],["sheets/p25.pdf","fa6b7ddc9b25","lembar",157182],["sheets/p25.webp","0c7e797d583c","lembar",76042],["sheets/p26.pdf","c63343b86b61","lembar",142395],["sheets/p26.webp","d61d883620fd","lembar",54568],["sheets/p27.pdf","9ecc6e3d21ac","lembar",158413],["sheets/p27.webp","62512d3a5602","lembar",61396],["sheets/p28.pdf","7099e6cfa021","lembar",150088],["sheets/p28.webp","03361dda6845","lembar",56730],["sheets/p29.pdf","07c01648b89f","lembar",158471],["sheets/p29.webp","e550e83b1346","lembar",75810],["sheets/p30.pdf","f06f699d51d8","lembar",153200],["sheets/p30.webp","bb42a67fc4ae","lembar",74918],["sheets/p31.pdf","0ca15b7a3de4","lembar",152068],["sheets/p31.webp","a83f7827d529","lembar",54620],["sheets/p32.pdf","c7ae9417a81e","lembar",150457],["sheets/p32.webp","5f4f29ce4cb5","lembar",54710],["sheets/p33.pdf","ad325e24ee16","lembar",1366310],["sheets/p33.webp","9e5b458f7307","lembar",92322],["sheets/p34.pdf","bf7b9b08e610","lembar",1376635],["sheets/p34.webp","4d55ee0d2828","lembar",84446],["sheets/p35.pdf","36bc588370bd","lembar",1400456],["sheets/p35.webp","ff6dcde58a9d","lembar",101764],["sheets/p36.pdf","7465913f08c7","lembar",132570],["sheets/p36.webp","243447d65830","lembar",74982],["sheets/p37.pdf","e7333a40da5f","lembar",209995],["sheets/p37.webp","12993ae97e47","lembar",78388],["sheets/p38.pdf","0969b2817cee","lembar",155037],["sheets/p38.webp","f827a2c065d5","lembar",76552],["sheets/p39.pdf","60b7febb8794","lembar",127801],["sheets/p39.webp","ce92dfad82bd","lembar",83202],["sheets/p40.pdf","2744e0ed62a3","lembar",250602],["sheets/p40.webp","513fae71ceef","lembar",85100],["sheets/p41.pdf","3b04ec2a886c","lembar",545538],["sheets/p41.webp","bb2847964247","lembar",117238],["sheets/p42.pdf","e399cd51c4bd","lembar",490115],["sheets/p42.webp","88f84d3533d4","lembar",93296],["sheets/p43.pdf","eec2335bf101","lembar",505208],["sheets/p43.webp","07f8146f596c","lembar",128128],["sheets/p44.pdf","3da1f240c250","lembar",466892],["sheets/p44.webp","b3f178c0d830","lembar",95730],["sheets/p45.pdf","f9c4f30bb46c","lembar",533256],["sheets/p45.webp","71504283b08e","lembar",116416],["sheets/p46.pdf","9272b4ebd704","lembar",495950],["sheets/p46.webp","ab5c96a51709","lembar",95716],["sheets/p47.pdf","520254738750","lembar",515003],["sheets/p47.webp","7b8cbe3b3e57","lembar",113300],["sheets/p48.pdf","050eb37d621a","lembar",470245],["sheets/p48.webp","a24ca390fc41","lembar",88828],["sheets/p49.pdf","594ab46583cb","lembar",14914],["sheets/p49.webp","4c1dc261b128","lembar",13060],["sheets/p50.pdf","dd6b6613359f","lembar",1726299],["sheets/p50.webp","8ef35461ad39","lembar",170484],["sheets/p51.pdf","1d972349d051","lembar",1596339],["sheets/p51.webp","656bd0940988","lembar",155292],["sheets/p52.pdf","04987a3d1e14","lembar",1232210],["sheets/p52.webp","225e17f6f54e","lembar",139718],["sheets/p53.pdf","93b4d3a7334f","lembar",1536906],["sheets/p53.webp","bf92e3e16d02","lembar",157976],["sheets/p54.pdf","89a75db2da46","lembar",1157487],["sheets/p54.webp","b6bbe6c4e596","lembar",140462],["sheets/p55.pdf","a18877005ef8","lembar",192821],["sheets/p55.webp","8429556306d7","lembar",58976],["sheets/p56.pdf","b7c06b36ec96","lembar",1527204],["sheets/p56.webp","e2550ba9d472","lembar",153726],["sheets/p57.pdf","9367fda495a9","lembar",1524716],["sheets/p57.webp","7e846641e127","lembar",151210],["sheets/p58.pdf","c80517ccc7a4","lembar",1524319],["sheets/p58.webp","1f0fc682c91a","lembar",151950],["sheets/p59.pdf","e668730be623","lembar",1162297],["sheets/p59.webp","cf42e05e624e","lembar",141324],["sheets/p60.pdf","add195464c38","lembar",294975],["sheets/p60.webp","fab637fc3b5d","lembar",123236],["sheets/p61.pdf","a582a9bb3cf7","lembar",251349],["sheets/p61.webp","db4b927aabac","lembar",98532],["sheets/p62.pdf","9434d2d6c6fa","lembar",275575],["sheets/p62.webp","f61d30492f65","lembar",79886],["sheets/p63.pdf","bd1ffc647d55","lembar",12650],["sheets/p63.webp","debb7509f263","lembar",9328],["sheets/p64.pdf","5c88eeb35579","lembar",280902],["sheets/p64.webp","5a4368bcdc7d","lembar",86248],["sheets/p65.pdf","db91a140259b","lembar",208056],["sheets/p65.webp","f4cdcbbcae07","lembar",91404],["sheets/p66.pdf","764e96129408","lembar",240951],["sheets/p66.webp","369fbb1dd2e4","lembar",98898],["sheets/p67.pdf","675362d9abbe","lembar",211341],["sheets/p67.webp","d312e6e72572","lembar",90056],["sheets/p68.pdf","e9a21dc8a509","lembar",222368],["sheets/p68.webp","fb48cfe2b8fd","lembar",88634],["sheets/p69.pdf","96c616420ec0","lembar",224314],["sheets/p69.webp","f431e6e7149e","lembar",89066],["sheets/p70.pdf","eadf607da426","lembar",210105],["sheets/p70.webp","7e02d945781e","lembar",87878],["sheets/p71.pdf","2d9203582cfe","lembar",210101],["sheets/p71.webp","17b0f928f142","lembar",87866],["sheets/p72.pdf","001ab7195b88","lembar",210158],["sheets/p72.webp","51dfd5a878d7","lembar",87912],["sheets/p73.pdf","e591b13bdfbf","lembar",210649],["sheets/p73.webp","be3c8607044f","lembar",88788],["sheets/p74.pdf","c3e1b59659b0","lembar",213082],["sheets/p74.webp","1f002d45cfe7","lembar",93400],["sheets/p75.pdf","adb256ac74df","lembar",283848],["sheets/p75.webp","1085486fed3d","lembar",101706],["sheets/p76.pdf","2d1df9e32c5d","lembar",210233],["sheets/p76.webp","9016fa792281","lembar",88050],["sheets/p77.pdf","38d1fd742d93","lembar",283267],["sheets/p77.webp","3bd1e7724d4a","lembar",104326],["sheets/p78.pdf","603d426adcd3","lembar",218069],["sheets/p78.webp","1d184bd340ab","lembar",90994],["sheets/p79.pdf","ac54e0cbe7e1","lembar",210406],["sheets/p79.webp","a8d82c7da944","lembar",88066],["sheets/p80.pdf","707949394473","lembar",218458],["sheets/p80.webp","2f8b12bed572","lembar",98628],["sheets/p81.pdf","02a1821c401e","lembar",225708],["sheets/p81.webp","e6f4b0d0e1a6","lembar",91672],["sheets/p82.pdf","459baffeb0b3","lembar",215496],["sheets/p82.webp","041ed458bd91","lembar",109890],["sheets/p83.pdf","b93498682ba6","lembar",253952],["sheets/p83.webp","5fd61044503f","lembar",77036],["sheets/p84.pdf","dc621b66e7ef","lembar",103213],["sheets/p84.webp","db4e6f7e701c","lembar",52408],["sheets/p85.pdf","887a95698ea8","lembar",203978],["sheets/p85.webp","ece535379e67","lembar",50522],["sheets/p86.pdf","fa4d2a727673","lembar",201765],["sheets/p86.webp","dd4e4f4d6298","lembar",49734],["sheets/sheets.json","8f68dd7db01a","lembar",52881],["offline.json","db09489c3357","aplikasi",16034]]; // [alamat relatif, rev, kelompok, byte]
const scope = self.registration.scope;
const AWAL = `hh-${new URL(scope).pathname}`;
const CACHE = `${AWAL}${VERSI}`;
const abs = (u) => new URL(u, scope).href;
const REV = new Map(FILES.map(([u, rev]) => [abs(u), rev]));
const key = (url) => `${url}?rev=${REV.get(url)}`;
const INDEX = abs('index.html');
// cache versi lama milik situs ini: berawalan AWAL, atau nama sebelum ada awalan situs (hh-<versi>) yang isinya dari scope ini
async function lamaMilikSitus(k) {
  if (k.startsWith(AWAL)) return k !== CACHE;
  if (!/^hh-[0-9a-f]{12}$/.test(k)) return false;
  const [q] = await (await caches.open(k)).keys();
  return !q || q.url.startsWith(scope);
}

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const lama = [];
    for (const k of await caches.keys()) if (await lamaMilikSitus(k)) lama.push(k);
    // berkas yang isinya sama dipindah dari cache versi lama, tidak diunduh ulang
    for (const url of REV.keys()) {
      if (await cache.match(key(url))) continue;
      for (const nama of lama) {
        const r = await (await caches.open(nama)).match(key(url));
        if (r) { await cache.put(key(url), r); break; }
      }
    }
    // kerangka aplikasi selalu tersimpan; model dan lembar tersimpan saat dibuka atau lewat Unduh semua
    await Promise.all(FILES.filter((f) => f[2] === 'aplikasi').map(async ([u]) => {
      const url = abs(u);
      if (await cache.match(key(url))) return;
      const r = await fetch(url, { cache: 'no-cache' });
      if (!r.ok) throw new Error(`${u}: HTTP ${r.status}`);
      await cache.put(key(url), r);
    }));
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (await lamaMilikSitus(k)) await caches.delete(k);
    await self.clients.claim();
  })());
});

// halaman meminta versi baru dipakai sekarang (tombol Muat ulang)
self.addEventListener('message', (e) => {
  if (e.data?.type === 'pakai-versi-baru') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const u = new URL(req.url);
  if (req.mode === 'navigate') {
    if (u.href.startsWith(scope)) e.respondWith(halaman(req));
    return;
  }
  const url = u.origin + u.pathname;
  if (!REV.has(url)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(key(url));
    if (hit) return hit;
    const r = await fetch(req);
    if (r.status === 200) e.waitUntil(cache.put(key(url), r.clone()));
    return r;
  })());
});

// halaman: dari jaringan supaya selalu versi terbaru; tanpa sinyal (atau lebih dari 5 detik) dari cache
async function halaman(req) {
  try {
    return await Promise.race([fetch(req), new Promise((_, gagal) => setTimeout(() => gagal(new Error('lambat')), 5000))]);
  } catch {
    return (await caches.match(key(INDEX), { cacheName: CACHE })) ?? Response.error();
  }
}
