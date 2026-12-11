// Generates every page in English, Spanish and German:  node src/build.mjs
import { writeFileSync, mkdirSync, readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { email, whatsapp, profiles, taller, ui, steps, timeline, skills, homeSkills, homeTools, languages, projects } from "./content.mjs";
import { cases, caseUi } from "./cases.mjs";
import { demoUi, scenarios, pieceIcons } from "./demo.mjs";
import { journeyUi, chapters, data, dataTitle, media, search, leads, program, ai, compares } from "./journey.mjs";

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

// Form and gauge, for the steps of the enquiry flow that have no logo.
const stepIcons = {
  form: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  score: '<path d="M4 17a8 8 0 1116 0M12 17l4-5"/>',
};
const topicIcons = {
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',
  cycle: '<path d="M20 11a8 8 0 00-14-4L4 9M4 4v5h5M4 13a8 8 0 0014 4l2-2M20 20v-5h-5"/>',
  database: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  network: '<circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="12" r="2"/><path d="M7 7l10 4M7 17l10-4"/>',
  agent: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4M9 13h.01M15 13h.01M9 16h6"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4"/>',
  flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
};
const mains = projects.filter((p) => p.main).sort((a, b) => a.main - b.main);

// view: "" (home), "projects", "journey" or "about". A project renders its own page.
function render(i, view, project) {
  const loc = locales[i];
  const sub = project ? `projects/${project.id}/` : view ? `${view}/` : "";
  const path = loc.path + sub;
  const t = (v) => esc(Array.isArray(v) ? v[i] : v);
  const list = (items, f) => items.map(f).join("");
  const cvLink = (cls) => `<a class="button ${cls}" href="/assets/cv/Pablo_Spada_CV_${loc.code === "de" ? "de" : "en"}.pdf" download data-count="cv-${loc.code === "de" ? "de" : "en"}">${t(ui.cv)}</a>`;

  const waLink = (cls) => whatsapp ? `<a class="button ${cls}" href="https://wa.me/${whatsapp}" data-count="whatsapp">WhatsApp</a>` : "";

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
  const combo = (p) => `<div class="stage combo">${frame({ ...p, phone: false, shotSize: null }, p.landing)}<div class="peek${p.phone ? " phone" : ""}"><img src="${p.shot}" width="${(p.shotSize || [1280, 800])[0]}" height="${(p.shotSize || [1280, 800])[1]}" loading="lazy" alt="${t(ui.shotAlt)} ${esc(p.name)}"></div></div>`;
  const mock = (p) => p.landing ? combo(p) : p.shot ? shot(p) : `<div class="stage" aria-hidden="true"><div class="mock${p.phone ? " phone" : ""}"><div class="m-bar"><i></i><i></i><i></i><b>${esc(p.name)}</b></div><div class="m-screen">${list(p.mock, block)}</div></div></div>`;
  const explain = (p) => `<h4>${t(ui.idea)}</h4><p>${t(p.idea)}</p><h4>${t(ui.does)}</h4><ul class="does">${list(p.does, (d) => `<li>${t(d)}</li>`)}</ul><h4>${t(ui.tech)}</h4><ul class="tech">${list(p.tech, (x) => `<li>${esc(x)}</li>`)}</ul>${p.main || p.casePage || p.url ? `<div class="project-actions">${p.main || p.casePage ? `<a class="button line" href="${page(p)}">${t(caseUi.open)}</a>` : ""}${p.url ? `<a class="button solid" href="${p.url}">${t(ui.visit)}</a>` : ""}</div>` : ""}`;
  const head = (p) => `<span class="status">${t(p.status)}</span><h3>${mark(p)}${esc(p.name)}</h3><p class="kind">${t(p.kind)}</p>`;

  const page = (p) => `${loc.path}projects/${p.id}/`;
  const featured = (p) => `
      <article class="feature" style="--accent:${p.accent}">
        <a class="feature-shot" href="${page(p)}" tabindex="-1" aria-hidden="true">${mock(p)}</a>
        <div class="feature-body">${head(p)}<p>${t(p.idea)}</p><ul class="does">${list(p.does.slice(0, 3), (d) => `<li>${t(d)}</li>`)}</ul><div class="row"><a class="button solid" href="${page(p)}">${t(caseUi.open)}<span class="sr"> ${esc(p.name)}</span></a>${p.url ? `<a class="button line" href="${p.url}">${t(ui.visit)}</a>` : ""}</div></div>
      </article>`;
  const card = (p) => `
      <article class="card" style="--accent:${p.accent}">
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
    const figure = ([src, caption, size]) => { const [width, height] = size || p.shotSize || [1280, 800]; return `<figure>${p.url ? `<a class="go" href="${p.url}">` : ""}<img src="${src}" width="${width}" height="${height}" loading="lazy" alt="${t(caption)}">${p.url ? "</a>" : ""}<figcaption>${t(caption)}${p.url ? " ↗" : ""}</figcaption></figure>`; };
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
              ${s.shot ? `<div class="j-shot"><img src="${s.shot}" width="1280" height="800" loading="lazy" alt="${t(ui.shotAlt)} ${t(s.name)}"></div>` : ""}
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
        <a class="back" href="${loc.path}projects/">← ${t(caseUi.back)}</a>
        <span class="status">${t(p.status)}</span>
        <h1>${mark(p)}${esc(p.name)}</h1>
        <p class="kind">${t(p.kind)}</p>
        <ul class="tech">${list(p.tech, (x) => `<li>${esc(x)}</li>`)}</ul>
        ${p.url ? `<a class="button solid" href="${p.url}">${t(ui.visit)}</a>` : ""}
      </div>
    </section>
    <section class="block case" style="--accent:${p.accent}">
      <div class="wrap">
        ${text(caseUi.why, c.why)}${c.metrics ? `<div class="case-metrics"><ul>${list(c.metrics, ([value, label]) => `<li><b>${t(value)}</b><span>${t(label)}</span></li>`)}</ul><p>${t(c.metricsNote)}</p></div>` : ""}
        <div class="shots${(p.galleryPhone ?? p.phone) ? " phones" : ""}">${list(c.shots, figure)}</div>
        <p class="sample">${t(c.sample || caseUi.sample)}</p>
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
    const href = p.main || p.casePage ? page(p) : p.url;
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
  const flow = (x) => `<div class="flow">
              <h3>${t(x.title)}</h3>
              <ol>${list(x.steps, ([id, name, text]) => { const art = stepIcons[id] || topicIcons[id]; return `<li>${art ? `<svg viewBox="0 0 24 24" aria-hidden="true">${art}</svg>` : `<img src="/assets/logos/${id}.svg" width="40" height="40" alt="">`}<b>${t(name)}</b><span>${t(text)}</span></li>`; })}</ol>
              ${x.result ? `<p>${t(x.result)}</p>` : ""}
            </div>`;
  const aiBlock = () => `<ul class="ai-tools">${list(ai.tools, ([id, name, use]) => `<li><img src="/assets/logos/${id}.svg" width="40" height="40" alt=""><b>${name}</b><span>${t(use)}</span></li>`)}</ul>
            ${flow(ai.flow)}
            <div class="ai-skills">
              <h3>${t(ai.skillsTitle)}</h3>
              <div>${list(ai.skills, ([title, items]) => `<section><h4>${t(title)}</h4><ul>${list(items, ([name, use]) => `<li><code>${name}</code><span>${t(use)}</span></li>`)}</ul></section>`)}</div>
            </div>`;
  const programGrid = () => `<div class="program">
              <h3>${t(program.title)}</h3>
              <ul>${list(program.topics, ([id, name]) => `<li><svg viewBox="0 0 24 24" aria-hidden="true">${topicIcons[id]}</svg>${t(name)}</li>`)}</ul>
              <p><a href="${program.url}">neuefische.de</a></p>
            </div>`;
  const compare = ([before, after]) => `<figure class="compare" style="--cut:50%">
              <div class="compare-box">
                <img src="${after[0]}" width="1280" height="800" loading="lazy" alt="${t(after[1])}">
                <img class="top-img" src="${before[0]}" width="1280" height="800" loading="lazy" alt="${t(before[1])}">
                <span class="tag left">${t(ui.before)}</span><span class="tag right">${t(ui.after)}</span>
                <span class="handle" aria-hidden="true"></span>
                <input type="range" min="0" max="100" value="50" aria-label="${t(ui.before)} / ${t(ui.after)}">
              </div>
              <figcaption><span>${t(before[1])}</span><span>${target(after[0]) ? `<a href="${target(after[0])}">${t(after[1])} ↗</a>` : t(after[1])}</span></figcaption>
            </figure>`;
  // Where a picture leads: the app or site it shows. Pictures with nowhere to go are not links.
  const target = (src) => {
    const name = src.split("/").pop().replace(".jpg", "");
    const id = { "asolea-calculadora": "asolea", "camino-web-despues": "huayapam", "camino-consulta": "huayapam" }[name] || name;
    const p = projects.find((x) => x.id === id);
    return p ? p.url || (p.main ? page(p) : "") : "";
  };
  const linked = (href, html) => href ? `<a class="go" href="${href}">${html}</a>` : html;
  const logos = (x) => x ? `<ul class="logos">${list(x, ([id, name]) => `<li><img src="/assets/logos/${id}.svg" width="28" height="28" alt="">${esc(name)}</li>`)}</ul>` : "";
  const pictures = (x) => x?.length ? `<div class="path-shots${x[0][2] ? " phones" : x.length === 2 || x.length === 4 ? " two" : ""}">${list(x, ([src, caption, size = [1280, 800]]) => `<figure>${linked(target(src), `<img src="${src}" width="${size[0]}" height="${size[1]}" loading="lazy" alt="${t(caption)}">`)}<figcaption>${t(caption)}${target(src) ? " ↗" : ""}</figcaption></figure>`)}</div>` : "";
  const thumb = (m) => m.shots ? `<div class="thumb${m.shots[0][2] ? " tall" : ""}">${list(m.shots[0][2] ? m.shots : [m.shots[m.cover || 0]], ([src]) => `<img src="${src}" loading="lazy" alt="">`)}</div>` : `<div class="thumb marks">${list(m.logos, ([id]) => `<img src="/assets/logos/${id}.svg" width="40" height="40" alt="">`)}</div>`;
  const storyBody = () => `
    <section class="case-top" style="--accent:var(--cobalt)">
      <div class="wrap">
        <h1>${t(journeyUi.title)}</h1>
        <p class="kind">${t(journeyUi.intro)}</p>
        <ol class="jump">${list(chapters, (c, n) => `<li><a href="#e${n + 1}">${n + 1}. ${t(c.short)}</a></li>`)}</ol>
      </div>
    </section>
    <section class="block">
      <div class="wrap">
        <ol class="path">${list(chapters, (c, n) => `
          <li id="e${n + 1}">
            <h2>${t(c.title)}</h2>
            <p>${t(c.text)}</p>
            ${data[n] ? `<div class="stored"><img src="/assets/logos/${data[n][0]}.svg" width="28" height="28" alt=""><div><b>${t(dataTitle)}: ${t(data[n][1])}</b><p>${t(data[n][2])}</p></div></div>` : ""}
            ${n === leads.stage ? flow(leads) : ""}
            ${n === ai.stage ? aiBlock() : ""}
            ${n === program.stage ? programGrid() : ""}
            ${n === ai.stage ? "" : logos(media[n].logos)}
            ${compares[n] ? compare(compares[n]) : ""}
            ${pictures(media[n].shots?.filter(([src]) => !compares[n]?.some((c) => c[0] === src)))}
            ${n === search.stage ? chartBlock() : ""}
            <h3>${t(n === program.stage ? program.now : journeyUi.learned)}</h3>
            <ul class="tech">${list(c.learned, (x) => `<li>${t(x)}</li>`)}</ul>
            ${c.links ? `<div class="path-links"><span>${t(journeyUi.built)}</span><ul>${list(c.links, ref)}</ul></div>` : ""}
          </li>`)}</ol>
      </div>
    </section>`;

  const pageTop = (title, text, extra = "") => `
    <section class="case-top" style="--accent:var(--cobalt)">
      <div class="wrap">
        <h1>${t(title)}</h1>
        <p class="kind">${t(text)}</p>${extra}
      </div>
    </section>`;

  // The first scenario is written in the page, already "after", so it reads well without JavaScript.
  const demo = () => {
    const data = {
      play: demoUi.play[i], pause: demoUi.pause[i],
      view: { overview: demoUi.overview[i], dataOverview: demoUi.dataOverview[i], illustrative: demoUi.illustrative[i], grouped: demoUi.grouped[i], groupedItems: demoUi.groupedItems[i], hours: demoUi.hours[i], progress: demoUi.progress[i], planned: demoUi.planned[i], actual: demoUi.actual[i], phases: demoUi.phases.map((p) => p[i]), dataSummary: demoUi.dataSummary[i], dataFields: demoUi.dataFields[i], distribution: demoUi.distribution[i], timeSeries: demoUi.timeSeries[i], dataCategories: demoUi.dataCategories.map((x) => x[i]), dataPeriods: demoUi.dataPeriods.map((x) => x[i]) },
      scenarios: scenarios.map((s) => ({ layout: s.layout, vertical: !!s.vertical, caption: s.caption[i], flowLabels: s.flowLabels ? s.flowLabels.map((label) => label[i]) : [], hub: s.hub ? s.hub[i] : "", before: s.before[i], after: s.after[i], badge: s.badge[i], logos: s.logos,
        pieces: s.pieces.map(([icon, loose, name, info]) => [pieceIcons[icon], Array.isArray(loose) ? loose[i] : loose, Array.isArray(name) ? name[i] : name, info[i]]) })),
    };
    const first = data.scenarios[0];
    return `<div class="demo" data-state="after" data-scene="0" data-layout="${esc(first.layout)}">
          <div class="demo-head">
            <h2>${t(demoUi.title)}</h2>
            <div class="switch" role="group">
              <button type="button" data-set="before" aria-pressed="false">${t(ui.before)}</button>
              <button type="button" data-set="after" aria-pressed="true">${t(ui.after)}</button>
            </div>
          </div>
          <div class="demo-tabs" role="group">${list(scenarios, (s, n) => `<button type="button" data-scene="${n}" aria-pressed="${n === 0}"><span>${t(s.tab)}</span><i></i></button>`)}</div>
          <p class="demo-caption">${esc(first.caption)}</p>
          <div class="board">
            <div class="win"><span></span><span></span><span></span></div>
            <svg class="wires" aria-hidden="true"></svg>
            <div class="pulses" aria-hidden="true"></div>
            <div class="hub">${esc(first.hub)}</div>
            <figure class="site-preview" aria-hidden="true"><div class="site-browser"><span></span><span></span><span></span><b>asolea.app</b></div><img src="/assets/shots/asolea-landing.jpg" width="1280" height="800" alt="Asolea solar website: a clear path to upload an electricity bill"></figure>
            <section class="insights-panel" aria-label="${esc(data.view.illustrative)}" aria-hidden="false">
              <div class="operations-dashboard">
                <div class="insights-head"><b>${esc(data.view.overview)}</b><span>${esc(data.view.illustrative)}</span></div>
                <p class="insight-summary"><b>${esc(data.view.grouped)}</b><span>${esc(data.view.groupedItems)}</span></p>
                <div class="insight-chart">
                  <div class="chart-title">${esc(data.view.hours)}</div>
                  <div class="chart-legend"><span>${esc(data.view.planned)}</span><span>${esc(data.view.actual)}</span></div>
                  <div class="chart-rows">${data.view.phases.map((phase, n) => `<div class="chart-row" style="--i:${n};--p:${[.78, .64, .86, .56][n]};--a:${[.62, .72, .58, .48][n]}"><small>${esc(phase)}</small><span><i class="planned"></i><i class="actual"></i></span></div>`).join("")}</div>
                </div>
                <div class="trend-chart">
                  <div class="chart-title">${esc(data.view.progress)}</div>
                  <svg viewBox="0 0 220 52" role="img" aria-label="${esc(data.view.progress)} · ${esc(data.view.illustrative)}">
                    <path class="trend-grid" d="M4 10H216 M4 27H216 M4 44H216"/>
                    <path class="trend-line planned" pathLength="1" d="M5 43 C34 41 45 37 69 32 S106 23 128 19 S178 9 215 5"/>
                    <path class="trend-line actual" pathLength="1" d="M5 44 C31 43 48 41 69 38 S106 33 128 29 S179 20 215 13"/>
                  </svg>
                  <div class="trend-axis"><span>${esc(data.view.phases[0])}</span><span>${esc(data.view.phases[1])}</span><span>${esc(data.view.phases[3])}</span></div>
                </div>
              </div>
              <div class="data-dashboard">
                <div class="insights-head"><b>${esc(data.view.dataOverview)}</b><span>${esc(data.view.illustrative)}</span></div>
                <p class="insight-summary"><b>${esc(data.view.dataSummary)}</b><span>${esc(data.view.dataFields)}</span></p>
                <div class="data-distribution">
                  <div class="chart-title">${esc(data.view.distribution)}</div>
                  <div class="data-columns">${[.68, .84, .48, .73].map((h, n) => `<span><i style="--h:${h};--i:${n}"></i></span>`).join("")}</div>
                  <div class="data-labels">${data.view.dataCategories.map((label) => `<span>${esc(label)}</span>`).join("")}</div>
                </div>
                <div class="trend-chart data-time-chart">
                  <div class="chart-title">${esc(data.view.timeSeries)}</div>
                  <svg viewBox="0 0 220 52" role="img" aria-label="${esc(data.view.timeSeries)} · ${esc(data.view.illustrative)}">
                    <path class="trend-grid" d="M4 10H216 M4 27H216 M4 44H216"/>
                    <path class="data-trend-line" pathLength="1" d="M5 40 C25 39 35 35 53 36 S82 40 104 30 S135 26 151 20 S185 24 215 7"/>
                  </svg>
                  <div class="trend-axis">${data.view.dataPeriods.map((period) => `<span>${esc(period)}</span>`).join("")}</div>
                </div>
              </div>
            </section>
            ${list(first.pieces, ([icon, loose, name, info], n) => `<button type="button" class="node" style="--i:${n}" data-info="${esc(info)}" data-step="${n}" aria-label="${esc(name)}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg><span class="n-name">${esc(name)}</span><span class="n-file">${esc(loose)}</span></button>`)}
          </div>
          <p class="demo-badge">${esc(first.badge)}</p>
          <p class="demo-text" aria-live="polite">${esc(first.after)}</p>
          <div class="demo-foot"><ul class="demo-logos">${list(first.logos, (id) => `<li><img src="/assets/logos/${id}.svg" width="22" height="22" alt="${id}"></li>`)}</ul><button type="button" class="demo-play">${t(demoUi.pause)}</button></div>
          <script type="application/json" class="demo-data">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>
        </div>`;
  };

  const method = () => `<ol class="method">${list(steps, (s, n) => `
          <li>
            <div class="m-text">
              <h3><span class="m-n">${n + 1}</span>${t(s.title)}</h3>
              <p class="m-lead">${t(s.text)}</p>
              <ul class="m-does">${list(s.does, (d) => `<li>${t(d)}</li>`)}</ul>
              <p class="m-out"><b>${t(ui.outcome)}</b> ${t(s.out)}</p>
            </div>
            <figure>
              <img src="/assets/shots/${s.shot}.jpg" width="1280" height="800" loading="lazy" alt="${t(s.caption)}">
              <figcaption>${t(s.caption)}</figcaption>
              <p class="m-example"><b>${t(ui.example)}</b> ${t(s.example)}</p>
            </figure>
          </li>`)}</ol>
        <p class="m-again"><span aria-hidden="true">↻</span> ${t(ui.again)}</p>`;

  const homeBody = () => `
    <section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <p class="hero-eyebrow">${t(ui.heroEyebrow)}</p>
          <h1>${t(ui.heroTitle)}</h1>
          <div class="who"><img src="/assets/pablo-profile.jpg" width="443" height="620" alt="${t(ui.portrait)}"><p>${t(ui.heroText)}</p></div>
          <p class="language-line"><span>${t(ui.languagesTitle)}:</span> ${t(ui.languagesShort)}</p>
          <div class="actions"><a class="button gold" href="${loc.path}projects/">${t(ui.seeProjects)}</a><a class="button ghost" href="mailto:${email}" data-count="email">${t(ui.write)}</a>${waLink("ghost")}${cvLink("ghost")}</div>
        </div>

        ${demo()}
      </div>
    </section>

    <section class="home-skills" aria-labelledby="home-skills-title">
      <div class="wrap">
        <div class="heading"><h2 id="home-skills-title">${t(ui.homeSkillsTitle)}</h2><p>${t(ui.homeSkillsIntro)}</p></div>
        <div class="home-skills-grid">${list(homeSkills, (group) => `<article class="home-skill"><h3>${t(group.title)}</h3><ul>${list(group.items, (item) => `<li>${t(item)}</li>`)}</ul></article>`)}</div>
      </div>
    </section>

    <section class="home-tools" aria-labelledby="home-tools-title">
      <div class="wrap">
        <div class="heading"><h2 id="home-tools-title">${t(ui.toolsTitle)}</h2><p>${t(ui.homeToolsIntro)}</p></div>
        <div class="home-tools-grid">${list(homeTools, (group) => `<article class="home-tool-group"><h3>${t(group.title)}</h3><ul>${list(group.items, ([id, name]) => `<li><img src="/assets/logos/${id}.svg" width="24" height="24" loading="lazy" alt="">${esc(name)}</li>`)}</ul></article>`)}</div>
      </div>
    </section>

    <section class="block" id="projects">
      <div class="wrap">
        <div class="heading"><h2>${t(ui.projectsTitle)}</h2><p>${t(ui.projectsText)}</p></div>
        <div class="cards mains">${list(mains, (p) => `
          <a class="card" href="${page(p)}" style="--accent:${p.accent}">${mock(p)}<div class="card-body">${head(p)}</div></a>`)}</div>
        <a class="button solid" href="${loc.path}projects/">${t(ui.allProjects)} (${projects.length})</a>
      </div>
    </section>

    <section class="block teaser" id="path">
      <div class="wrap">
        <div class="heading"><h2>${t(journeyUi.title)}</h2></div>
        <ol class="stages">${list(chapters, (c, n) => `<li><a href="${loc.path}journey/#e${n + 1}">${thumb(media[n])}<span>${t(c.short)}</span></a></li>`)}</ol>
        <a class="button solid" href="${loc.path}journey/">${t(journeyUi.read)}</a>
      </div>
    </section>

    <section class="block how" id="how">
      <div class="wrap">
        <div class="heading"><h2>${t(ui.howTitle)}</h2><p>${t(ui.howText)}</p></div>
        ${method()}
        <div class="actions"><a class="button gold" href="${loc.path}about/">${t(ui.moreAbout)}</a>${cvLink("ghost")}</div>
      </div>
    </section>
`;

  const projectsBody = () => `${pageTop(ui.projectsTitle, ui.projectsText)}
    <section class="block">
      <div class="wrap">
        <div class="filters" role="group">${[ui.all, ...ui.groups].map((f, n) => `<button type="button" data-filter="${n}" aria-pressed="${n === 0}">${t(f)}</button>`).join("")}</div>
        ${list(ui.groups, (name, n) => {
          const own = projects.filter((p) => p.group === n + 1);
          const big = mains.filter((p) => own.includes(p));
          return `<section class="group" data-cat="${n + 1}">
          <h2>${t(name)}</h2>
          ${big.length ? `<div class="features">${list(big, featured)}</div>` : ""}
          <div class="cards">${list(own.filter((p) => !p.main), card)}</div>
        </section>`;
        })}
      </div>
    </section>
`;

  const aboutBody = () => `${pageTop(ui.aboutTitle, ui.aboutText, `
        <ul class="jump">${list([["how", ui.howTitle], ["background", ui.backgroundTitle], ["skills", ui.skillsTitle]], ([id, name]) => `<li><a href="#${id}">${t(name)}</a></li>`)}</ul>`)}
    <section class="block how" id="how">
      <div class="wrap">
        <div class="heading"><h2>${t(ui.howTitle)}</h2><p>${t(ui.howText)}</p></div>
        ${method()}
      </div>
    </section>

    <section class="block" id="background">
      <div class="wrap background">
        <div><h2>${t(ui.backgroundTitle)}</h2>
          <ol class="timeline">${list(timeline, (x) => `<li><time>${t(x.when)}</time><h3>${t(x.what)}</h3><p class="where">${esc(x.where)}</p><p>${t(x.text)}</p></li>`)}</ol>
        </div>
        <div class="side" id="skills"><h2>${t(ui.skillsTitle)}</h2>
          ${list(skills, (g) => `<h3>${t(g.title)}</h3><ul class="tech">${list(g.items, (s) => `<li>${t(s)}</li>`)}</ul>`)}
          <h3>${t(ui.languagesTitle)}</h3>
          <ul class="levels">${list(languages, ([name, level, w]) => `<li><span>${t(name)}</span><span>${t(level)}</span><i style="--w:${w}%"></i></li>`)}</ul>
          <p class="outside">${t(ui.outside)}</p>
        </div>
      </div>
    </section>
`;

  const body = project ? caseBody(project) : { "": homeBody, projects: projectsBody, journey: storyBody, about: aboutBody }[view]();

  const heads = { "": [t(ui.pageTitle), ui.description], projects: [`${t(ui.projectsTitle)} — Pablo Spada`, ui.projectsText], journey: [`${t(journeyUi.title)} — Pablo Spada`, journeyUi.intro], about: [`${t(ui.aboutTitle)} — Pablo Spada`, ui.aboutText] };
  const title = project ? `${esc(project.name)} — Pablo Spada` : heads[view][0];
  const description = t(project ? project.kind : heads[view][1]);
  const section = project ? "projects" : view;
  const tab = (id, name) => `<a href="${loc.path}${id}/"${section === id ? ' aria-current="page"' : ""}>${name}</a>`;

  return `<!doctype html>
<html lang="${loc.code}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#183629">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${loc.og}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="https://pablospada.com${path}">
  <meta property="og:image" content="https://pablospada.com${project ? project.ogImage || project.shot : "/assets/pablo-profile.jpg"}">
  <link rel="canonical" href="https://pablospada.com${path}">
  ${list(locales, (l) => `<link rel="alternate" hreflang="${l.code}" href="https://pablospada.com${l.path}${sub}">`)}
  <link rel="alternate" hreflang="x-default" href="https://pablospada.com/${sub}">
  <link rel="icon" href="/assets/favicon.svg">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Instrument+Sans:wght@400;500;600&display=swap">
  <link rel="stylesheet" href="/styles.css?v=${cssV}">
  <script>document.documentElement.classList.add("js")</script>
  <script src="/script.js?v=${jsV}" defer></script>
  <!-- Cloudflare Web Analytics: no cookies. The token is public. -->
  <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "28d2203abb7d4ebfbf76279670257a41"}'></script>
</head>
<body>
  <a class="skip" href="#main">${t(ui.skip)}</a>
  <header class="top">
    <div class="wrap">
      <a class="brand" href="${loc.path}">Pablo Spada</a>
      <nav>${tab("projects", t(ui.nav.map((x) => x[0])))}${tab("journey", t(journeyUi.nav))}${tab("about", t(ui.nav.map((x) => x[1])))}<a href="#contact">${t(ui.nav.map((x) => x[2]))}</a></nav>
      <div class="langs">${list(locales, (l) => `<a href="${l.path}${sub}" lang="${l.code}"${l.code === loc.code ? ' aria-current="page"' : ""}>${l.code.toUpperCase()}</a>`)}</div>
    </div>
  </header>

  <main id="main">${body}
    <section class="contact" id="contact">
      <div class="wrap">
        <h2>${t(ui.contactTitle)}</h2>
        <p>${t(ui.contactText)}</p>
        <a class="mail" href="mailto:${email}" data-count="email">${email}</a>
        <div class="actions"><a class="button gold" href="mailto:${email}" data-count="email">${t(ui.write)}</a>${waLink("ghost")}<button type="button" class="button ghost" data-copy="${email}" data-count="email-copy" data-done="${t(ui.copied)}">${t(ui.copy)}</button>${cvLink("ghost")}${list(profiles, ([name, url]) => `<a class="button ghost" href="${url}" rel="me">${name}</a>`)}</div>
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
  for (const view of ["", "projects", "journey", "about"]) write(view && `${view}/`, render(i, view));
  for (const project of projects.filter((p) => p.main || p.casePage)) write(`projects/${project.id}/`, render(i, "", project));
});
console.log("Built", locales.map((l) => l.path).join(" "), "+ projects, journey, about +", mains.map((p) => p.id).join(", "));
