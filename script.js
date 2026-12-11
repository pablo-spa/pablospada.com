const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Before / after demo: six kinds of work told with the same six pieces. Only on the home page.
const demo = $(".demo");
if (demo) {
  const { scenarios, play, pause } = JSON.parse($(".demo-data", demo).textContent);
  const board = $(".board", demo), wires = $(".wires", demo), pulses = $(".pulses", demo), hub = $(".hub", demo);
  const nodes = $$(".node", demo), playButton = $(".demo-play", demo);
  // Where each piece sits, in % of the board: [loose x, y, tilt] and the arranged [x, y] per layout.
  const scattered = [[10, 13, -10], [72, 12, 8], [25, 39, 6], [88, 55, -8], [8, 82, 9], [66, 87, -5]];
  const layouts = {
    hub: { at: [[50, 10], [83, 29], [83, 71], [50, 90], [17, 71], [17, 29]], links: [0, 1, 2, 3, 4, 5].map((n) => ["hub", n]) },
    insights: { at: [[12, 27], [12, 50], [12, 73], [37, 27], [37, 50], [37, 73]], links: [0, 1, 2, 3, 4, 5].map((n) => [n, "hub"]) },
    flow: { at: [[18, 20], [50, 20], [82, 20], [82, 76], [50, 76], [18, 76]], links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]] },
    automation: { at: [[17, 25], [50, 25], [83, 25], [83, 75], [50, 75], [17, 75]], links: [[0, 1], [1, 2], [2, 3, "branch", 0], [3, 4], [2, 5, "branch", 1], [5, 1, "loop"]] },
    web: { at: [[12, 27], [12, 50], [12, 73], [37, 27], [37, 50], [37, 73]], links: [0, 1, 2, 3, 4, 5].map((n) => [n, "hub"]) },
    funnel: { at: [[17, 17], [17, 50], [17, 83], [83, 17], [83, 50], [83, 83]], links: [[0, "hub"], [1, "hub"], [2, "hub"], ["hub", 3], ["hub", 4], ["hub", 5]] },
    vertical: { at: [[17, 13], [50, 13], [83, 13], [17, 87], [50, 87], [83, 87]], links: [[0, "hub"], [1, "hub"], [2, "hub"], ["hub", 3], ["hub", 4], ["hub", 5]] },
    app: { at: [[28, 24], [72, 24], [28, 52], [72, 52], [28, 80], [72, 80]], links: [[0, 2], [2, 4], [1, 3], [3, 5]] },
  };
  let scene = 0, timers = [], auto = !calm, visible = false, messageTimer;

  const arranged = () => layouts[scenarios[scene].vertical ? "vertical" : scenarios[scene].layout];
  function draw() {
    const { at, links } = arranged();
    const w = board.clientWidth, h = board.clientHeight;
    const point = (id) => (id === "hub" ? [scenarios[scene].layout === "insights" ? w * 0.5 : w / 2, h / 2] : [(at[id][0] / 100) * w, (at[id][1] / 100) * h]);
    wires.setAttribute("viewBox", `0 0 ${w} ${h}`);
    const lines = links.map(([a, b, kind, label]) => {
      const [x1, y1] = point(a), [x2, y2] = point(b);
      const d = kind === "loop" ? `M${x1} ${y1} C${x1 - 24} ${y1 + 8} ${x2 - 60} ${y2 - 20} ${x2} ${y2}` : `M${x1} ${y1} L${x2} ${y2}`;
      return { d, kind: kind || "", label: Number.isInteger(label) ? scenarios[scene].flowLabels[label] : "", x: (x1 + x2) / 2, y: (y1 + y2) / 2 - 7 };
    });
    // Reuse the elements so a state change is a transition, not a fresh drawing.
    const sync = (parent, count, make) => { while (parent.children.length > count) parent.lastChild.remove(); while (parent.children.length < count) parent.append(make()); };
    const labels = lines.filter((line) => line.label);
    sync(wires, lines.length + labels.length, () => document.createElementNS("http://www.w3.org/2000/svg", wires.children.length < lines.length ? "path" : "text"));
    sync(pulses, lines.length, () => document.createElement("i"));
    lines.forEach(({ d, kind }, i) => {
      const path = wires.children[i], dot = pulses.children[i];
      path.setAttribute("d", d); path.setAttribute("pathLength", "1"); path.dataset.kind = kind; path.style.setProperty("--i", i);
      dot.style.offsetPath = `path("${d}")`; dot.style.setProperty("--i", i);
    });
    labels.forEach((line, i) => {
      const label = wires.children[lines.length + i];
      label.textContent = line.label;
      label.setAttribute("x", line.x); label.setAttribute("y", line.y);
      label.setAttribute("text-anchor", "middle");
    });
  }
  function place() {
    const { at } = arranged();
    nodes.forEach((node, i) => {
      const [sx, sy, r] = scattered[(i + scene * 2) % 6];
      const clampCenter = (percent, dimension, size) => {
        const pad = 8;
        const min = (size / 2 + pad) / dimension * 100;
        return Math.max(min, Math.min(100 - min, percent));
      };
      const boardW = board.clientWidth, boardH = board.clientHeight;
      const nodeW = node.offsetWidth, nodeH = node.offsetHeight;
      const reservedLeft = ["insights", "web"].includes(scenarios[scene].layout);
      const maxCenterX = reservedLeft ? (boardW * .5 - nodeW / 2 - 8) / boardW * 100 : 100;
      const centerX = (v) => Math.min(clampCenter(v, boardW, nodeW), maxCenterX);
      Object.entries({ "--sx": centerX(sx), "--sy": clampCenter(sy, boardH, nodeH), "--r": `${r}deg`, "--x": centerX(at[i][0]), "--y": clampCenter(at[i][1], boardH, nodeH) }).forEach(([k, v]) => node.style.setProperty(k, v));
    });
  }
  function setState(state) {
    demo.dataset.state = state;
    $(".insights-panel", demo).setAttribute("aria-hidden", String(state !== "after" || scenarios[scene].layout !== "insights"));
    $(".site-preview", demo).setAttribute("aria-hidden", String(state !== "after" || scene !== 4));
    $$("[data-set]", demo).forEach((b) => b.setAttribute("aria-pressed", b.dataset.set === state));
    nodes.forEach((n, i) => {
      n.setAttribute("aria-pressed", "false");
      n.setAttribute("aria-label", state === "after" ? scenarios[scene].pieces[i][2] : scenarios[scene].pieces[i][1]);
    });
    const message = $(".demo-text", demo);
    clearTimeout(messageTimer);
    if (calm) {
      message.textContent = scenarios[scene][state];
      message.classList.remove("swap-copy");
    } else {
      message.classList.add("swap-copy");
      messageTimer = setTimeout(() => {
        message.textContent = scenarios[scene][state];
        requestAnimationFrame(() => message.classList.remove("swap-copy"));
      }, 110);
    }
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
  const stop = () => { timers.forEach(clearTimeout); timers = []; clearTimeout(messageTimer); demo.classList.remove("playing"); };
  const sceneDuration = (n) => n === 1 ? 12500 : scenarios[n].layout === "insights" ? 11200 : 7000;
  function show(n) {
    stop();
    const changed = n !== scene;
    scene = n;
    demo.dataset.scene = String(n);
    demo.style.setProperty("--scene-time", `${sceneDuration(n)}ms`);
    $$("[data-scene]", demo).forEach((b) => b.setAttribute("aria-pressed", Number(b.dataset.scene) === n));
    // Pieces scatter first, then take the new names, then come together.
    setState(calm ? "after" : "before");
    if (changed) demo.classList.add("swap");
    later(() => { if (changed) fill(); demo.classList.remove("swap"); place(); draw(); setState(calm ? "after" : "before"); }, changed && !calm ? 220 : 0);
    const insightScene = scenarios[scene].layout === "insights";
    if (!calm) later(() => setState("after"), changed ? (insightScene ? 4600 : 2400) : (insightScene ? 4800 : 3200));
    if (auto && visible) {
      void demo.offsetWidth;
      demo.classList.add("playing");
      later(() => show((scene + 1) % scenarios.length), sceneDuration(scene));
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
    clearTimeout(messageTimer);
    const message = $(".demo-text", demo);
    message.textContent = n.dataset.info;
    message.classList.remove("swap-copy");
  }));
  playButton.addEventListener("click", () => { if (auto) hold(); else { setAuto(true); show(scene); } });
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
