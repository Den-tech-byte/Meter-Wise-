// SmartMeter NG Service Worker
const CACHE_NAME = "smartmeterng-v1";
const STATIC_ASSETS = [
  "/",
  "/index.html",
  "/login.html",
  "/signup.html",
  "/dashboard.html",
  "/usage.html",
  "/services.html",
  "/settings.html",
  "/converter.html",
  "/forgot-password.html",
  "/faq.html",
  "/appliances.html",
  "/monthly.html",
  "/alerts.html",
  "/scheduler.html",
  "/style.css",
  "/script.js",
  "/manifest.json",
];

// Install Service Worker
self.addEventListener("install", (event) => {
  console.log("[SW] Installing Service Worker...");
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("[SW] Caching static assets");
      return cache.addAll(STATIC_ASSETS).catch((err) => {
        console.log(
          "[SW] Cache error (some assets may not be available offline):",
          err,
        );
        // Don't fail the installation if some assets are missing
        return Promise.resolve();
      });
    }),
  );
  self.skipWaiting();
});

// Activate Service Worker
self.addEventListener("activate", (event) => {
  console.log("[SW] Activating Service Worker...");
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log("[SW] Deleting old cache:", cacheName);
            return caches.delete(cacheName);
          }
        }),
      );
    }),
  );
  self.clients.claim();
});

// Fetch Event - Network First Strategy
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== "GET") {
    return;
  }

  // Network first - return cached if offline
  event.respondWith(
    fetch(request)
      .then((response) => {
        // Clone the response
        const clonedResponse = response.clone();

        // Cache successful responses
        if (response.status === 200) {
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, clonedResponse);
          });
        }

        return response;
      })
      .catch(() => {
        // Return cached version if network fails
        return caches.match(request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }

          // Return a fallback for navigation requests
          if (request.mode === "navigate") {
            return caches.match("/index.html");
          }

          // Return error response for other requests
          return new Response("Offline - Content not available", {
            status: 503,
            statusText: "Service Unavailable",
          });
        });
      }),
  );
});

// Handle messages from clients
self.addEventListener("message", (event) => {
  console.log("[SW] Message received:", event.data);

  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
