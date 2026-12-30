// serve il gioco da g/ decifrando i file al volo; sul sito esistono solo cifrati
importScripts('chiave.js');
const base=new URL('./',self.location).pathname,pronti=new Map();let mappa=null;
addEventListener('install',()=>skipWaiting());addEventListener('activate',e=>e.waitUntil(clients.claim()));
const apri=async(r,k)=>{const b=await r.arrayBuffer();return crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},k,b.slice(12))};
async function rispondi(richiesta,nome){
  const k=await leggiChiave();if(!k)return Response.redirect(base);
  if(!mappa||nome==='index.html'){mappa=JSON.parse(new TextDecoder().decode(await apri(await fetch(base+'manifest.bin',{cache:'no-store'}),k)));pronti.clear()}
  const voce=mappa[nome];if(!voce)return new Response('',{status:404});
  let dati=pronti.get(nome);
  if(!dati){const cache=await caches.open('gioco'),url=base+'d/'+voce[0];let r=await cache.match(url);
    if(!r){r=await fetch(url);if(!r.ok)return r;await cache.put(url,r.clone())}
    dati=await apri(r,k);if(nome.endsWith('.mp4'))pronti.set(nome,dati)}
  const h={'Content-Type':voce[1],'Accept-Ranges':'bytes'},pezzo=/bytes=(\d+)-(\d*)/.exec(richiesta.headers.get('range')||'');   // i video su iPhone chiedono a pezzi
  if(!pezzo)return new Response(dati,{headers:h});
  const da=+pezzo[1],a=Math.min(pezzo[2]?+pezzo[2]:dati.byteLength-1,dati.byteLength-1);h['Content-Range']=`bytes ${da}-${a}/${dati.byteLength}`;
  return new Response(dati.slice(da,a+1),{status:206,headers:h});
}
addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(u.origin===location.origin&&u.pathname.startsWith(base+'g/'))e.respondWith(rispondi(e.request,u.pathname.slice(base.length+2)||'index.html'))});
