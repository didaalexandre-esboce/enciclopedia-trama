const CACHE_NAME = 'trama-enciclopedia-v55';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './data/estudo_igreja.js',
  './data/estudo_biblia.js',
  './data/apostolos_resumos.js',
  './data/familia_resumos.js',
  './data/bispos_extras.js',
  './data/igrejas_primitivas.js',
  './data/personagens_resumos_extra.js',
  './data/obras_galeria.js',
  './data/wiki_fotos_todos.js',
  './data/trajetos_vida.js',
  './data/marias_mundo.js',
  './assets/marias/schoenstatt.jpg',
  './data/milagres_contos.js',
  './data/cidades_dossie.js',
  './data/mapas_historicos.js',
  './data/cartas_e_textos.js',
  './data/manuscritos_achados.js',
  './data/biblioteca_trama.js',
  './data/biblioteca_trama.json',
  './data/estudos_futuros.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => { })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request).catch(() => cached))
  );
});
