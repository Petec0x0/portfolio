import { getStore } from "@netlify/blobs";
import { loadVisits, safeEqual } from "./lib/analytics.js";
import { dashboardHtml, notFoundHtml } from "./lib/dashboard.js";

// Catch-all for any path that isn't a real file. The stats dashboard lives at a secret
// path (STATS_PATH env var) and its data needs a second secret (STATS_KEY). Every other
// path, including wrong guesses, gets the same plain 404.
const PRIVATE = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
  "Referrer-Policy": "no-referrer",
};

const notFound = () =>
  new Response(notFoundHtml, { status: 404, headers: { "Content-Type": "text/html; charset=utf-8", ...PRIVATE } });

export default async (req) => {
  const secretPath = (process.env.STATS_PATH || "").replace(/^\/+|\/+$/g, "");
  const statsKey = process.env.STATS_KEY || "";
  if (!secretPath || !statsKey) return notFound();

  const path = new URL(req.url).pathname.replace(/\/+$/, "");
  const base = `/${secretPath}`;

  if (path === base && req.method === "GET") {
    return new Response(dashboardHtml(`${base}/data`), {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Security-Policy": "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'",
        ...PRIVATE,
      },
    });
  }

  if (path === `${base}/data` && req.method === "GET") {
    if (!safeEqual(req.headers.get("x-stats-key") || "", statsKey)) {
      return Response.json({ error: "unauthorized" }, { status: 401, headers: PRIVATE });
    }
    const days = Math.min(90, Math.max(1, Number(new URL(req.url).searchParams.get("days")) || 30));
    const visits = await loadVisits(getStore("analytics"), days);
    return Response.json({ visits }, { headers: PRIVATE });
  }

  return notFound();
};

// Static files (the site itself) always win; API routes are handled by their own functions.
export const config = { path: "/*", excludedPath: ["/api/*"], preferStatic: true };
