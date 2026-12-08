// Counts the clicks on the CV, WhatsApp and email buttons of pablospada.com.
// POST /c  saves one click. GET /  shows the numbers (password: the PASSWORD secret).
// Stored per click: time, button, page, country, referring site. No cookies, no IP address.

const SITE = "https://pablospada.com";
const EVENTS = {
  "cv-de": "CV en alemán",
  "cv-en": "CV en inglés",
  "whatsapp": "WhatsApp",
  "email": "Escribir correo",
  "email-copy": "Copiar correo",
};
const BOTS = /bot|crawl|spider|slurp|headless|preview|curl|wget|python/i;
const DAILY_LIMIT = 500; // someone flooding the endpoint cannot fill the database

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/c" && request.method === "POST") return save(request, env);
    if (pathname === "/" && request.method === "GET") return report(request, env);
    return new Response("Not found", { status: 404 });
  },
};

async function save(request, env) {
  const done = new Response(null, { status: 204 });
  if (request.headers.get("Origin") !== SITE) return new Response(null, { status: 403 });
  if (BOTS.test(request.headers.get("User-Agent") || "")) return done;

  let click;
  try {
    click = JSON.parse((await request.text()).slice(0, 2000));
  } catch {
    return done;
  }
  if (!Object.hasOwn(EVENTS, click?.e) || !/^\/[a-z/-]{0,60}$/.test(click.p)) return done;

  let from = "";
  try {
    const host = new URL(click.r).hostname.slice(0, 80);
    if (host !== new URL(SITE).hostname) from = host;
  } catch {}

  await env.DB.prepare(
    `INSERT INTO clicks (event, page, country, source)
     SELECT ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM clicks WHERE at >= date('now')) < ?`
  ).bind(click.e, click.p, request.cf?.country || "", from, DAILY_LIMIT).run();
  return done;
}

async function report(request, env) {
  if (!(await allowed(request, env))) {
    return new Response("Password required", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="Clics", charset="UTF-8"' },
    });
  }

  const q = (sql) => env.DB.prepare(sql).all().then((r) => r.results);
  const [totals, pages, countries, sources, latest] = await Promise.all([
    q(`SELECT event,
         SUM(at >= datetime('now', '-7 days')) AS week,
         SUM(at >= datetime('now', '-30 days')) AS month,
         COUNT(*) AS total FROM clicks GROUP BY event`),
    q(`SELECT page AS name, COUNT(*) AS n FROM clicks GROUP BY page ORDER BY n DESC LIMIT 10`),
    q(`SELECT country AS name, COUNT(*) AS n FROM clicks GROUP BY country ORDER BY n DESC LIMIT 10`),
    q(`SELECT source AS name, COUNT(*) AS n FROM clicks WHERE source != '' GROUP BY source ORDER BY n DESC LIMIT 10`),
    q(`SELECT at, event, page, country, source FROM clicks ORDER BY id DESC LIMIT 30`),
  ]);

  const byEvent = Object.fromEntries(totals.map((r) => [r.event, r]));
  const summary = Object.entries(EVENTS).map(([id, name]) => {
    const r = byEvent[id] || {};
    return [name, r.week || 0, r.month || 0, r.total || 0];
  });
  const when = new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Berlin" });

  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Clics — pablospada.com</title>
<style>
  :root { color-scheme: light dark; }
  body { font: 15px/1.5 system-ui, sans-serif; max-width: 44rem; margin: 0 auto; padding: 2rem 1rem; }
  h1 { font-size: 1.4rem; margin: 0; } h2 { font-size: 1rem; margin: 2rem 0 .4rem; }
  .scroll { overflow-x: auto; }
  table { border-collapse: collapse; width: 100%; font-variant-numeric: tabular-nums; }
  th, td { text-align: left; padding: .35rem .6rem .35rem 0; border-bottom: 1px solid #8884; white-space: nowrap; }
  .n { text-align: right; }
</style></head><body>
<h1>Clics en pablospada.com</h1>
${table("Por botón", ["Botón", "7 días", "30 días", "Total"], summary, [1, 2, 3])}
${table("Desde qué página", ["Página", "Clics"], pages.map((r) => [r.name, r.n]), [1])}
${table("País", ["País", "Clics"], countries.map((r) => [r.name || "—", r.n]), [1])}
${table("Sitio de origen", ["Sitio", "Clics"], sources.map((r) => [r.name, r.n]), [1])}
${table("Últimos 30 (hora de Hamburgo)", ["Cuándo", "Botón", "Página", "País", "Origen"],
    latest.map((r) => [when.format(new Date(r.at.replace(" ", "T") + "Z")), EVENTS[r.event] || r.event, r.page, r.country || "—", r.source || "—"]), [])}
</body></html>`;

  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}

function table(title, head, rows, numeric) {
  const cell = (tag, value, i) => `<${tag}${numeric.includes(i) ? ' class="n"' : ""}>${escape(value)}</${tag}>`;
  const body = rows.length
    ? rows.map((r) => `<tr>${r.map((v, i) => cell("td", v, i)).join("")}</tr>`).join("")
    : `<tr><td colspan="${head.length}">Todavía no hay datos.</td></tr>`;
  return `<h2>${title}</h2><div class="scroll"><table><tr>${head.map((v, i) => cell("th", v, i)).join("")}</tr>${body}</table></div>`;
}

const escape = (v) => String(v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// Basic auth: any user name, the password must match. Compared as hashes in constant time.
async function allowed(request, env) {
  const [scheme, value] = (request.headers.get("Authorization") || "").split(" ");
  if (scheme !== "Basic" || !value || !env.PASSWORD) return false;
  let given;
  try {
    given = atob(value);
  } catch {
    return false;
  }
  given = given.slice(given.indexOf(":") + 1);
  const hash = (s) => crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  const [a, b] = await Promise.all([hash(given), hash(env.PASSWORD)]);
  return crypto.subtle.timingSafeEqual(a, b);
}
