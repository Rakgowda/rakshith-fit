// The service worker: keeps a copy of the site on the visitor's phone so the
// pages and calculators open with no internet, for example in a gym basement.
//
// Pages are fetched fresh when online, falling back to the saved copy when
// offline. Files whose names change on every build (scripts, styles, fonts,
// images) are served from the saved copy. The build time below is part of
// the file, so every deploy installs a new worker that saves the new pages
// and throws the old copy away.

export const dynamic = "force-static";

const version = new Date().toISOString();

const worker = `
const CACHE = "rakshith-fit-${version}";
const base = new URL(self.registration.scope).pathname;
// The English pages, plus the Kannada or Hindi ones if the site is open in
// that language. Other pages are saved the first time they're visited.
const LANGS = ["kn", "hi"];
const pagesFor = (prefix) => [base + prefix, base + prefix + "macros/"];
async function pagesToSave() {
  const prefixes = new Set([""]);
  for (const client of await self.clients.matchAll({ type: "window", includeUncontrolled: true })) {
    // Some hosts serve "/kn/", others (like Vercel) "/kn".
    const path = new URL(client.url).pathname.replace(/\\/?$/, "/");
    for (const l of LANGS) if (path.startsWith(base + l + "/")) prefixes.add(l + "/");
  }
  return [...prefixes].flatMap(pagesFor);
}

// Pages may be saved as "/macros/" or "/macros"; treat them the same.
const pageKey = (url) => {
  const u = new URL(url, self.location.href);
  let path = u.pathname;
  if (path.length > base.length && path.endsWith("/")) path = path.slice(0, -1);
  return u.origin + path;
};

// Browsers refuse to open a saved page that came through a redirect (Vercel
// sends "/macros/" to "/macros"), so save a plain copy of those.
const savePage = async (cache, res) => {
  const copy = res.clone();
  await cache.put(
    pageKey(res.url),
    res.redirected ? new Response(await copy.blob(), { status: res.status, headers: res.headers }) : copy,
  );
};

const isAsset = (url) =>
  url.pathname.startsWith(base + "_next/static/") || /\\.(png|jpe?g|webp|avif|svg|ico|woff2?)$/.test(url.pathname);

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      for (const page of await pagesToSave()) {
        try {
          const res = await fetch(page, { cache: "no-cache" });
          if (!res.ok) continue;
          await savePage(cache, res);
          // Save everything the page needs to draw: scripts, styles, images.
          const html = await res.text();
          const urls = new Set();
          for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
            const u = new URL(m[1].replace(/&amp;/g, "&"), res.url);
            if (u.origin === self.location.origin && isAsset(u)) urls.add(u.href);
          }
          // Stylesheets point to more files (fonts) that the page doesn't list.
          for (const css of [...urls].filter((u) => u.endsWith(".css"))) {
            try {
              const text = await (await fetch(css)).text();
              for (const m of text.matchAll(/url\\(["']?([^"')]+)["']?\\)/g)) {
                const u = new URL(m[1], css);
                if (u.origin === self.location.origin && isAsset(u)) urls.add(u.href);
              }
            } catch {}
          }
          await Promise.all([...urls].map((u) => cache.add(u).catch(() => {})));
        } catch {
          // Offline while installing: try again on the next visit.
        }
      }
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(names.filter((n) => n.startsWith("rakshith-fit-") && n !== CACHE).map((n) => caches.delete(n)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith(base)) return;

  if (req.mode === "navigate") {
    // Pages: fresh when online, the saved copy when not.
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        try {
          const res = await fetch(req);
          if (res.ok) event.waitUntil(savePage(cache, res));
          return res;
        } catch {
          return (await cache.match(pageKey(req.url))) || (await cache.match(pageKey(base))) || Response.error();
        }
      })(),
    );
    return;
  }

  if (isAsset(url)) {
    // Build files never change once published: saved copy first.
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        const hit = await cache.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
        return res;
      })(),
    );
    return;
  }

  // Anything else (like page data for in-app navigation): network, then saved copy.
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
        return res;
      } catch {
        return (await cache.match(req, { ignoreSearch: true })) || Response.error();
      }
    })(),
  );
});
`;

export function GET() {
  return new Response(worker, {
    headers: { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "no-cache" },
  });
}
