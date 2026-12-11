/* Brokn Milk register: lets the page open without Wi-Fi once it has loaded once.
   Network first, so updates arrive when online; falls back to the saved copy offline.
   Only ever fetches this site's own files. */
var CACHE="bm-register-v1";
var FILES=["/","/index.html","/manifest.webmanifest","/icon.svg"];
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener("fetch",function(e){
  var r=e.request;
  var u=new URL(r.url);
  /* Online sync calls (/api/) always go to the network, never the offline copy. */
  if(r.method!=="GET"||u.origin!==self.location.origin||u.pathname.indexOf("/api/")===0)return;
  function saved(){return caches.match(r).then(function(m){return m||(r.mode==="navigate"?caches.match("/"):undefined);});}
  e.respondWith(fetch(r).then(function(res){
    if(res&&res.ok){var copy=res.clone();caches.open(CACHE).then(function(c){c.put(r,copy);});return res;}
    /* Site briefly down or moving (an error page instead of the app): open the saved copy if there is one. */
    if(res&&res.status>=400)return saved().then(function(m){return m||res;});
    return res;
  }).catch(function(){
    return saved().then(function(m){return m||Response.error();});
  }));
});
