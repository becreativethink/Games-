/* ThinkDesk service worker (only for the ThinkDesk portal page; it never touches the other project in this repository).
   It shows push notifications that arrive even when the site is closed, and opens the right portal when one is tapped.
   It does not cache anything, so the site always loads fresh. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
const PAGE = new URL("./mango-rocket-homepage.html", self.location.href).href;
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { title: "ThinkDesk", body: e.data ? e.data.text() : "" }; }
  const icon = d.icon || undefined;
  e.waitUntil(self.registration.showNotification(d.title || "ThinkDesk", {
    body: d.body || "", tag: d.tag || "thinkdesk", renotify: true, icon, badge: icon, vibrate: [120, 60, 120],
    data: { url: PAGE + (d.hash || "") },
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || PAGE;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    for (const c of list) { if (c.url.split("#")[0] === PAGE && "focus" in c) return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
