const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Before / after demo: five kinds of work told with the same six pieces. Only on the home page.
const demo = $(".demo");
if (demo) {
  const { scenarios, play, pause } = JSON.parse($(".demo-data", demo).textContent);
  const board = $(".board", demo), wires = $(".wires", demo), pulses = $(".pulses", demo), hub = $(".hub", demo);
  const nodes = $$(".node", demo), playButton = $(".demo-play", demo);
  // Where each piece sits, in % of the board: [loose x, y, tilt] and the arranged [x, y] per layout.
  const loose = [[22, 14, -9], [74, 20, 7], [30, 43, 5], [76, 55, -6], [20, 78, 8], [66, 85, -4]];
  const layouts = {
    hub: { at: [[50, 10], [83, 29], [83, 71], [50, 90], [17, 71], [17, 29]], links: [0, 1, 2, 3, 4, 5].map((n) => ["hub", n]) },
    flow: { at: [[18, 20], [50, 20], [82, 20], [82, 76], [50, 76], [18, 76]], links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]] },
    funnel: { at: [[17, 17], [17, 50], [17, 83], [83, 17], [83, 50], [83, 83]], links: [[0, "hub"], [1, "hub"], [2, "hub"], ["hub", 3], ["hub", 4], ["hub", 5]] },
    vertical: { at: [[17, 13], [50, 13], [83, 13], [17, 87], [50, 87], [83, 87]], links: [[0, "hub"], [1, "hub"], [2, "hub"], ["hub", 3], ["hub", 4], ["hub", 5]] },
    app: { at: [[28, 24], [72, 24], [28, 52], [72, 52], [28, 80], [72, 80]], links: [] },
  };
  let scene = 0, timers = [], auto = !calm, visible = false;

  const arranged = () => layouts[scenarios[scene].vertical ? "vertical" : scenarios[scene].layout];
  function draw() {
    const { at, links } = arranged();
    const w = board.clientWidth, h = board.clientHeight;
    const point = (id) => (id === "hub" ? [w / 2, h / 2] : [(at[id][0] / 100) * w, (at[id][1] / 100) * h]);
    wires.setAttribute("viewBox", `0 0 ${w} ${h}`);
    const lines = links.map(([a, b]) => { const [x1, y1] = point(a), [x2, y2] = point(b); return `M${x1} ${y1} L${x2} ${y2}`; });
    // Reuse the elements so a state change is a transition, not a fresh drawing.
    const sync = (parent, count, make) => { while (parent.children.length > count) parent.lastChild.remove(); while (parent.children.length < count) parent.append(make()); };
    sync(wires, lines.length, () => document.createElementNS("http://www.w3.org/2000/svg", "path"));
    sync(pulses, lines.length, () => document.createElement("i"));
    lines.forEach((d, i) => {
      const path = wires.children[i], dot = pulses.children[i];
      path.setAttribute("d", d); path.setAttribute("pathLength", "1"); path.style.setProperty("--i", i);
      dot.style.offsetPath = `path("${d}")`; dot.style.setProperty("--i", i);
    });
  }
  function place() {
    const { at } = arranged();
    nodes.forEach((node, i) => {
      const [sx, sy, r] = loose[(i + scene * 2) % 6];
      Object.entries({ "--sx": sx, "--sy": sy, "--r": `${r}deg`, "--x": at[i][0], "--y": at[i][1] }).forEach(([k, v]) => node.style.setProperty(k, v));
    });
  }
  function setState(state) {
    demo.dataset.state = state;
    $$("[data-set]", demo).forEach((b) => b.setAttribute("aria-pressed", b.dataset.set === state));
    nodes.forEach((n) => n.setAttribute("aria-pressed", "false"));
    $(".demo-text", demo).textContent = scenarios[scene][state];
  }
  function fill() {
    const s = scenarios[scene];
    $(".demo-caption", demo).textContent = s.caption;
    $(".demo-badge", demo).textContent = s.badge;
    hub.textContent = s.hub;
    demo.dataset.layout = s.layout;
    nodes.forEach((node, i) => {
      const [icon, file, name, info] = s.pieces[i];
      $("svg", node).innerHTML = icon;
      $(".n-file", node).textContent = file;
      $(".n-name", node).textContent = name;
      node.dataset.info = info;
    });
    $(".demo-logos", demo).innerHTML = s.logos.map((id, i) => `<li style="--i:${i}"><img src="/assets/logos/${id}.svg" width="22" height="22" alt="${id}"></li>`).join("");
  }
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const stop = () => { timers.forEach(clearTimeout); timers = []; demo.classList.remove("playing"); };
  function show(n) {
    stop();
    const changed = n !== scene;
    scene = n;
    $$("[data-scene]", demo).forEach((b) => b.setAttribute("aria-pressed", Number(b.dataset.scene) === n));
    // Pieces scatter first, then take the new names, then come together.
    setState(calm ? "after" : "before");
    if (changed) demo.classList.add("swap");
    later(() => { if (changed) fill(); demo.classList.remove("swap"); place(); draw(); setState(calm ? "after" : "before"); }, changed && !calm ? 220 : 0);
    if (!calm) later(() => setState("after"), changed ? 1500 : 1200);
    if (auto && visible) {
      void demo.offsetWidth;
      demo.classList.add("playing");
      later(() => show((scene + 1) % scenarios.length), 7000);
    }
  }
  const setAuto = (on) => { auto = on; playButton.textContent = on ? pause : play; };
  // Any choice by the visitor stops the tour, so nothing moves away while they read.
  const hold = () => { stop(); setAuto(false); };
  $$("[data-set]", demo).forEach((b) => b.addEventListener("click", () => { hold(); setState(b.dataset.set); }));
  $$("[data-scene]", demo).forEach((b) => b.addEventListener("click", () => { hold(); show(Number(b.dataset.scene)); }));
  nodes.forEach((n) => n.addEventListener("click", () => {
    hold();
    setState("after");
    n.setAttribute("aria-pressed", "true");
    $(".demo-text", demo).textContent = n.dataset.info;
  }));
  playButton.addEventListener("click", () => { if (auto) hold(); else { setAuto(true); show((scene + 1) % scenarios.length); } });
  setAuto(auto);
  place();
  draw();
  new ResizeObserver(draw).observe(board);
  // Run only while it can be seen.
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting && !document.hidden;
    if (!visible) stop(); else if (auto) show(scene);
  }, { threshold: 0.3 }).observe(demo);
  document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); else if (auto && visible) show(scene); });
}

// Project filters
$$("[data-filter]").forEach((b) => b.addEventListener("click", () => {
  const f = b.dataset.filter;
  const apply = () => {
    $$("[data-filter]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    $$("[data-cat]").forEach((p) => { p.hidden = f !== "0" && !p.dataset.cat.split(" ").includes(f); });
  };
  if (document.startViewTransition && !calm) document.startViewTransition(apply);
  else apply();
}));

// Project detail: the sheet grows out of the card that opened it.
$$("[data-open]").forEach((button) => button.addEventListener("click", () => {
  const dialog = document.getElementById(button.dataset.open);
  const from = button.closest(".card").getBoundingClientRect();
  dialog.showModal();
  const to = dialog.getBoundingClientRect();
  dialog.style.setProperty("--dx", `${from.x + from.width / 2 - (to.x + to.width / 2)}px`);
  dialog.style.setProperty("--dy", `${from.y + from.height / 2 - (to.y + to.height / 2)}px`);
  requestAnimationFrame(() => dialog.classList.add("open"));
}));
$$("dialog").forEach((dialog) => {
  const close = () => {
    dialog.classList.remove("open");
    setTimeout(() => dialog.close(), calm ? 0 : 200);
  };
  $("[data-close]", dialog).addEventListener("click", close);
  dialog.addEventListener("click", (e) => { if (e.target === dialog) close(); });
  dialog.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
});

// Charts, letters, steps and language bars animate when they come into view.
const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  seen.unobserve(e.target);
}), { threshold: 0.35 });
$$(".stage, .levels").forEach((el) => seen.observe(el));

const copy = $("[data-copy]");
copy?.addEventListener("click", async () => {
  const label = copy.textContent;
  try { await navigator.clipboard.writeText(copy.dataset.copy); } catch { return; }
  copy.textContent = copy.dataset.done;
  copy.classList.add("pulse");
  setTimeout(() => { copy.textContent = label; copy.classList.remove("pulse"); }, 1800);
});

// Taller in depth: choose a step of the job.
const stepTabs = $$('.j-tabs [role="tab"]');
stepTabs.forEach((tab) => tab.addEventListener("click", () => {
  stepTabs.forEach((x) => {
    const on = x === tab;
    x.setAttribute("aria-selected", on);
    document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
  });
}));
$(".j-tabs")?.addEventListener("keydown", (e) => {
  const i = stepTabs.indexOf(document.activeElement);
  if (i < 0 || !["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.key)) return;
  e.preventDefault();
  const forward = e.key === "ArrowDown" || e.key === "ArrowRight";
  const next = stepTabs[(i + (forward ? 1 : stepTabs.length - 1)) % stepTabs.length];
  next.focus();
  next.click();
});

// Things come in as they reach the screen, a few at a time.
const reveals = $$(".method > li, .cards > *, .features > *, .stages li, .flow li, .program li, .ai-tools li, .ai-skills section, .logos li, .timeline li, .path-shots figure, .shots figure, .decisions li, .nums li, .areas section, .search, .compare, .heading");
const show = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach((e, i) => {
    const el = e.target;
    el.style.setProperty("--d", `${Math.min(i, 8) * 55}ms`);
    el.classList.add("in");
    show.unobserve(el);
    // Once it is in, hand the element back to its own hover and animation styles.
    if (!el.matches(".search")) setTimeout(() => el.classList.remove("reveal"), 1100);
  });
}, { threshold: 0.12 });
reveals.forEach((el) => { el.classList.add("reveal"); show.observe(el); });

// Step diagrams light up only while visible; the journey line draws as you reach each stage.
const live = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle("in", e.isIntersecting)));
$$(".flow").forEach((el) => live.observe(el));
const reached = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
  e.target.classList.add("seen");
  reached.unobserve(e.target);
}), { rootMargin: "0px 0px -25% 0px" });
$$(".path > li").forEach((el) => reached.observe(el));
$$(".search .bars li").forEach((li, i) => li.style.setProperty("--i", i));

// Before / after pictures: a short sweep the first time, then it is the visitor's.
$$(".compare").forEach((box) => {
  const input = $("input", box);
  let touched = false;
  const set = (v) => box.style.setProperty("--cut", `${v}%`);
  input.addEventListener("input", () => { touched = true; set(input.value); });
  if (calm) return;
  new IntersectionObserver(([e], observer) => {
    if (!e.isIntersecting) return;
    observer.disconnect();
    const start = performance.now();
    const sweep = (now) => {
      if (touched) return;
      const t = Math.min((now - start) / 2200, 1);
      const v = 50 + 38 * Math.sin(t * Math.PI * 2);
      set(v);
      input.value = v;
      if (t < 1) requestAnimationFrame(sweep);
    };
    requestAnimationFrame(sweep);
  }, { threshold: 0.6 }).observe(box);
});

// Count clicks on the CV, WhatsApp and email buttons (see worker/). No cookies, only on the live site.
document.addEventListener("click", (event) => {
  const el = event.target.closest("[data-count]");
  if (!el || location.hostname !== "pablospada.com") return;
  navigator.sendBeacon("https://pablospada-clics.huayapam-web.workers.dev/c",
    JSON.stringify({ e: el.dataset.count, p: location.pathname, r: document.referrer }));
});
