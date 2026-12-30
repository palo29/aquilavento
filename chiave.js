// la chiave (non la password) resta sul dispositivo, così si scrive una volta sola
const deposito=fai=>new Promise((ok,no)=>{const a=indexedDB.open('aquilavento',1);a.onupgradeneeded=()=>a.result.createObjectStore('k');a.onerror=()=>no(a.error);
  a.onsuccess=()=>{const t=a.result.transaction('k','readwrite'),r=fai(t.objectStore('k'));t.oncomplete=()=>ok(r.result);t.onerror=()=>no(t.error)}});
const leggiChiave=()=>deposito(s=>s.get('k')),salvaChiave=k=>deposito(s=>s.put(k,'k'));
