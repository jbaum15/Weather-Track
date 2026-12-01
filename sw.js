const CACHE='weather-track-v16';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate' && new URL(e.request.url).origin===self.location.origin){e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return r;}).catch(()=>caches.match(e.request,{cacheName:CACHE}).then(r=>r||Response.error())));}});

self.addEventListener('push',e=>{let d=e.data?.json()||{};e.waitUntil(self.registration.showNotification(d.title||'Weather Track',{body:d.body||'',icon:'./icon-192.png',tag:d.tag||'weather-track'}))});self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow(self.registration.scope))});