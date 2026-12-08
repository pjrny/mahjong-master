const CACHE = 'mahjong-master-v2'; // bump the version whenever any cached file changes
const SHELL = ['./', 'index.html', 'manifest.json', 'css/style.css', 'css/board.css', 'js/app.js', 'js/ui.js', 'js/storage.js', 'js/rng.js', 'js/tiles.js', 'js/symbols.js', 'js/layouts.js', 'js/deal.js', 'js/engine.js', 'js/rulesets.js', 'js/score.js', 'js/render.js', 'js/tile-render.js', 'js/game-screen.js', 'js/results.js', 'js/play.js', 'js/cards.js', 'js/guide.js', 'js/progress.js', 'js/races.js', 'js/achievements.js', 'js/daily.js', 'js/stats.js', 'js/settings.js', 'js/settings-symbols.js', 'js/settings-data.js'];
const ASSETS = [
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/icons/apple-touch-icon.png',
  'assets/icons/favicon.svg',
  'assets/icons/icons.svg',
  'assets/tiles/tiles.svg',
  'assets/tiles/tile-frame.svg',
  'assets/tiles/tile-back.svg',
  'assets/ui/home-hero.svg',
  'assets/ui/mascot-idle.svg',
  'assets/ui/mascot-happy.svg',
  'assets/ui/mascot-thinking.svg',
  'assets/ui/variation-classic.svg',
  'assets/ui/variation-riichi.svg',
  'assets/ui/variation-chinese.svg',
  'assets/ui/variation-american.svg',
  'assets/ui/howto-1.svg',
  'assets/ui/howto-2.svg',
  'assets/ui/howto-3.svg',
  'assets/ui/howto-4.svg',
  'assets/ui/howto-5.svg',
  'assets/ui/empty-no-games.svg',
  'assets/ui/empty-no-daily.svg',
  'assets/ranks/rank-novice.svg',
  'assets/ranks/rank-student.svg',
  'assets/ranks/rank-apprentice.svg',
  'assets/ranks/rank-strategist.svg',
  'assets/ranks/rank-expert.svg',
  'assets/ranks/rank-master.svg',
  'assets/ranks/rank-grandmaster.svg',
  'assets/ranks/rank-legend.svg',
  'assets/ranks/rank-mythic.svg',
  'assets/achievements/ach-first-match.svg',
  'assets/achievements/ach-first-win.svg',
  'assets/achievements/ach-100-matches.svg',
  'assets/achievements/ach-500-matches.svg',
  'assets/achievements/ach-win-under-3min.svg',
  'assets/achievements/ach-win-no-hints.svg',
  'assets/achievements/ach-clear-all-variations.svg',
  'assets/achievements/ach-streak-30.svg',
  'assets/cards/yearly-2026.svg',
  'assets/cards/yearly-2027.svg',
  'assets/cards/yearly-2028.svg',
  'assets/cards/season-spring.svg',
  'assets/cards/season-summer.svg',
  'assets/cards/season-halloween.svg',
  'assets/cards/season-winter.svg',
  'assets/backgrounds/bg-cream.svg',
  'assets/backgrounds/bg-season-spring.svg',
  'assets/backgrounds/bg-season-summer.svg',
  'assets/backgrounds/bg-season-halloween.svg',
  'assets/backgrounds/bg-season-winter.svg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(SHELL.concat(ASSETS)))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(names => Promise.all(
      names.filter(name => name.startsWith('mahjong-master-') && name !== CACHE)
        .map(name => caches.delete(name))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  
  event.respondWith(
    caches.match(event.request).then(response => {
      if (response) return response;
      
      return fetch(event.request).then(networkResponse => {
        if (event.request.destination === 'document') {
          // For navigation requests, cache the response
          caches.open(CACHE).then(cache => cache.put(event.request, networkResponse.clone()));
        }
        return networkResponse;
      }).catch(() => {
        if (event.request.destination === 'document') {
          // If network fails for a navigation request, return cached index.html
          return caches.match('index.html');
        }
        throw new Error('Network failed and no cache fallback');
      });
    })
  );
});
