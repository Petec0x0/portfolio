import { getStore } from "@netlify/blobs";
import { SITES, buildVisit, recordVisit } from "./lib/analytics.js";

// Receives one page view from petec0x0.me or asmlab.petec0x0.me (sent with navigator.sendBeacon).
export default async (req, context) => {
  const origin = req.headers.get("origin") || "";
  const cors = SITES[origin] ? { "Access-Control-Allow-Origin": origin, Vary: "Origin" } : {};

  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: { ...cors, "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Content-Type" },
    });
  }
  if (req.method !== "POST") return new Response(null, { status: 405 });

  const body = (await req.text()).slice(0, 2000);
  const visit = buildVisit({ origin, body, ua: req.headers.get("user-agent") || "", geo: context.geo });
  if (visit) {
    try {
      await recordVisit(getStore("analytics"), visit);
    } catch (err) {
      console.error("analytics: failed to record visit", err);
    }
  }
  return new Response(null, { status: 204, headers: cors });
};

export const config = { path: "/api/hit" };
