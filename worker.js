/**
 * La Clef des Vignes — reverse proxy Cloudflare Worker
 * Sert le site hébergé sur GitHub Pages via le domaine custom lacleddesvignes.fr
 *
 * Variable d'environnement à définir dans Cloudflare (Worker > Settings > Variables) :
 *   GITHUB_ORIGIN = https://[GITHUB_USER].github.io/[REPO_NAME]
 * (sans slash final)
 */

const CACHE_TTL_SECONDS = 300; // 5 minutes à l'edge

export default {
  async fetch(request, env, ctx) {
    const origin = env.GITHUB_ORIGIN;
    if (!origin) {
      return new Response("GITHUB_ORIGIN non configuré sur ce Worker.", { status: 500 });
    }

    const url = new URL(request.url);
    const targetUrl = origin + url.pathname + url.search;

    const cache = caches.default;
    const cacheKey = new Request(targetUrl, request);

    if (request.method === "GET") {
      const cached = await cache.match(cacheKey);
      if (cached) return cached;
    }

    const originResponse = await fetch(targetUrl, {
      method: request.method,
      headers: request.headers,
      redirect: "follow",
    });

    const response = new Response(originResponse.body, originResponse);
    response.headers.set("Cache-Control", `public, max-age=${CACHE_TTL_SECONDS}`);

    if (request.method === "GET" && originResponse.status === 200) {
      ctx.waitUntil(cache.put(cacheKey, response.clone()));
    }

    return response;
  },
};
