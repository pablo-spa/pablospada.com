# pablospada.com

Personal website and portfolio of Pablo Spada, in English, Spanish and German.

- Edit text and projects in `src/content.mjs`, then run `node src/build.mjs`.
- The build writes `index.html` and `projects/<id>/index.html`, also under `es/` and `de/`. Do not edit those by hand.
- The story page (`journey/`) lives in `src/journey.mjs`.
- The before / after animation on the home page lives in `src/demo.mjs`.
- The tabs are real pages: `projects/`, `journey/` and `about/`; the home page summarizes them.
- The WhatsApp button appears when `whatsapp` in `src/content.mjs` has a number.
- Project pages live in `src/cases.mjs`. Screenshots use invented data only: never real customers, prices or names.
- `styles.css`, `script.js` and `assets/`: design, interactions and images.
- Every push to `main` publishes the site with GitHub Pages (`.github/workflows/pages.yml`).

Preview locally with `python3 -m http.server` and open <http://localhost:8000>.

## Analytics

- Visits: Cloudflare Web Analytics (no cookies).
- Clicks on CV, WhatsApp and email: the Worker in `worker/` with a D1 database. Elements marked `data-count` are counted.
  Numbers: https://pablospada-clics.huayapam-web.workers.dev (password protected). Deploy with `npx wrangler deploy` inside `worker/`.
