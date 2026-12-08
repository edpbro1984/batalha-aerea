// Batalha Aérea: funciona como app instalado e abre mesmo sem internet
// Só mexe nos caches que começam com 'batalha-aerea-' e nunca apaga os dos outros jogos.
const C='batalha-aerea-v5',CORE=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()).catch(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('batalha-aerea-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.protocol.startsWith('ws')||u.origin!==location.origin)return;               // LIVE (Euler Stream) e fotos de perfil: sempre direto da rede
  if(r.mode==='navigate'||u.pathname.endsWith('index.html')||u.pathname.endsWith('/')){ // página: rede primeiro (atualizações chegam), cache se cair
    e.respondWith(fetch(r).then(x=>{const cp=x.clone();caches.open(C).then(c=>c.put(r,cp));return x;}).catch(()=>caches.match(r).then(x=>x||caches.match('./index.html'))));return;}
  e.respondWith(caches.match(r).then(x=>x||fetch(r).then(y=>{if(y.ok){const cp=y.clone();caches.open(C).then(c=>c.put(r,cp));}return y;})));});
