const ALLOWED_ORIGINS = new Set([
  "https://velikayascarlet.github.io",
  "http://localhost:4000",
  "http://127.0.0.1:4000",
  "http://localhost:8767",
  "http://127.0.0.1:8767",
]);

function corsHeaders(request) {
  const origin = request.headers.get("Origin") || "";
  const allowed = ALLOWED_ORIGINS.has(origin) ? origin : "https://velikayascarlet.github.io";
  return {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function jsonResponse(request, data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...corsHeaders(request),
    },
  });
}

function normalizeSlug(raw) {
  if (typeof raw !== "string") return "";
  let slug = raw.trim();
  if (!slug) return "";
  try {
    slug = decodeURIComponent(slug);
  } catch {
    // Keep raw string if already decoded or malformed
  }
  if (!slug.startsWith("/")) slug = "/" + slug;
  slug = slug.replace(/\/+/g, "/");
  if (slug.length > 240) return "";
  return slug;
}

function currentDayJST() {
  return new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

async function hashIP(ip, salt) {
  const data = new TextEncoder().encode(`${ip}:${salt}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .slice(0, 12)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(request) });
    }

    const url = new URL(request.url);
    if (url.pathname !== "/likes" && url.pathname !== "/") {
      return jsonResponse(request, { error: "Not found" }, 404);
    }

    if (!env.LIKES_KV) {
      return jsonResponse(request, { error: "KV binding missing" }, 500);
    }

    const ip =
      request.headers.get("CF-Connecting-IP") ||
      (request.headers.get("X-Forwarded-For") || "").split(",")[0].trim() ||
      "unknown";
    const day = currentDayJST();
    const ipHash = await hashIP(ip, env.IP_SALT || "velikaya-likes-v1");

    if (request.method === "GET") {
      const slug = normalizeSlug(url.searchParams.get("slug") || "");
      if (!slug) {
        return jsonResponse(request, { error: "Missing slug" }, 400);
      }

      const countKey = `count:${slug}`;
      const lockKey = `daily:${day}:${slug}:${ipHash}`;
      const [rawCount, lock] = await Promise.all([
        env.LIKES_KV.get(countKey),
        env.LIKES_KV.get(lockKey),
      ]);

      return jsonResponse(request, {
        slug,
        count: Number.parseInt(rawCount || "0", 10) || 0,
        likedToday: Boolean(lock),
      });
    }

    if (request.method === "POST") {
      let body = {};
      try {
        body = await request.json();
      } catch {
        return jsonResponse(request, { error: "Invalid JSON" }, 400);
      }

      const slug = normalizeSlug(body.slug || "");
      if (!slug) {
        return jsonResponse(request, { error: "Missing slug" }, 400);
      }

      const countKey = `count:${slug}`;
      const lockKey = `daily:${day}:${slug}:${ipHash}`;
      const [rawCount, lock] = await Promise.all([
        env.LIKES_KV.get(countKey),
        env.LIKES_KV.get(lockKey),
      ]);
      const currentCount = Number.parseInt(rawCount || "0", 10) || 0;

      if (lock) {
        return jsonResponse(request, {
          slug,
          count: currentCount,
          likedToday: true,
          alreadyLiked: true,
        });
      }

      const nextCount = currentCount + 1;
      await Promise.all([
        env.LIKES_KV.put(countKey, String(nextCount)),
        env.LIKES_KV.put(lockKey, "1", { expirationTtl: 90000 }),
      ]);

      return jsonResponse(request, {
        slug,
        count: nextCount,
        likedToday: true,
        alreadyLiked: false,
      });
    }

    return jsonResponse(request, { error: "Method not allowed" }, 405);
  },
};
