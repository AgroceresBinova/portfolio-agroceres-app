const CACHE_NAME = "portfolio-agroceres-v8";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./logo.png",

  "./agPlus-Cana.pdf",
  "./agPlus-Soja.pdf",
  "./agBTI.pdf",
  "./agEnergia.pdf",
  "./agFiller-Direct.pdf",
  "./agKill.pdf",
  "./agNexmmon-Pro.pdf",
  "./agPlay.pdf",
  "./agPreparo.pdf",
  "./agSky.pdf",
  "./agSolucao-Evolution.pdf",
  "./agTecmmon.pdf",
  "./agUltraBio.pdf",
  "./agVital.pdf",
  "./ArqPlant.pdf",
  "./Kit-Gammon-Controle.pdf",
  "./Kit-Gammon-UP.pdf",

  "./agplus.webp",
  "./agplus_cana.webp",
  "./agplus_soja.webp",
  "./arqplant.webp",
  "./arqplant_linha.webp",
  "./bti_hero.webp",
  "./bti_pack.webp",
  "./energia.webp",
  "./filler.webp",
  "./kill.webp",
  "./kit.webp",
  "./kit_thumb.webp",
  "./kitup.webp",
  "./kitup_fullp.webp",
  "./kitup_linha.webp",
  "./kitup_multit.webp",
  "./nex_hero.webp",
  "./play.webp",
  "./play_cana.webp",
  "./preparo.webp",
  "./sky.webp",
  "./solucao.webp",
  "./tecmmon.webp",
  "./ultrabio.webp",
  "./vital.webp"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );

  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );

  self.clients.claim();
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(event.request)
        .then(response => {
          if (
            response &&
            response.status === 200 &&
            response.type === "basic"
          ) {
            const responseClone = response.clone();

            caches.open(CACHE_NAME).then(cache => {
              cache.put(event.request, responseClone);
            });
          }

          return response;
        })
        .catch(() => {
          return caches.match("./index.html");
        });
    })
  );
});
