// The stats dashboard page. Served only at the secret STATS_PATH; data needs STATS_KEY.
export const dashboardHtml = (dataUrl) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex, nofollow" />
<meta name="referrer" content="no-referrer" />
<title>Visits</title>
<style>
  :root { --bg:#0a0c0f; --surface:#10141a; --raised:#151a21; --line:#1f2630; --ink:#e8ebef; --soft:#b4bcc6; --muted:#7d8794; --accent:#f5a524; }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--bg); color:var(--ink); font:14px/1.5 Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; }
  .mono { font-family: "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace; }
  .wrap { max-width:1100px; margin:0 auto; padding:24px 16px 64px; }
  header { display:flex; flex-wrap:wrap; gap:12px; align-items:center; justify-content:space-between; margin-bottom:24px; }
  h1 { font-size:18px; margin:0; } h1 span { color:var(--accent); }
  h2 { font-size:11px; letter-spacing:.16em; text-transform:uppercase; color:var(--muted); margin:0 0 12px; font-weight:500; }
  select, input, button { background:var(--surface); color:var(--ink); border:1px solid var(--line); border-radius:8px; padding:7px 10px; font:inherit; }
  button { cursor:pointer; } button.primary { background:var(--accent); color:var(--bg); border-color:var(--accent); font-weight:600; }
  .controls { display:flex; gap:8px; flex-wrap:wrap; }
  .grid { display:grid; gap:16px; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); }
  .card { background:var(--surface); border:1px solid var(--line); border-radius:12px; padding:16px; min-width:0; }
  .kpis { display:grid; gap:16px; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); margin-bottom:16px; }
  .kpi b { display:block; font-size:26px; font-weight:600; } .kpi span { color:var(--muted); font-size:12px; }
  .chart { display:flex; align-items:flex-end; gap:3px; height:140px; }
  .chart div { flex:1; background:var(--accent); opacity:.85; border-radius:3px 3px 0 0; min-height:2px; position:relative; }
  .chart div:hover { opacity:1; }
  .axis { display:flex; justify-content:space-between; color:var(--muted); font-size:11px; margin-top:6px; }
  table { width:100%; border-collapse:collapse; }
  td { padding:6px 0; border-top:1px solid var(--line); vertical-align:top; }
  td.n { text-align:right; color:var(--soft); white-space:nowrap; padding-left:12px; }
  .bar { height:3px; background:var(--accent); opacity:.5; border-radius:2px; margin-top:4px; }
  .recent { overflow-x:auto; } .recent table { min-width:720px; } .recent td { padding:8px 10px 8px 0; color:var(--soft); }
  .recent th { text-align:left; font-weight:500; color:var(--muted); font-size:12px; padding:0 10px 8px 0; }
  .tag { font-size:11px; padding:1px 6px; border-radius:999px; border:1px solid var(--line); color:var(--soft); white-space:nowrap; }
  .muted { color:var(--muted); } .err { color:#ff7b72; }
  #login { max-width:360px; margin:18vh auto 0; } #login form { display:flex; flex-direction:column; gap:10px; }
  label.check { display:flex; gap:8px; align-items:center; color:var(--soft); font-size:13px; }
  .full { grid-column:1 / -1; } .section { margin-top:16px; }
</style>
</head>
<body>
<div class="wrap">
  <div id="login" hidden>
    <h1 class="mono"><span>~/</span>visits</h1>
    <p class="muted">Enter your stats key.</p>
    <form id="login-form">
      <input id="key" type="password" autocomplete="current-password" placeholder="Stats key" required />
      <label class="check"><input id="remember" type="checkbox" checked /> Remember on this device</label>
      <button class="primary" type="submit">View stats</button>
      <p id="login-error" class="err" hidden></p>
    </form>
  </div>

  <div id="app" hidden>
    <header>
      <h1 class="mono"><span>~/</span>visits</h1>
      <div class="controls">
        <select id="site">
          <option value="">Both sites</option>
          <option value="petec0x0.me">petec0x0.me</option>
          <option value="asmlab.petec0x0.me">asmlab.petec0x0.me</option>
        </select>
        <select id="days">
          <option value="7">Last 7 days</option>
          <option value="30" selected>Last 30 days</option>
          <option value="90">Last 90 days</option>
        </select>
        <button id="refresh">Refresh</button>
        <button id="logout">Forget key</button>
      </div>
    </header>

    <p id="status" class="muted"></p>
    <div class="kpis" id="kpis"></div>
    <div class="card"><h2>Page views per day</h2><div class="chart" id="chart"></div><div class="axis" id="axis"></div></div>
    <div class="grid section">
      <div class="card"><h2>Top pages</h2><table id="pages"></table></div>
      <div class="card"><h2>Came from</h2><table id="refs"></table></div>
      <div class="card"><h2>Countries</h2><table id="countries"></table></div>
      <div class="card"><h2>Devices</h2><table id="devices"></table></div>
    </div>
    <div class="card section recent"><h2>Recent visits</h2><table id="recent"></table></div>
  </div>
</div>

<script>
const DATA_URL = ${JSON.stringify(dataUrl)};
const $ = (id) => document.getElementById(id);
const store = {
  get() { try { return localStorage.getItem("stats-key") || sessionStorage.getItem("stats-key"); } catch { return null; } },
  set(k, remember) { try { (remember ? localStorage : sessionStorage).setItem("stats-key", k); } catch {} },
  clear() { try { localStorage.removeItem("stats-key"); sessionStorage.removeItem("stats-key"); } catch {} },
};
let key = store.get();
let visits = [];

const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
const flag = (cc) => cc && cc.length === 2 ? String.fromCodePoint(...[...cc.toUpperCase()].map((c) => 127397 + c.charCodeAt(0))) + " " : "";

function count(list, fn) {
  const m = new Map();
  for (const v of list) { const k = fn(v); if (k) m.set(k, (m.get(k) || 0) + 1); }
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}

function table(id, rows, empty = "Nothing yet") {
  const t = $(id); t.replaceChildren();
  if (!rows.length) { const r = t.insertRow(); r.insertCell().append(el("span", empty, "muted")); return; }
  const max = rows[0][1];
  for (const [label, n] of rows.slice(0, 10)) {
    const r = t.insertRow();
    const c = r.insertCell(); c.append(el("div", label));
    const b = el("div", null, "bar"); b.style.width = Math.max(2, (n / max) * 100) + "%"; c.append(b);
    const nc = r.insertCell(); nc.className = "n mono"; nc.textContent = n;
  }
}

function render() {
  const site = $("site").value;
  const days = Number($("days").value);
  const list = site ? visits.filter((v) => v.site === site) : visits;

  const kpis = [
    [list.length, "page views"],
    [list.filter((v) => v.site === "petec0x0.me").length, "on petec0x0.me"],
    [list.filter((v) => v.site === "asmlab.petec0x0.me").length, "on asmlab"],
    [new Set(list.map((v) => v.cc).filter(Boolean)).size, "countries"],
  ];
  $("kpis").replaceChildren(...kpis.map(([n, l]) => { const d = el("div", null, "card kpi"); d.append(el("b", n), el("span", l)); return d; }));

  const byDay = new Map();
  for (let i = days - 1; i >= 0; i--) byDay.set(new Date(Date.now() - i * 864e5).toISOString().slice(0, 10), 0);
  for (const v of list) { const d = v.t.slice(0, 10); if (byDay.has(d)) byDay.set(d, byDay.get(d) + 1); }
  const max = Math.max(1, ...byDay.values());
  $("chart").replaceChildren(...[...byDay].map(([d, n]) => { const b = el("div"); b.style.height = (n / max) * 100 + "%"; b.title = d + ": " + n; return b; }));
  const keys = [...byDay.keys()];
  $("axis").replaceChildren(el("span", keys[0]), el("span", keys[keys.length - 1]));

  table("pages", count(list, (v) => (site ? "" : (v.site === "petec0x0.me" ? "portfolio " : "lab ")) + v.path));
  table("refs", count(list, (v) => v.ref || "Direct / unknown"));
  table("countries", count(list, (v) => v.country && flag(v.cc) + v.country));
  table("devices", count(list, (v) => v.device + " · " + v.os + " · " + v.browser));

  const t = $("recent"); t.replaceChildren();
  const head = t.createTHead().insertRow();
  for (const h of ["When", "Site", "Page", "From", "Where", "Device"]) head.append(el("th", h));
  const fmt = new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" });
  for (const v of list.slice(0, 150)) {
    const r = t.insertRow();
    const when = el("span", fmt.format(new Date(v.t)), "mono"); when.style.whiteSpace = "nowrap";
    r.insertCell().append(when);
    r.insertCell().append(el("span", v.site === "petec0x0.me" ? "portfolio" : "lab", "tag"));
    r.insertCell().textContent = v.path;
    r.insertCell().textContent = v.ref || "—";
    r.insertCell().textContent = [v.city, v.country].filter(Boolean).join(", ") ? flag(v.cc) + [v.city, v.country].filter(Boolean).join(", ") : "—";
    r.insertCell().textContent = v.device + " · " + v.browser;
  }
  if (!list.length) t.insertRow().insertCell().append(el("span", "No visits in this range yet.", "muted"));
}

async function load() {
  $("status").textContent = "Loading…";
  const res = await fetch(DATA_URL + "?days=" + $("days").value, { headers: { "x-stats-key": key }, cache: "no-store" });
  if (res.status === 401) { store.clear(); key = null; showLogin("That key didn't work."); return; }
  if (!res.ok) { $("status").textContent = "Couldn't load stats (" + res.status + ")."; return; }
  visits = (await res.json()).visits || [];
  $("status").textContent = "Updated " + new Date().toLocaleTimeString() + ". Times are in your local time zone.";
  render();
}

function showLogin(msg) {
  $("app").hidden = true; $("login").hidden = false;
  $("login-error").hidden = !msg; $("login-error").textContent = msg || "";
  $("key").focus();
}
function showApp() { $("login").hidden = true; $("app").hidden = false; load(); }

$("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  key = $("key").value.trim();
  store.set(key, $("remember").checked);
  showApp();
});
$("site").addEventListener("change", render);
$("days").addEventListener("change", load);
$("refresh").addEventListener("click", load);
$("logout").addEventListener("click", () => { store.clear(); key = null; showLogin(); });

key ? showApp() : showLogin();
</script>
</body>
</html>`;

export const notFoundHtml = `<!doctype html>
<html lang="en"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Not found</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0a0c0f;color:#b4bcc6;font:15px/1.5 ui-monospace,Menlo,Consolas,monospace}a{color:#f5a524}</style>
</head><body><p>404 · nothing here. <a href="/">Go home</a></p></body></html>`;
