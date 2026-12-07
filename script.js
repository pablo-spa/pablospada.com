const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Before / after demo: starts scattered, then connects itself once. Only on the home page.
const demo = $(".demo");
if (demo) {
  const caption = $(".demo-text", demo);
  const nodes = $$(".node", demo);
  let touched = false;
  function setState(state) {
    demo.dataset.state = state;
    $$("[data-set]", demo).forEach((b) => b.setAttribute("aria-pressed", b.dataset.set === state));
    nodes.forEach((n) => n.setAttribute("aria-pressed", "false"));
    caption.textContent = caption.dataset[state];
  }
  $$("[data-set]", demo).forEach((b) => b.addEventListener("click", () => { touched = true; setState(b.dataset.set); }));
  nodes.forEach((n) => n.addEventListener("click", () => {
    touched = true;
    setState("after");
    n.setAttribute("aria-pressed", "true");
    caption.textContent = n.dataset.info;
  }));
  if (!calm) {
    setState("before");
    setTimeout(() => { if (!touched) setState("after"); }, 1800);
  }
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
$$(".stage, .steps, .levels").forEach((el) => seen.observe(el));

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
