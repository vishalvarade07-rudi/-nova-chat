self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("fetch",e=>{
  if(e.request.mode==="navigate")e.respondWith(fetch(e.request).catch(()=>new Response("You are offline. Reconnect and reload.")));
});

self.addEventListener("notificationclick",e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{
    const w=l.find(c=>c.url.startsWith(self.registration.scope));
    return w?w.focus():clients.openWindow(self.registration.scope);
  }));
});

self.addEventListener("push",e=>{
  const d=e.data?.json().data;if(!d)return;
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{
    if(l.some(c=>c.focused))return;
    return self.registration.showNotification(d.title,{body:d.body,tag:d.tag,renotify:true,icon:"icon-192.png"});
  }));
});
