// Counts a page view with the self-hosted analytics endpoint (netlify/functions/hit.js).
// No cookies or identifiers. Skipped in development and when the visitor asks not to be tracked.
export function trackPageView(endpoint = "/api/hit") {
  if (!import.meta.env.PROD) return;
  if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl) return;
  const body = JSON.stringify({ p: location.pathname, r: document.referrer });
  try {
    if (!navigator.sendBeacon?.(endpoint, body)) {
      fetch(endpoint, { method: "POST", body, keepalive: true, mode: "no-cors" }).catch(() => {});
    }
  } catch {
    /* analytics must never break the page */
  }
}
