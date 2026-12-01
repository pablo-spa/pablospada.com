// Generates index.html, es/index.html and de/index.html:  node src/build.mjs
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { email, profiles, taller, ui, modules, steps, timeline, skills, languages, projects } from "./content.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const locales = [
  { code: "en", path: "/", og: "en_US" },
  { code: "es", path: "/es/", og: "es_MX" },
  { code: "de", path: "/de/", og: "de_DE" },
];
// A short fingerprint in the file URL, so visitors never get new HTML with an old stylesheet or script.
const stamp = (f) => createHash("sha1").update(readFileSync(root + f)).digest("hex").slice(0, 8);
const cssV = stamp("styles.css"), jsV = stamp("script.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Position of each module: [scattered x, y, tilt] and [connected x, y], in % of the stage.
const places = [
  [[22, 14, -9], [50, 11]], [[74, 22, 7], [83, 30]], [[30, 43, 5], [83, 70]],
  [[76, 55, -6], [50, 89]], [[20, 76, 8], [17, 70]], [[64, 85, -4], [17, 30]],
];

function render(i) {
  const loc = locales[i];
  const t = (v) => esc(Array.isArray(v) ? v[i] : v);
  const list = (items, f) => items.map(f).join("");
  const cvLink = (cls) => `<a class="button ${cls}" href="/assets/cv/Pablo_Spada_CV_${loc.code === "de" ? "de" : "en"}.pdf" download>${t(ui.cv)}</a>`;

  const block = (b) => {
    switch (b.type) {
      case "tabs": return `<div class="m-tabs">${list(b.x, (v) => `<span>${t(v)}</span>`)}</div>`;
      case "chips": return `<div class="m-chips">${list(b.x, ([v, on]) => `<span${on ? ' class="on"' : ""}>${t(v)}</span>`)}</div>`;
      case "kpis": return `<div class="m-kpis">${list(b.x, ([n, l]) => `<div><b>${t(n)}</b><small>${t(l)}</small></div>`)}</div>`;
      case "rows": return `<div>${list(b.x, ([a, c]) => `<div class="m-row"><span>${t(a)}</span><em>${t(c)}</em></div>`)}</div>`;
      case "chart": return `<div class="m-chart">${list(b.x, (h, n) => `<i style="--h:${h}%;--i:${n}"></i>`)}</div>`;
      case "tiles": return `<div class="m-tiles">${list(b.x, (v) => `<div>${t(v)}</div>`)}</div>`;
      case "letters": return `<div class="m-letters">${[...b.x].map((c, n) => `<span style="--i:${n}">${c}</span>`).join("")}</div>`;
      case "picture": return `<div class="m-picture"></div>`;
      case "map": return `<div class="m-map"><i></i><i></i><i></i><i></i></div>`;
      default: return `<div class="m-${b.type}">${t(b.x)}</div>`;
    }
  };
  const shot = (p) => `<div class="stage"><div class="mock shot${p.phone ? " phone" : ""}"><div class="m-bar"><i></i><i></i><i></i><b>${esc(p.name)}</b></div><img src="${p.shot}" width="${(p.shotSize || [1000, 625])[0]}" height="${(p.shotSize || [1000, 625])[1]}" loading="lazy" alt="${t(ui.shotAlt)} ${esc(p.name)}"></div></div>`;
  const mock = (p) => p.shot ? shot(p) : `<div class="stage" aria-hidden="true"><div class="mock${p.phone ? " phone" : ""}"><div class="m-bar"><i></i><i></i><i></i><b>${esc(p.name)}</b></div><div class="m-screen">${list(p.mock, block)}</div></div></div>`;
  const explain = (p) => `<h4>${t(ui.idea)}</h4><p>${t(p.idea)}</p><h4>${t(ui.does)}</h4><ul class="does">${list(p.does, (d) => `<li>${t(d)}</li>`)}</ul><h4>${t(ui.tech)}</h4><ul class="tech">${list(p.tech, (x) => `<li>${esc(x)}</li>`)}</ul>${p.url ? `<a class="button solid" href="${p.url}">${t(ui.visit)}</a>` : ""}`;
  const head = (p) => `<span class="status">${t(p.status)}</span><h3>${esc(p.name)}</h3><p class="kind">${t(p.kind)}</p>`;

  const featured = (p) => `
      <article class="feature" data-cat="${p.cat.join(" ")}" style="--accent:${p.accent}">
        ${mock(p)}
        <div class="feature-body">${head(p)}${explain(p)}${p.deep ? `<a class="button line deep-link" href="#${p.deep}">${t(ui.deep)}</a>` : ""}</div>
      </article>`;
  const card = (p) => `
      <article class="card" data-cat="${p.cat.join(" ")}" style="--accent:${p.accent}">
        ${mock(p)}
        <div class="card-body">${head(p)}<button type="button" class="button line" data-open="d-${p.id}">${t(ui.details)}<span class="sr"> ${esc(p.name)}</span></button></div>
        <dialog id="d-${p.id}" aria-labelledby="h-${p.id}">
          <div class="sheet">
            ${mock(p)}
            <div class="sheet-body"><button type="button" class="close" data-close>${t(ui.close)}</button><span class="status">${t(p.status)}</span><h3 id="h-${p.id}">${esc(p.name)}</h3><p class="kind">${t(p.kind)}</p>${explain(p)}</div>
          </div>
        </dialog>
      </article>`;

  return `<!doctype html>
<html lang="${loc.code}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#16237a">
  <title>${t(ui.pageTitle)}</title>
  <meta name="description" content="${t(ui.description)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${loc.og}">
  <meta property="og:title" content="${t(ui.pageTitle)}">
  <meta property="og:description" content="${t(ui.description)}">
  <meta property="og:url" content="https://pablospada.com${loc.path}">
  <meta property="og:image" content="https://pablospada.com/assets/pablo-profile.jpg">
  <link rel="canonical" href="https://pablospada.com${loc.path}">
  ${list(locales, (l) => `<link rel="alternate" hreflang="${l.code}" href="https://pablospada.com${l.path}">`)}
  <link rel="alternate" hreflang="x-default" href="https://pablospada.com/">
  <link rel="icon" href="/assets/favicon.svg">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Instrument+Sans:wght@400;500;600&display=swap">
  <link rel="stylesheet" href="/styles.css?v=${cssV}">
  <script>document.documentElement.classList.add("js")</script>
  <script src="/script.js?v=${jsV}" defer></script>
</head>
<body>
  <a class="skip" href="#main">${t(ui.skip)}</a>
  <header class="top">
    <div class="wrap">
      <a class="brand" href="${loc.path}">Pablo Spada</a>
      <nav>${["projects", "how", "background", "contact"].map((id, n) => `<a href="#${id}">${t(ui.nav.map((x) => x[n]))}</a>`).join("")}</nav>
      <div class="langs">${list(locales, (l) => `<a href="${l.path}" lang="${l.code}"${l.code === loc.code ? ' aria-current="page"' : ""}>${l.code.toUpperCase()}</a>`)}</div>
    </div>
  </header>

  <main id="main">
    <section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <h1>${t(ui.heroTitle)}</h1>
          <div class="who"><img src="/assets/pablo-profile.jpg" width="443" height="620" alt="${t(ui.portrait)}"><p>${t(ui.heroText)}</p></div>
          <div class="actions"><a class="button gold" href="#projects">${t(ui.seeProjects)}</a><a class="button ghost" href="mailto:${email}">${t(ui.write)}</a>${cvLink("ghost")}</div>
          <p class="available">${t(ui.available)}</p>
        </div>

        <div class="demo" data-state="after">
          <div class="demo-head">
            <h2>${t(ui.demoTitle)}</h2>
            <div class="switch" role="group">
              <button type="button" data-set="before" aria-pressed="false">${t(ui.before)}</button>
              <button type="button" data-set="after" aria-pressed="true">${t(ui.after)}</button>
            </div>
          </div>
          <div class="board">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${places.map(([, [x, y]], n) => `<path style="--i:${n}" pathLength="1" d="M50 50 L${x} ${y}"/>`).join("")}</svg>
            <div class="hub">${t(ui.oneSystem)}</div>
            ${list(modules, (m, n) => {
              const [[sx, sy, r], [x, y]] = places[n];
              return `<button type="button" class="node" style="--sx:${sx};--sy:${sy};--r:${r}deg;--x:${x};--y:${y};--i:${n}" data-info="${t(m.info)}" aria-pressed="false"><span class="n-name">${t(m.name)}</span><span class="n-file">${esc(m.file)}</span></button>`;
            })}
          </div>
          <p class="demo-text" aria-live="polite" data-before="${t(ui.beforeText)}" data-after="${t(ui.afterText)}">${t(ui.afterText)}</p>
        </div>
      </div>
    </section>

    <section class="block" id="projects">
      <div class="wrap">
        <div class="heading"><h2>${t(ui.projectsTitle)}</h2><p>${t(ui.projectsText)}</p></div>
        <div class="filters" role="group">${ui.filters[i].map((f, n) => `<button type="button" data-filter="${n}" aria-pressed="${n === 0}">${esc(f)}</button>`).join("")}</div>
        <div class="features">${list(projects.filter((p) => p.featured), featured)}</div>
        <div class="cards">${list(projects.filter((p) => !p.featured), card)}</div>
      </div>
    </section>


    <section class="block deep" id="taller">
      <div class="wrap">
        <div class="heading"><h2>${t(taller.title)}</h2><p>${t(taller.intro)}</p></div>
        <ul class="nums">${list(taller.nums, ([n, l]) => `<li><b>${n}</b><span>${t(l)}</span></li>`)}</ul>

        <h3 class="sub">${t(taller.journeyTitle)}</h3>
        <p class="sub-text">${t(taller.journeyText)}</p>
        <div class="journey" style="--accent:#9a5b2e">
          <div class="j-tabs" role="tablist" aria-orientation="vertical">${list(taller.steps, (s, n) => `<button type="button" role="tab" id="j-t${n}" aria-controls="j-p${n}" aria-selected="${n === 0}"><span class="j-n">${n + 1}</span>${t(s.name)}</button>`)}</div>
          <div class="j-panels">${list(taller.steps, (s, n) => `
            <div class="j-panel" role="tabpanel" id="j-p${n}" aria-labelledby="j-t${n}"${n ? " hidden" : ""}>
              <div class="stage" aria-hidden="true"><div class="mock"><div class="m-bar"><i></i><i></i><i></i><b>${t(s.name)}</b></div><div class="m-screen">${list(s.mock, block)}</div></div></div>
              <div class="j-body"><h4>${t(s.name)}</h4><p>${t(s.text)}</p><p class="who-uses"><b>${t(taller.whoLabel)}</b> ${t(s.who)}</p><ul class="tech">${list(s.mods, (m) => `<li>${t(m)}</li>`)}</ul></div>
            </div>`)}</div>
        </div>

        <h3 class="sub more">${t(taller.areasTitle)}</h3>
        <div class="areas">${list(taller.areas, (a) => `<section><h4>${t(a.name)}</h4>${list(a.items, ([n, x]) => `<div class="area-item"><b>${t(n)}</b><p>${t(x)}</p></div>`)}</section>`)}</div>

        <h3 class="sub more">${t(taller.decisionsTitle)}</h3>
        <ul class="decisions">${list(taller.decisions, ([n, x]) => `<li><b>${t(n)}</b><p>${t(x)}</p></li>`)}</ul>
      </div>
    </section>

    <section class="block how" id="how">
      <div class="wrap">
        <div class="heading"><h2>${t(ui.howTitle)}</h2><p>${t(ui.howText)}</p></div>
        <ol class="steps">${list(steps, (s) => `<li><h3>${t(s.title)}</h3><p>${t(s.text)}</p><p class="example">${t(s.example)}</p></li>`)}</ol>
      </div>
    </section>

    <section class="block" id="background">
      <div class="wrap background">
        <div><h2>${t(ui.backgroundTitle)}</h2>
          <ol class="timeline">${list(timeline, (x) => `<li><time>${t(x.when)}</time><h3>${t(x.what)}</h3><p class="where">${esc(x.where)}</p><p>${t(x.text)}</p></li>`)}</ol>
        </div>
        <div class="side"><h2>${t(ui.skillsTitle)}</h2>
          ${list(skills, (g) => `<h3>${t(g.title)}</h3><ul class="tech">${list(g.items, (s) => `<li>${t(s)}</li>`)}</ul>`)}
          <h3>${t(ui.languagesTitle)}</h3>
          <ul class="levels">${list(languages, ([name, level, w]) => `<li><span>${t(name)}</span><span>${t(level)}</span><i style="--w:${w}%"></i></li>`)}</ul>
          <p class="outside">${t(ui.outside)}</p>
        </div>
      </div>
    </section>

    <section class="contact" id="contact">
      <div class="wrap">
        <h2>${t(ui.contactTitle)}</h2>
        <p>${t(ui.contactText)}</p>
        <a class="mail" href="mailto:${email}">${email}</a>
        <div class="actions"><a class="button gold" href="mailto:${email}">${t(ui.write)}</a><button type="button" class="button ghost" data-copy="${email}" data-done="${t(ui.copied)}">${t(ui.copy)}</button>${cvLink("ghost")}${list(profiles, ([name, url]) => `<a class="button ghost" href="${url}" rel="me">${name}</a>`)}</div>
      </div>
    </section>
  </main>
  <footer><div class="wrap"><span>© 2026 Pablo Spada</span><span>Hamburg · Oaxaca</span></div></footer>
</body>
</html>
`;
}

locales.forEach((l, i) => {
  mkdirSync(root + l.path, { recursive: true });
  writeFileSync(root + l.path + "index.html", render(i));
});
console.log("Built", locales.map((l) => l.path).join(" "));
