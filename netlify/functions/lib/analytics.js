// Self-hosted visit analytics for petec0x0.me and asmlab.petec0x0.me.
// Visits are stored in Netlify Blobs: one blob per visit under `v/<YYYY-MM-DD>/`,
// plus a cached roll-up per finished day under `d/<YYYY-MM-DD>` so the dashboard
// stays fast as history grows. No IP addresses or cookies are stored.

export const SITES = {
  "https://petec0x0.me": "petec0x0.me",
  "https://www.petec0x0.me": "petec0x0.me",
  "https://asmlab.petec0x0.me": "asmlab.petec0x0.me",
};

const BOT_RE = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|embedly|pingdom|monitor/i;

export const isBot = (ua = "") => !ua || BOT_RE.test(ua);

export function parseUA(ua = "") {
  const browser =
    /Edg\//.test(ua) ? "Edge" :
    /OPR\/|Opera/.test(ua) ? "Opera" :
    /Firefox\//.test(ua) ? "Firefox" :
    /Chrome\//.test(ua) ? "Chrome" :
    /Safari\//.test(ua) ? "Safari" : "Other";
  const os =
    /Android/.test(ua) ? "Android" :
    /iPhone|iPad|iPod/.test(ua) ? "iOS" :
    /Windows/.test(ua) ? "Windows" :
    /Mac OS X|Macintosh/.test(ua) ? "macOS" :
    /Linux/.test(ua) ? "Linux" : "Other";
  const device = /Mobi|iPhone|Android.+Mobile/.test(ua) ? "Mobile" : /iPad|Tablet|Android/.test(ua) ? "Tablet" : "Desktop";
  return { browser, os, device };
}

// Keep only the referring host, and drop referrals from our own sites.
export function referrerHost(ref) {
  if (!ref || typeof ref !== "string") return "";
  try {
    const host = new URL(ref).hostname.replace(/^www\./, "");
    return host === "petec0x0.me" || host.endsWith(".petec0x0.me") ? "" : host.slice(0, 100);
  } catch {
    return "";
  }
}

export function cleanPath(p) {
  if (typeof p !== "string" || !p.startsWith("/")) return "/";
  return p.split("?")[0].slice(0, 200);
}

export const dayKey = (date) => date.toISOString().slice(0, 10);

export function buildVisit({ origin, body, ua, geo, now = new Date() }) {
  const site = SITES[origin];
  if (!site || isBot(ua)) return null;
  let data = {};
  try {
    data = typeof body === "string" ? JSON.parse(body || "{}") : body || {};
  } catch {
    return null;
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) return null;
  return {
    t: now.toISOString(),
    site,
    path: cleanPath(data.p),
    ref: referrerHost(data.r),
    country: geo?.country?.name || "",
    cc: geo?.country?.code || "",
    city: geo?.city || "",
    ...parseUA(ua),
  };
}

export async function recordVisit(store, visit) {
  const id = `${Date.parse(visit.t)}-${Math.random().toString(36).slice(2, 8)}`;
  await store.setJSON(`v/${visit.t.slice(0, 10)}/${id}`, visit);
}

async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let i = 0;
  const worker = async () => {
    while (i < items.length) {
      const n = i++;
      out[n] = await fn(items[n]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return out;
}

async function readDay(store, day) {
  const { blobs } = await store.list({ prefix: `v/${day}/` });
  const visits = await mapLimit(blobs, 25, (b) => store.get(b.key, { type: "json" }));
  return visits.filter(Boolean);
}

// Days before yesterday are complete, so they're read once and cached as a single roll-up
// blob. Today and yesterday are always read live, which leaves a margin around midnight.
async function visitsForDay(store, day, yesterday) {
  if (day < yesterday) {
    const cached = await store.get(`d/${day}`, { type: "json" });
    if (cached) return cached;
    const visits = await readDay(store, day);
    await store.setJSON(`d/${day}`, visits);
    return visits;
  }
  return readDay(store, day);
}

export async function loadVisits(store, days = 30, now = new Date()) {
  const yesterday = dayKey(new Date(now.getTime() - 86400000));
  const list = Array.from({ length: days }, (_, i) => dayKey(new Date(now.getTime() - i * 86400000)));
  const perDay = await mapLimit(list, 6, (d) => visitsForDay(store, d, yesterday));
  return perDay.flat().sort((a, b) => (a.t < b.t ? 1 : -1));
}

// Constant-time string comparison for the dashboard key.
export function safeEqual(a = "", b = "") {
  if (!a || !b || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
