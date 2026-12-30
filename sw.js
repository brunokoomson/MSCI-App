self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('Church Connect',{body:'Open Church Connect for your latest updates.',icon:'/Church-Connect/church-connect-192.png'})));
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 e.waitUntil(self.clients.openWindow(new URL('/Church-Connect/community.html#Notifications',self.location.origin).href));
});
