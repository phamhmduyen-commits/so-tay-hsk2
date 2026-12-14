// Mạng trước, mất mạng thì dùng bản đã lưu. Nhờ vậy bài mới thứ Năm tự cập nhật mà vẫn học được khi offline.
const C="hsk2-v1",F=["./","index.html","data.json","hsk2.json","chars.json","lite.json","audio.json","pinyin.js","manifest.webmanifest","icon-192.png","icon-512.png","icon-180.png",0,1,2,3,4,5].map(x=>typeof x==="number"?`audiopack${x}.mp3`:x);
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)).catch(()=>{}))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match("index.html"))))});
