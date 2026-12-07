// CV content and builder:  node src/cv.mjs  →  assets/cv/Pablo_Spada_CV_{en,de}.pdf
// This file is published: no home address or date of birth. The phone number is the one on the site's WhatsApp button.
import { writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = fileURLToPath(new URL("..", import.meta.url));
const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const email = "spadatellopablo@gmail.com";
const phone = "+49 151 75043482";

const cv = {
  en: {
    lang: "en", file: "Pablo_Spada_CV_en.pdf",
    role: "AI Project Manager in training · IT and data projects",
    contact: ["Hamburg, Germany", phone, email, "pablospada.com", "linkedin.com/in/pablospada", "github.com/pablo-spa"],
    available: "Available from May 2027 · Hamburg or remote",
    h: { profile: "Profile", exp: "Experience", projects: "Selected projects", edu: "Education", skills: "Skills", lang: "Languages" },
    profile: "Project manager with an engineering background. For three years I worked in a small furniture manufacturer, where I brought processes and data step by step into one shared system and used AI for data cleaning and customer enquiries. Since November 2026 I am in the full-time AI Project Manager program at neue fische. I enjoy the part between people and technology: understanding how a team really works, agreeing on what to build first, and checking whether it helps.",
    exp: [
      { title: "Project manager", org: "Carpintería Huayapam · furniture manufacturer, Oaxaca, Mexico", when: "04/2023 – 11/2026 (remote from Hamburg since 03/2026)", bullets: [
        "Helped build the company’s internal system through three versions, from structured spreadsheets to a web prototype and then a database application used daily across purchasing, production, accounting and warehouse. AI-assisted development.",
        "Results (approximate): weekly payroll from 4 hours to 1, material requests from days to minutes; 6 people use the system constantly.",
        "Worked with users before and after each change: observed workflows, wrote tutorials, collected feedback. Defined and digitised the purchasing flow from request to quote, approval and order. Dropped an AI quoting helper because checking its suggestions took as long as filling in the form.",
        "Cleaned and migrated years of inconsistent spreadsheet records into a SQL database with AI-assisted Python scripts; the connected data made pricing and time errors in quotes visible.",
        "Automated the first handling of customer enquiries: a website form that scores each project and emails the team its priority, and a Gemini-based assistant in the WhatsApp module.",
        "Planned the company’s rooftop solar system: feasibility, demand, supplier comparison and grid-connection coordination. Coordinated with customers, suppliers, architects and contractors.",
      ] },
      { title: "Design and development engineer (bachelor’s thesis)", org: "Polytalon GmbH · Konstanz, Germany", when: "02/2020 – 08/2020", bullets: [
        "Designed a demoulding machine for climbing holds: concept, CAD, calculations, validation and technical documentation.",
      ] },
      { title: "Intern, mechanical engineering (e-mobility)", org: "thyssenkrupp Presta AG · Eschen, Liechtenstein", when: "04/2018 – 09/2018", bullets: [
        "Designed parts for an inverter prototype, maintained bills of materials in PLM and tracked material lead times.",
      ] },
    ],
    projects: [
      ["Taller Huayapam", "Operations system for a furniture workshop: quotes, projects, purchasing, production and payroll. Next.js, Postgres."],
      ["Asolea · asolea.app", "Reads Mexican electricity bills with AI and estimates solar savings. Cloudflare, n8n, Gemini."],
      ["Cuali · cuali.milpa.cloud", "Food diary: describe a meal in one sentence and AI counts calories and nutrients. React, PocketBase, Gemini."],
      ["Vialogo", "German for Spanish speakers through real situations, with short lessons and exercises. React, TypeScript."],
    ],
    edu: [
      { title: "AI Project Manager: AI Solutions and Applied Machine Learning", org: "neue fische / SPICED · full-time, online", when: "11/2026 – 05/2027", text: "AI strategy, Scrum, Python, databases, machine learning, NLP, RAG, AI agents, GDPR and AI compliance, final project." },
      { title: "Industrial engineering and management, Master’s studies", org: "HTWG Konstanz · exchange semester at UDEM, Monterrey", when: "2020 – 2023", text: "Coursework completed (average 1.8); thesis and oral exam pending." },
      { title: "B.Eng. Mechanical Engineering, energy technology", org: "HTWG Konstanz · exchange semester at Hong Kong PolyU", when: "2016 – 2020", text: "Including machine learning basics with TensorFlow and PyTorch." },
    ],
    skills: [
      ["Projects", "Requirements, backlog and priorities, stakeholder coordination, process improvement, user training"],
      ["Data and AI", "LLM APIs (Claude, Gemini), prompt design, AI-assisted development (Claude Code, Codex), process automation with n8n, data cleaning and migration, Python and SQL (working knowledge), PostgreSQL / Supabase"],
      ["Tools", "Git and GitHub, Excel (advanced), Google Workspace, Tableau, CAD and PLM"],
    ],
    langs: "Spanish (native) · German (C2) · English (C2) · French (B2) · Italian (B1)",
  },
  de: {
    lang: "de", file: "Pablo_Spada_CV_de.pdf",
    role: "KI-Projektmanager in Weiterbildung · IT- und Datenprojekte",
    contact: ["Hamburg", phone, email, "pablospada.com", "linkedin.com/in/pablospada", "github.com/pablo-spa"],
    available: "Verfügbar ab Mai 2027 · Hamburg oder remote",
    h: { profile: "Profil", exp: "Berufserfahrung", projects: "Ausgewählte Projekte", edu: "Ausbildung", skills: "Kenntnisse", lang: "Sprachen" },
    profile: "Projektmanager mit Ingenieurstudium. Drei Jahre in einem kleinen Möbelhersteller: Abläufe und Daten Schritt für Schritt in ein gemeinsames System überführt und KI für Datenbereinigung und Kundenanfragen eingesetzt. Seit November 2026 in der Vollzeit-Weiterbildung AI Project Manager bei neue fische. Am liebsten arbeite ich zwischen Menschen und Technik: verstehen, wie ein Team wirklich arbeitet, gemeinsam festlegen, was zuerst gebaut wird, und prüfen, ob es hilft.",
    exp: [
      { title: "Projektmanager", org: "Carpintería Huayapam · Möbelhersteller, Oaxaca, Mexiko", when: "04/2023 – 11/2026 (remote aus Hamburg seit 03/2026)", bullets: [
        "Das interne System des Unternehmens in drei Versionen mitentwickelt, von strukturierten Tabellen über einen Web-Prototyp bis zur Datenbankanwendung, die täglich in Einkauf, Fertigung, Buchhaltung und Lager genutzt wird. KI-gestützte Entwicklung.",
        "Ergebnisse (geschätzt): Wochenabrechnung von 4 Stunden auf 1, Materialanfragen von Tagen auf Minuten; 6 Personen nutzen das System laufend.",
        "Mit den Nutzern vor und nach jeder Änderung gearbeitet: Abläufe beobachtet, Anleitungen geschrieben, Feedback eingeholt. Den Einkaufsprozess von Anfrage über Angebot und Freigabe bis zur Bestellung definiert und digitalisiert. Eine KI-Angebotshilfe wieder gestrichen, weil das Prüfen der Vorschläge so lange dauerte wie das Formular.",
        "Jahrelang uneinheitliche Tabellendaten mit KI-gestützten Python-Skripten bereinigt und in eine SQL-Datenbank migriert; die verknüpften Daten machten Preis- und Zeitfehler in Angeboten sichtbar.",
        "Erste Bearbeitung von Kundenanfragen automatisiert: ein Webformular, das jedes Projekt bewertet und dem Team die Priorität mailt, und ein Gemini-Assistent im WhatsApp-Modul.",
        "Die Solaranlage des Unternehmens geplant: Wirtschaftlichkeit, Bedarf, Lieferantenvergleich und Netzanschluss-Abstimmung. Abstimmung mit Kunden, Lieferanten, Architekten und Auftragnehmern.",
      ] },
      { title: "Entwicklungsingenieur (im Rahmen der Bachelorarbeit)", org: "Polytalon GmbH · Konstanz", when: "02/2020 – 08/2020", bullets: [
        "Entformungsanlage für Klettergriffe konzipiert, konstruiert, berechnet, validiert und technisch dokumentiert.",
      ] },
      { title: "Praktikant Maschinenbau, E-Mobility", org: "thyssenkrupp Presta AG · Eschen, Liechtenstein", when: "04/2018 – 09/2018", bullets: [
        "Bauteile für einen Wechselrichter-Prototyp konstruiert, Stücklisten im PLM gepflegt und Materialtermine verfolgt.",
      ] },
    ],
    projects: [
      ["Taller Huayapam", "Betriebssystem für eine Möbelwerkstatt: Angebote, Projekte, Einkauf, Fertigung und Lohn. Next.js, Postgres."],
      ["Asolea · asolea.app", "Liest mexikanische Stromrechnungen mit KI und schätzt die Solar-Ersparnis. Cloudflare, n8n, Gemini."],
      ["Cuali · cuali.milpa.cloud", "Ernährungstagebuch: Mahlzeit in einem Satz beschreiben, KI zählt Kalorien und Nährstoffe. React, PocketBase, Gemini."],
      ["Vialogo", "Deutsch für Spanischsprachige anhand echter Situationen, mit kurzen Lektionen und Übungen. React, TypeScript."],
    ],
    edu: [
      { title: "AI Project Manager: AI Solutions and Applied Machine Learning", org: "neue fische / SPICED · Vollzeit, online", when: "11/2026 – 05/2027", text: "KI-Strategie, Scrum, Python, Datenbanken, Machine Learning, NLP, RAG, KI-Agenten, DSGVO und KI-Compliance, Abschlussprojekt." },
      { title: "Wirtschaftsingenieurwesen, Masterstudium", org: "HTWG Konstanz · Auslandssemester an der UDEM, Monterrey", when: "2020 – 2023", text: "Studienleistungen abgeschlossen (Ø 1,8); Masterarbeit und mündliche Prüfung ausstehend." },
      { title: "B.Eng. Maschinenbau, Energietechnik", org: "HTWG Konstanz · Auslandssemester Hong Kong PolyU", when: "2016 – 2020", text: "Mit Grundlagen des Machine Learning (TensorFlow, PyTorch)." },
    ],
    skills: [
      ["Projekte", "Anforderungen, Backlog und Priorisierung, Stakeholder-Abstimmung, Prozessverbesserung, Nutzerschulung"],
      ["Daten und KI", "LLM-APIs (Claude, Gemini), Prompt-Design, KI-gestützte Entwicklung (Claude Code, Codex), Prozessautomatisierung mit n8n, Datenbereinigung und -migration, Python und SQL (Arbeitskenntnisse), PostgreSQL / Supabase"],
      ["Werkzeuge", "Git und GitHub, Excel (fortgeschritten), Google Workspace, Tableau, CAD und PLM"],
    ],
    langs: "Spanisch (Muttersprache) · Deutsch (C2) · Englisch (C2) · Französisch (B2) · Italienisch (B1)",
  },
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const page = (c) => `<!doctype html>
<html lang="${c.lang}"><head><meta charset="utf-8"><title>Pablo Spada — CV</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=Instrument+Sans:wght@400;500;600&display=swap">
<style>
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; width: 210mm; height: 296mm; overflow: hidden; font: 400 8.45pt/1.33 "Instrument Sans", sans-serif; color: #121738; }
header { background: #16237a; color: #fff; padding: 7mm 14mm 4.5mm; }
h1 { margin: 0; font: 800 27pt/1 "Bricolage Grotesque", sans-serif; letter-spacing: -.02em; }
.role { margin-top: 2mm; font-size: 11pt; color: #ffc23d; font-weight: 600; }
.contact { margin-top: 3.5mm; display: flex; flex-wrap: wrap; gap: 0 3.6mm; font-size: 8.2pt; color: #dbe0ff; }
.avail { margin-top: 1.5mm; font-size: 8.3pt; color: #fff; }
main { padding: 3.6mm 14mm 0; display: grid; gap: 2.6mm; }
h2 { margin: 0 0 1.4mm; font: 700 10.5pt "Bricolage Grotesque", sans-serif; color: #16237a; border-bottom: 1.2px solid #16237a; padding-bottom: .6mm; }
p { margin: 0; }
.job { margin-bottom: 1.6mm; break-inside: avoid; }
.top { display: flex; justify-content: space-between; gap: 6mm; }
.top b { font-weight: 600; }
.when { color: #545c80; font-size: 8.2pt; white-space: nowrap; }
.org { color: #545c80; font-size: 8.4pt; }
ul { margin: .7mm 0 0; padding-left: 4mm; }
li { margin-bottom: .5mm; }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 0 7mm; }
.proj b { font-weight: 600; }
.skills p { margin-bottom: .6mm; } .skills b { font-weight: 600; }
</style></head><body>
<header>
  <h1>Pablo Spada</h1>
  <div class="role">${esc(c.role)}</div>
  <div class="contact">${c.contact.map((x) => `<span>${esc(x)}</span>`).join("")}</div>
  <div class="avail">${esc(c.available)}</div>
</header>
<main>
  <section><h2>${c.h.profile}</h2><p>${esc(c.profile)}</p></section>
  <section><h2>${c.h.exp}</h2>${c.exp.map((j) => `<div class="job"><div class="top"><b>${esc(j.title)}</b><span class="when">${esc(j.when)}</span></div><div class="org">${esc(j.org)}</div><ul>${j.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>`).join("")}</section>
  <section class="proj"><h2>${c.h.projects}</h2><div class="two">${c.projects.map(([n, d]) => `<p><b>${esc(n)}.</b> ${esc(d)}</p>`).join("")}</div></section>
  <section><h2>${c.h.edu}</h2>${c.edu.map((e) => `<div class="job"><div class="top"><b>${esc(e.title)}</b><span class="when">${esc(e.when)}</span></div><div class="org">${esc(e.org)}</div><p>${esc(e.text)}</p></div>`).join("")}</section>
  <section class="skills"><h2>${c.h.skills}</h2>${c.skills.map(([k, v]) => `<p><b>${esc(k)}:</b> ${esc(v)}</p>`).join("")}<p><b>${c.h.lang}:</b> ${esc(c.langs)}</p></section>
</main>
</body></html>`;

mkdirSync(root + "assets/cv", { recursive: true });
for (const c of Object.values(cv)) {
  const html = join(tmpdir(), `cv-${c.lang}.html`);
  writeFileSync(html, page(c));
  execFileSync(chrome, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=10000",
    `--print-to-pdf=${root}assets/cv/${c.file}`, "file://" + html], { stdio: "ignore" });
  console.log("Built", c.file);
}
