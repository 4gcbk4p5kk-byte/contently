/* CONTENTLY — Service Worker Web Push (iPhone PWA, Android & Mac) */
self.addEventListener('install', function () {
    self.skipWaiting();
});

self.addEventListener('activate', function (event) {
    event.waitUntil(self.clients.claim());
});

self.addEventListener('push', function (event) {
    let data = {
        title: 'Contently',
        body: 'Nouvelle notification dans ton écurie 🐴',
        url: './index.html',
        tag: 'contently-push'
    };
    if (event.data) {
        try {
            const parsed = event.data.json();
            if (parsed && typeof parsed === 'object') {
                data = Object.assign(data, parsed);
            }
        } catch (e) {
            try {
                const txt = event.data.text();
                if (txt) data.body = txt;
            } catch (_) {}
        }
    }

    event.waitUntil(
        self.registration.showNotification(data.title || 'Contently', {
            body: data.body || '',
            icon: './icone.png?v=8',
            badge: './icone.png?v=8',
            tag: data.tag || 'contently-push',
            renotify: true,
            data: { url: data.url || './index.html' }
        })
    );
});

self.addEventListener('notificationclick', function (event) {
    event.notification.close();
    const targetUrl = (event.notification.data && event.notification.data.url) || './index.html';
    event.waitUntil(
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (clientList) {
            for (let i = 0; i < clientList.length; i++) {
                const client = clientList[i];
                if (client && 'focus' in client) {
                    return client.focus();
                }
            }
            if (self.clients.openWindow) {
                return self.clients.openWindow(targetUrl);
            }
        })
    );
});
