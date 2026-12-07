// Generates index.html, es/index.html and de/index.html:  node src/build.mjs
import { writeFileSync, mkdirSync, readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { email, profiles, taller, ui, modules, steps, timeline, skills, languages, projects } from "./content.mjs";
import { cases, caseUi } from "./cases.mjs";
import { journeyUi, chapters, data, dataTitle, media, search, processes } from "./journey.mjs";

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

const mains = projects.filter((p) => p.main).sort((a, b) => a.main - b.main);

function render(i, project, story) {
  const loc = locales[i];
  const sub = project ? `projects/${project.id}/` : story ? "journey/" : "";
  const path = loc.path + sub;
  const home = project || story ? loc.path : "";
  const t = (v) => esc(Array.isArray(v) ? v[i] : v);
  const list = (items, f) => items.map(f).join("");
  const cvLink = (cls) => `<a class="button ${cls}" href="/assets/cv/Pablo_Spada_CV_${loc.code === "de" ? "de" : "en"}.pdf" download>${t(ui.cv)}</a>`;

  const mark = (p) => {
    const ext = ["svg", "png"].find((e) => existsSync(`${root}assets/logos/p-${p.id}.${e}`));
    return ext ? `<img class="p-logo" src="/assets/logos/p-${p.id}.${ext}" width="28" height="28" alt="">` : "";
  };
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
  const frame = (p, src) => `<div class="mock shot${p.phone ? " phone" : ""}"><div class="m-bar"><i></i><i></i><i></i><b>${esc(p.name)}</b></div><img src="${src}" width="${(p.shotSize || [1280, 800])[0]}" height="${(p.shotSize || [1280, 800])[1]}" loading="lazy" alt="${t(ui.shotAlt)} ${esc(p.name)}"></div>`;
  const shot = (p) => `<div class="stage${p.shot2 ? " pair" : ""}">${frame(p, p.shot)}${p.shot2 ? frame(p, p.shot2) : ""}</div>`;
  const mock = (p) => p.shot ? shot(p) : `<div class="stage" aria-hidden="true"><div class="mock${p.phone ? " phone" : ""}"><div class="m-bar"><i></i><i></i><i></i><b>${esc(p.name)}</b></div><div class="m-screen">${list(p.mock, block)}</div></div></div>`;
  const explain = (p) => `<h4>${t(ui.idea)}</h4><p>${t(p.idea)}</p><h4>${t(ui.does)}</h4><ul class="does">${list(p.does, (d) => `<li>${t(d)}</li>`)}</ul><h4>${t(ui.tech)}</h4><ul class="tech">${list(p.tech, (x) => `<li>${esc(x)}</li>`)}</ul>${p.url ? `<a class="button solid" href="${p.url}">${t(ui.visit)}</a>` : ""}`;
  const head = (p) => `<span class="status">${t(p.status)}</span><h3>${mark(p)}${esc(p.name)}</h3><p class="kind">${t(p.kind)}</p>`;

  const page = (p) => `${loc.path}projects/${p.id}/`;
  const featured = (p) => `
      <article class="feature" data-cat="${p.cat.join(" ")}" style="--accent:${p.accent}">
        <a class="feature-shot" href="${page(p)}" tabindex="-1" aria-hidden="true">${mock(p)}</a>
        <div class="feature-body">${head(p)}<p>${t(p.idea)}</p><ul class="does">${list(p.does.slice(0, 3), (d) => `<li>${t(d)}</li>`)}</ul><div class="row"><a class="button solid" href="${page(p)}">${t(caseUi.open)}<span class="sr"> ${esc(p.name)}</span></a>${p.url ? `<a class="button line" href="${p.url}">${t(ui.visit)}</a>` : ""}</div></div>
      </article>`;
  const card = (p) => `
      <article class="card" data-cat="${p.cat.join(" ")}" style="--accent:${p.accent}">
        ${mock(p)}
        <div class="card-body">${head(p)}<button type="button" class="button line" data-open="d-${p.id}">${t(ui.details)}<span class="sr"> ${esc(p.name)}</span></button></div>
        <dialog id="d-${p.id}" aria-labelledby="h-${p.id}">
          <div class="sheet">
            ${mock(p)}
            <div class="sheet-body"><button type="button" class="close" data-close>${t(ui.close)}</button><span class="status">${t(p.status)}</span><h3 id="h-${p.id}">${mark(p)}${esc(p.name)}</h3><p class="kind">${t(p.kind)}</p>${explain(p)}</div>
          </div>
        </dialog>
      </article>`;

  const caseBody = (p) => {
    const c = cases[p.id];
    const text = (title, x) => `<div class="case-text"><h2>${t(title)}</h2><p>${t(x)}</p></div>`;
    const figure = ([src, caption]) => `<figure><a href="${src}"><img src="${src}" width="${(p.shotSize || [1280, 800])[0]}" height="${(p.shotSize || [1280, 800])[1]}" loading="lazy" alt="${t(caption)}"></a><figcaption>${t(caption)}</figcaption></figure>`;
    const items = (title, x) => `<h2>${t(title)}</h2><ul class="decisions">${list(x, ([n, d]) => `<li><b>${t(n)}</b><p>${t(d)}</p></li>`)}</ul>`;
    const deep = p.id !== "taller" ? "" : `    <section class="block deep" id="taller">
      <div class="wrap">
        <ul class="nums">${list(taller.nums, ([n, l]) => `<li><b>${n}</b><span>${t(l)}</span></li>`)}</ul>

        <h3 class="sub">${t(taller.journeyTitle)}</h3>
        <p class="sub-text">${t(taller.journeyText)}</p>
        <div class="journey" style="--accent:#9a5b2e">
          <div class="j-tabs" role="tablist" aria-orientation="vertical">${list(taller.steps, (s, n) => `<button type="button" role="tab" id="j-t${n}" aria-controls="j-p${n}" aria-selected="${n === 0}"><span class="j-n">${n + 1}</span>${t(s.name)}</button>`)}</div>
          <div class="j-panels">${list(taller.steps, (s, n) => `
            <div class="j-panel" role="tabpanel" id="j-p${n}" aria-labelledby="j-t${n}"${n ? " hidden" : ""}>
              ${s.shot ? `<a class="j-shot" href="${s.shot}"><img src="${s.shot}" width="1280" height="800" loading="lazy" alt="${t(ui.shotAlt)} ${t(s.name)}"></a>` : ""}
              <div class="j-body"><h4>${t(s.name)}</h4><p>${t(s.text)}</p><p class="who-uses"><b>${t(taller.whoLabel)}</b> ${t(s.who)}</p><ul class="tech">${list(s.mods, (m) => `<li>${t(m)}</li>`)}</ul></div>
            </div>`)}</div>
        </div>

        <h3 class="sub more">${t(taller.areasTitle)}</h3>
        <div class="areas">${list(taller.areas, (a) => `<section><h4>${t(a.name)}</h4>${list(a.items, ([n, x]) => `<div class="area-item"><b>${t(n)}</b><p>${t(x)}</p></div>`)}</section>`)}</div>

        <h3 class="sub more">${t(taller.decisionsTitle)}</h3>
        <ul class="decisions">${list(taller.decisions, ([n, x]) => `<li><b>${t(n)}</b><p>${t(x)}</p></li>`)}</ul>
      </div>
    </section>

`;
    return `
    <section class="case-top" style="--accent:${p.accent}">
      <div class="wrap">
        <a class="back" href="${loc.path}#projects">← ${t(caseUi.back)}</a>
        <span class="status">${t(p.status)}</span>
        <h1>${mark(p)}${esc(p.name)}</h1>
        <p class="kind">${t(p.kind)}</p>
        <ul class="tech">${list(p.tech, (x) => `<li>${esc(x)}</li>`)}</ul>
        ${p.url ? `<a class="button solid" href="${p.url}">${t(ui.visit)}</a>` : ""}
      </div>
    </section>
    <section class="block case" style="--accent:${p.accent}">
      <div class="wrap">
        ${text(caseUi.why, c.why)}
        <div class="shots${p.phone ? " phones" : ""}">${list(c.shots, figure)}</div>
        <p class="sample">${t(caseUi.sample)}</p>
        ${c.can ? items(caseUi.can, c.can) : ""}
        ${text(caseUi.role, c.role)}
        ${c.decisions ? items(caseUi.decisions, c.decisions) : ""}
        ${text(caseUi.status, c.status)}
      </div>
    </section>
    ${deep}
    <section class="block case-more">
      <div class="wrap"><h2>${t(caseUi.more)}</h2><div class="row">${list(mains.filter((x) => x !== p), (x) => `<a class="button line" href="${page(x)}">${esc(x.name)}</a>`)}</div></div>
    </section>`;
  };

  const ref = (id) => {
    const p = projects.find((x) => x.id === id);
    const href = p.main ? page(p) : p.url;
    return href ? `<li><a href="${href}">${mark(p)}${esc(p.name)}</a></li>` : `<li>${mark(p)}${esc(p.name)}</li>`;
  };
  const max = Math.max(...search.weeks.map((w) => w[1]));
  const num = (v) => v.toLocaleString(["en-US", "es-MX", "de-DE"][i]);
  const chartBlock = () => `<figure class="search">
              <figcaption>${t(search.title)}</figcaption>
              <ul class="stats">${list(search.stats, ([a, z, l]) => `<li><b>${t(a)} → ${t(z)}</b><span>${t(l)}</span></li>`)}</ul>
              <ol class="bars">${list(search.weeks, ([d, v], n) => `<li${n >= search.newFrom ? ' class="new"' : ""} style="--h:${Math.round((v / max) * 100)}%" title="${d}: ${num(v)}"><i></i>${n === 5 || n >= search.newFrom ? `<b aria-hidden="true">${num(v)}</b>` : ""}<span class="sr">${d}: ${num(v)}</span></li>`)}</ol>
              <div class="bars-axis"><span>${search.weeks[0][0]}</span><span>${search.weeks.at(-1)[0]}</span></div>
              <p class="key"><span>${t(search.before)}</span><span class="new">${t(search.after)}</span></p>
              <p class="sample">${t(search.note)}</p>
            </figure>`;
  const processTable = () => `<div class="process">
              <h3>${t(processes.title)}</h3>
              <ul class="stats">${list(processes.results, ([n, l]) => `<li><b>${t(n)}</b><span>${t(l)}</span></li>`)}</ul>
              <table><thead><tr>${list(processes.head, (h) => `<th scope="col">${t(h)}</th>`)}</tr></thead>
              <tbody>${list(processes.rows, ([name, then, now]) => `<tr><th scope="row">${t(name)}</th><td data-label="${t(processes.head[1])}">${t(then)}</td><td data-label="${t(processes.head[2])}">${t(now)}</td></tr>`)}</tbody></table>
              <p class="sample">${t(processes.note)}</p>
            </div>`;
  const logos = (x) => x ? `<ul class="logos">${list(x, ([id, name]) => `<li><img src="/assets/logos/${id}.svg" width="28" height="28" alt="">${esc(name)}</li>`)}</ul>` : "";
  const pictures = (x) => x ? `<div class="path-shots${x[0][2] ? " phones" : x.length === 2 || x.length === 4 ? " two" : ""}">${list(x, ([src, caption, size = [1280, 800]]) => `<figure><a href="${src}"><img src="${src}" width="${size[0]}" height="${size[1]}" loading="lazy" alt="${t(caption)}"></a><figcaption>${t(caption)}</figcaption></figure>`)}</div>` : "";
  const thumb = (m) => m.shots ? `<div class="thumb${m.shots[0][2] ? " tall" : ""}">${list(m.shots[0][2] ? m.shots : [m.shots[m.cover || 0]], ([src]) => `<img src="${src}" loading="lazy" alt="">`)}</div>` : `<div class="thumb marks">${list(m.logos, ([id]) => `<img src="/assets/logos/${id}.svg" width="40" height="40" alt="">`)}</div>`;
  const storyBody = () => `
    <section class="case-top" style="--accent:#16237a">
      <div class="wrap">
        <h1>${t(journeyUi.title)}</h1>
        <p class="kind">${t(journeyUi.intro)}</p>
      </div>
    </section>
    <section class="block">
      <div class="wrap">
        <ol class="path">${list(chapters, (c, n) => `
          <li id="e${n + 1}">
            <h2>${t(c.title)}</h2>
            <p>${t(c.text)}</p>
            ${data[n] ? `<div class="stored"><img src="/assets/logos/${data[n][0]}.svg" width="28" height="28" alt=""><div><b>${t(dataTitle)}: ${t(data[n][1])}</b><p>${t(data[n][2])}</p></div></div>` : ""}
            ${logos(media[n].logos)}
            ${pictures(media[n].shots)}
            ${n === search.stage ? chartBlock() : ""}
            ${n === processes.stage ? processTable() : ""}
            <h3>${t(journeyUi.learned)}</h3>
            <ul class="tech">${list(c.learned, (x) => `<li>${t(x)}</li>`)}</ul>
            ${c.links ? `<div class="path-links"><span>${t(journeyUi.built)}</span><ul>${list(c.links, ref)}</ul></div>` : ""}
          </li>`)}</ol>
      </div>
    </section>`;

  const title = project ? `${esc(project.name)} — Pablo Spada` : story ? `${t(journeyUi.title)} — Pablo Spada` : t(ui.pageTitle);
  const description = t(project ? project.kind : story ? journeyUi.intro : ui.description);

  return `<!doctype html>
<html lang="${loc.code}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#16237a">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${loc.og}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="https://pablospada.com${path}">
  <meta property="og:image" content="https://pablospada.com${project ? project.shot : "/assets/pablo-profile.jpg"}">
  <link rel="canonical" href="https://pablospada.com${path}">
  ${list(locales, (l) => `<link rel="alternate" hreflang="${l.code}" href="https://pablospada.com${l.path}${sub}">`)}
  <link rel="alternate" hreflang="x-default" href="https://pablospada.com/${sub}">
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
      <nav><a href="${loc.path}journey/"${story ? ' aria-current="page"' : ""}>${t(journeyUi.nav)}</a>${["projects", "how", "background", "contact"].map((id, n) => `<a href="${home}#${id}">${t(ui.nav.map((x) => x[n]))}</a>`).join("")}</nav>
      <div class="langs">${list(locales, (l) => `<a href="${l.path}${sub}" lang="${l.code}"${l.code === loc.code ? ' aria-current="page"' : ""}>${l.code.toUpperCase()}</a>`)}</div>
    </div>
  </header>

  <main id="main">${project ? caseBody(project) : story ? storyBody() : `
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

    <section class="block teaser" id="path">
      <div class="wrap">
        <div class="heading"><h2>${t(journeyUi.title)}</h2><p>${t(journeyUi.intro)}</p></div>
        <ol class="stages">${list(chapters, (c, n) => `<li><a href="${loc.path}journey/#e${n + 1}">${thumb(media[n])}<span>${t(c.short)}</span></a></li>`)}</ol>
        <a class="button solid" href="${loc.path}journey/">${t(journeyUi.read)}</a>
      </div>
    </section>

    <section class="block" id="projects">
      <div class="wrap">
        <div class="heading"><h2>${t(ui.projectsTitle)}</h2><p>${t(ui.projectsText)}</p></div>
        <div class="filters" role="group">${ui.filters[i].map((f, n) => `<button type="button" data-filter="${n}" aria-pressed="${n === 0}">${esc(f)}</button>`).join("")}</div>
        <div class="features">${list(mains, featured)}</div>
        <div class="cards">${list(projects.filter((p) => !p.main), card)}</div>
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

`}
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
  const write = (sub, html) => {
    const dir = root + l.path.slice(1) + sub;
    mkdirSync(dir, { recursive: true });
    writeFileSync(dir + "index.html", html);
  };
  write("", render(i));
  write("journey/", render(i, null, true));
  for (const project of mains) write(`projects/${project.id}/`, render(i, project));
});
console.log("Built", locales.map((l) => l.path).join(" "), "+ journey +", mains.map((p) => p.id).join(", "));
