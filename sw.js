// Réseau d'abord, copie locale en secours : la page s'ouvre même sans réseau à la salle.
var CACHE='ppl-v1';
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(['./','stay-hard.jpg','icon-192.png'])}));
  self.skipWaiting();
});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(function(r){
    if(r&&r.ok&&new URL(e.request.url).origin===location.origin){var copy=r.clone();caches.open(CACHE).then(function(c){c.put(e.request,copy)})}
    return r;
  }).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(m){return m||caches.match('./')})}));
});
