// The story page (/journey/): from the simplest things learned to the most advanced.
// Every [a, b, c] is [English, Español, Deutsch].
const L = (en, es, de) => [en, es, de];

export const journeyUi = {
  nav: L("My path", "Mi camino", "Mein Weg"),
  title: L("From spreadsheets to my own software", "De las hojas de cálculo a mi propio software", "Von Tabellen zu eigener Software"),
  intro: L(
    "I did not start as a programmer. I started in a workshop that ran on paper and loose files, learned how its processes really worked, and each problem asked me to learn the next thing.",
    "No empecé programando. Empecé en un taller que funcionaba con papel y archivos sueltos, aprendí cómo eran de verdad sus procesos, y cada problema me pidió aprender lo siguiente.",
    "Angefangen habe ich nicht mit Programmieren, sondern in einer Werkstatt, die mit Papier und verstreuten Dateien arbeitete. Ich habe ihre Abläufe verstanden, und jedes Problem verlangte den nächsten Lernschritt."),
  learned: L("What I learned", "Lo que aprendí", "Gelernt"),
  built: L("From this stage:", "De esta etapa:", "Aus dieser Phase:"),
  read: L("Read the whole story", "Leer la historia completa", "Die ganze Geschichte lesen"),
};

// links: project ids from content.mjs
export const chapters = [
  { title: L("The starting point: paper and loose files", "El punto de partida: papel y archivos sueltos", "Der Ausgangspunkt: Papier und lose Dateien"),
    short: L("Understanding how the workshop really worked", "Entender cómo trabajaba el taller", "Verstehen, wie die Werkstatt arbeitete"),
    text: L(
      "When I arrived in April 2023, the Excel files lived apart from each other, nothing was in the cloud, data got lost and information was not shared. Material was requested on paper, attendance was confirmed on paper, and so were payments and purchases. Before building anything I had to learn the processes: who needs what, who approves it, and where it gets stuck. That is where my work in project management and process improvement began.",
      "Cuando llegué, en abril de 2023, los archivos de Excel estaban separados, no había nada en la nube, se perdían datos y la información no se compartía. El material se pedía en hojas de papel, la asistencia se confirmaba en papel, y los pagos y las compras también. Antes de construir algo tuve que aprender los procesos: quién necesita qué, quién lo autoriza y dónde se atora. Ahí empezó mi trabajo en gestión de proyectos y mejora de procesos.",
      "Als ich im April 2023 anfing, lagen die Excel-Dateien getrennt voneinander, nichts war in der Cloud, Daten gingen verloren und Informationen wurden nicht geteilt. Material wurde auf Papier angefragt, Anwesenheit auf Papier bestätigt, Zahlungen und Einkäufe ebenso. Bevor ich etwas bauen konnte, musste ich die Abläufe verstehen: Wer braucht was, wer gibt es frei und wo hakt es. Dort begann meine Arbeit in Projektmanagement und Prozessverbesserung."),
    learned: [L("Process mapping", "Mapear procesos", "Prozesse aufnehmen"), L("Listening to the people doing the work", "Escuchar a quienes hacen el trabajo", "Den Beteiligten zuhören"), L("Setting priorities", "Priorizar", "Prioritäten setzen"), L("Change management", "Gestión del cambio", "Change-Management")] },
  { title: L("Getting a company online", "Poner en orden lo básico", "Die Grundlagen ordnen"),
    short: L("Google Workspace at the workshop", "Google Workspace en el taller", "Google Workspace in der Werkstatt"),
    text: L(
      "At Carpintería Huayapam, a furniture workshop in Oaxaca, I was in charge of the spreadsheets and the website. The first step was the most basic one: introducing Google Workspace, so the team had shared accounts, files and a common place to work.",
      "En Carpintería Huayapam, un taller de muebles en Oaxaca, quedé a cargo de las hojas de cálculo y de la página web. El primer paso fue el más básico: implementar Google Workspace, para que el equipo tuviera cuentas, archivos y un lugar común de trabajo.",
      "Bei Carpintería Huayapam, einer Möbelwerkstatt in Oaxaca, war ich für die Tabellen und die Website zuständig. Der erste Schritt war der einfachste: Google Workspace einführen, damit das Team gemeinsame Konten, Dateien und Abläufe hat."),
    learned: [L("Google Workspace", "Google Workspace", "Google Workspace"), L("Bringing a team along", "Acompañar a un equipo en el cambio", "Ein Team mitnehmen"), L("Website upkeep", "Mantener un sitio web", "Website-Pflege")] },
  { title: L("Spreadsheets that behave like a database", "Hojas que funcionan como base de datos", "Tabellen, die wie eine Datenbank arbeiten"),
    short: L("Data, scripts and charts in Sheets", "Datos, scripts y gráficas en Sheets", "Daten, Skripte und Diagramme in Sheets"),
    text: L(
      "Once the sheets were better, I got into the data: how to organise tables, share and import information between files, make data entry harder to get wrong, build lists and charts, and automate small chores with scripts. Without calling it that, I was learning what a database is.",
      "Con mejores hojas, me fui metiendo en los datos: cómo organizar las tablas, compartir e importar información entre archivos, hacer más difícil capturar mal, armar listas y gráficas, y automatizar tareas pequeñas con scripts. Sin llamarlo así, estaba aprendiendo qué es una base de datos.",
      "Mit besseren Tabellen ging es tiefer in die Daten: Tabellen strukturieren, Informationen zwischen Dateien teilen und importieren, Eingabefehler erschweren, Listen und Diagramme bauen und kleine Aufgaben mit Skripten automatisieren. Ohne es so zu nennen, lernte ich, was eine Datenbank ist."),
    learned: [L("Data structure", "Estructura de datos", "Datenstruktur"), L("Apps Script", "Apps Script", "Apps Script"), L("Visualisation", "Visualización", "Visualisierung"), L("Data entry design", "Diseño de la captura", "Eingabemasken")] },
  { title: L("Learning to program", "Aprender a programar", "Programmieren lernen"),
    short: L("Python, SQL and a first game", "Python, SQL y un primer juego", "Python, SQL und ein erstes Spiel"),
    text: L(
      "Scripts led to real programming. I took Python and SQL courses on Codecademy and practised with small projects of my own, such as Countdown, a word game in the browser.",
      "De los scripts pasé a programar en serio. Tomé cursos de Python y SQL en Codecademy y practiqué con proyectos pequeños propios, como Countdown, un juego de palabras en el navegador.",
      "Aus Skripten wurde richtiges Programmieren. Ich habe Python- und SQL-Kurse bei Codecademy gemacht und mit kleinen eigenen Projekten geübt, etwa Countdown, einem Wortspiel im Browser."),
    learned: ["Python", "SQL", "JavaScript"], links: ["countdown"] },
  { title: L("The first system, and a website of our own", "El primer sistema y una web propia", "Das erste System und eine eigene Website"),
    short: L("First ERP, and goodbye Wix", "Primer ERP y adiós a Wix", "Erstes ERP, Abschied von Wix"),
    text: L(
      "Then I decided to build the first version of an ERP for the workshop. I also moved its website off Wix and had it fully coded, which I did myself with the help of Claude Code. In a later version of the ERP I also connected WhatsApp through Meta’s API.",
      "Un día decidí programar la primera versión de un ERP para la carpintería. También saqué su página de Wix para hacerla completamente en código, programada por mí con ayuda de Claude Code. En una versión posterior del ERP también conecté WhatsApp con la API de Meta.",
      "Dann habe ich die erste Version eines ERP für die Werkstatt gebaut. Die Website habe ich von Wix geholt und komplett selbst programmiert, mit Hilfe von Claude Code. In einer späteren ERP-Version habe ich auch WhatsApp über die API von Meta angebunden."),
    learned: [L("Web applications", "Aplicaciones web", "Webanwendungen"), "Firebase", L("APIs and integrations", "APIs e integraciones", "APIs und Integrationen"), L("AI-assisted development", "Desarrollo asistido por IA", "KI-gestützte Entwicklung")], links: ["huayapam"] },
  { title: L("Getting found", "Que nos encuentren", "Gefunden werden"),
    short: L("Search, analytics and ads", "Búsquedas, analítica y anuncios", "Suche, Analyse und Anzeigen"),
    text: L(
      "A website only helps if people reach it. I worked with Google Analytics, Google Ads and Meta Business Suite, and prepared the new site for search: one page per service, redirects from the old Wix addresses and a journal with articles.",
      "Una página solo sirve si la gente llega. Trabajé con Google Analytics, Google Ads y Meta Business Suite, y preparé el sitio nuevo para las búsquedas: una página por servicio, redirecciones desde las direcciones viejas de Wix y un blog con artículos.",
      "Eine Website hilft nur, wenn man sie findet. Ich habe mit Google Analytics, Google Ads und der Meta Business Suite gearbeitet und die neue Seite für die Suche vorbereitet: eine Seite je Leistung, Weiterleitungen von den alten Wix-Adressen und ein Journal mit Artikeln."),
    learned: ["SEO", L("Web analytics", "Analítica web", "Webanalyse"), L("Online advertising", "Publicidad en línea", "Online-Werbung")], links: ["huayapam"] },
  { title: L("Building for other people", "Construir para otras personas", "Für andere bauen"),
    short: L("Sites for friends, and Milpa", "Sitios para amigos y Milpa", "Websites für Freunde und Milpa"),
    text: L(
      "I helped friends with small websites, such as Antonio Santiago and The Vision Club. With some of them I also started to think about Milpa, a place to bring many of these projects together. The Vision Club is a shop, so there I learned to take card payments with Stripe and send order emails with Resend.",
      "Ayudé a varios amigos con sitios pequeños, como Antonio Santiago o The Vision Club. Con algunos también empecé a pensar en Milpa, un lugar donde reunir muchos de estos proyectos. The Vision Club es una tienda, así que ahí aprendí a cobrar con tarjeta con Stripe y a mandar los correos de pedido con Resend.",
      "Ich habe Freunden mit kleinen Websites geholfen, etwa Antonio Santiago und The Vision Club. Mit einigen begann auch die Idee zu Milpa, einem Dach für viele dieser Projekte. The Vision Club ist ein Shop: Dort habe ich Kartenzahlung mit Stripe und Bestellmails mit Resend gelernt."),
    learned: [L("Client needs", "Entender a un cliente", "Kundenbedarf"), L("Publishing sites", "Publicar sitios", "Websites veröffentlichen"), L("Working with friends", "Trabajar en equipo", "Im Team arbeiten"), L("Payments", "Pagos en línea", "Online-Zahlungen"), L("Transactional email", "Correo automático", "Automatische E-Mails")], links: ["santiago", "vision", "milpa"] },
  { title: L("Hamburg: tools for my own life", "Hamburgo: herramientas para mi vida", "Hamburg: Werkzeuge für den Alltag"),
    short: L("Job search, health, money and curiosity", "Trabajo, salud, dinero y curiosidad", "Jobsuche, Gesundheit, Geld und Neugier"),
    text: L(
      "After moving to Hamburg I built what I needed. Find a Job helps me improve my CVs and search with my own criteria. Cuali and Forma keep me from neglecting my health. Cuentas keeps track of money in my shared flat. And two come from interests: Atlas of Ages, because I like history, and Vialogo, for the friends and family who want to learn German to visit me. With Cuentas I also learned to ship an app that installs on a Mac.",
      "Al mudarme a Hamburgo construí lo que necesitaba. Find a Job me ayuda a mejorar mis CVs y a buscar trabajo con mis criterios. Cuali y Forma, para no descuidar mi salud. Cuentas, para llevar las finanzas en la WG. Y dos nacen de intereses: Atlas of Ages, porque me gusta la historia, y Vialogo, para los amigos y la familia que quieren aprender alemán para visitarme. Con Cuentas además aprendí a crear una app que se instala en Mac.",
      "Nach dem Umzug nach Hamburg habe ich gebaut, was ich selbst brauchte. Find a Job hilft mir, Lebensläufe zu verbessern und nach eigenen Kriterien zu suchen. Cuali und Forma, damit die Gesundheit nicht zu kurz kommt. Cuentas für die Finanzen in der WG. Und zwei aus Interesse: Atlas of Ages, weil ich Geschichte mag, und Vialogo für Freunde und Familie, die Deutsch lernen wollen, um mich zu besuchen. Mit Cuentas habe ich außerdem gelernt, eine App zu bauen, die sich auf dem Mac installieren lässt."),
    learned: [L("LLM APIs", "APIs de LLM", "LLM-APIs"), L("Installable web apps", "Web apps instalables", "Installierbare Web-Apps"), L("Mac apps", "Apps para Mac", "Mac-Apps"), "PocketBase"], links: ["findajob", "cuali", "forma", "cuentas", "atlas", "vialogo"] },
  { title: L("Mixing in my engineering background", "Mezclarlo con mi formación", "Mit dem Ingenieurstudium verbinden"),
    short: L("Solar energy, AI and n8n", "Energía solar, IA y n8n", "Solarenergie, KI und n8n"),
    text: L(
      "My background is in energy and solar always interested me, so I built Asolea to combine both. There I used n8n to analyse very different inputs, from PDF files to photos. It is also where I put real care into design: making a technical subject calm and easy to follow. UI and UX are something I can do reasonably well today.",
      "Mi formación está en energía y la solar siempre me interesó, así que creé Asolea para juntar las dos cosas. Ahí usé n8n para analizar datos de todo tipo, de PDFs a fotos. También es donde le puse más cuidado al diseño: que un tema técnico se sienta claro y fácil de seguir. La UI y la UX son algo que hoy puedo hacer relativamente bien.",
      "Mein Hintergrund ist Energietechnik, und Solar hat mich immer interessiert. Mit Asolea verbinde ich beides. Dort nutze ich n8n, um sehr unterschiedliche Eingaben auszuwerten, von PDFs bis zu Fotos. Hier habe ich auch viel Wert auf das Design gelegt: ein technisches Thema klar und leicht verständlich zu machen. UI und UX kann ich heute recht ordentlich."),
    learned: ["n8n", L("Reading documents with AI", "Leer documentos con IA", "Dokumente mit KI lesen"), "Cloudflare", L("UI and UX design", "Diseño UI y UX", "UI- und UX-Design")], links: ["asolea"] },
  { title: L("Taller grows up", "Taller madura", "Taller wird erwachsen"),
    short: L("A solid backend and shared standards", "Backend firme y estándares", "Stabiles Backend und Standards"),
    text: L(
      "From Hamburg I kept working part-time and remotely for Huayapam, and Taller kept improving. Today it is far more organised than the first version: a much sturdier structure, a firmer backend and consistent standards across the whole system.",
      "Desde Hamburgo seguí trabajando medio tiempo y en remoto para Huayapam, y Taller fue mejorando. Hoy está mucho más organizado que la primera versión: una estructura mucho más sólida, un backend más firme y todo mucho más estandarizado.",
      "Von Hamburg aus habe ich in Teilzeit remote für Huayapam weitergearbeitet, und Taller wurde besser. Heute ist es weit geordneter als die erste Version: deutlich stabilere Struktur, festeres Backend und durchgängige Standards."),
    learned: ["Postgres / Supabase", L("Backend and permissions", "Backend y permisos", "Backend und Rechte"), L("Project management", "Gestión de proyectos", "Projektmanagement")], links: ["taller"] },
  { title: L("Software for friends’ businesses", "Software para negocios de amigos", "Software für Betriebe von Freunden"),
    short: L("Today: Scala, for gyms", "Hoy: Scala, para gimnasios", "Heute: Scala für Studios"),
    text: L(
      "Now I use all of this with friends who run small businesses in Mexico, building software specialised in their work. Scala comes from that: friends who own climbing or CrossFit gyms still run much of their administration in Excel or Google Sheets.",
      "Ahora uso todo esto con amigos que tienen negocios pequeños en México, para crearles software especializado en su trabajo. De ahí sale Scala: amigos que son dueños de gimnasios de escalada o de CrossFit siguen llevando buena parte de su administración en hojas de Excel o de Google.",
      "Heute setze ich all das für Freunde mit kleinen Betrieben in Mexiko ein und baue Software, die zu ihrer Arbeit passt. So entstand Scala: Freunde mit Kletterhallen oder CrossFit-Studios verwalten noch vieles in Excel oder Google Sheets."),
    learned: [L("Product definition", "Definir un producto", "Produktdefinition"), L("Running my own server", "Operar mi servidor", "Eigener Serverbetrieb")], links: ["scala"] },
  { title: L("How I ship today", "Cómo publico hoy", "So veröffentliche ich heute"),
    short: L("Git, deployments and parallel work", "Git, publicaciones y trabajo en paralelo", "Git, Deployments und paralleles Arbeiten"),
    text: L(
      "Every project lives in Git and GitHub. I work in branches, often with several sessions changing different things at the same time, then review, merge and publish. Sites and apps go out through Vercel or Cloudflare, emails through Resend, and the small apps run on my own server. The services talk to each other through APIs.",
      "Todos mis proyectos viven en Git y GitHub. Trabajo en ramas, muchas veces con varias sesiones cambiando cosas distintas al mismo tiempo, y después reviso, uno y publico. Los sitios y apps salen por Vercel o Cloudflare, los correos por Resend y las apps pequeñas corren en mi servidor. Los servicios se hablan entre sí por APIs.",
      "Jedes Projekt liegt in Git und GitHub. Ich arbeite in Branches, oft mit mehreren Sitzungen, die gleichzeitig Verschiedenes ändern, dann prüfe, merge und veröffentliche ich. Websites und Apps gehen über Vercel oder Cloudflare raus, E-Mails über Resend, die kleinen Apps laufen auf meinem Server. Die Dienste sprechen über APIs miteinander."),
    learned: [L("Branches and merges", "Ramas y fusiones", "Branches und Merges"), L("Parallel work sessions", "Varias sesiones a la vez", "Parallele Arbeitssitzungen"), L("Deployments and domains", "Publicación y dominios", "Deployment und Domains"), "APIs"] },
  { title: L("And this page", "Y esta página", "Und diese Seite"),
    short: L("From a small blog to this portfolio", "De un blog pequeño a este portafolio", "Vom kleinen Blog zum Portfolio"),
    text: L(
      "My first page was a small, fast blog on my own domain, made when I was just learning how websites work. It has been rebuilt several times since, and today it is this portfolio: three languages, a page for each main project and the path you have just read.",
      "Mi primera página fue un blog pequeño y rápido en mi propio dominio, cuando apenas aprendía cómo funciona un sitio web. Desde entonces la he rehecho varias veces, y hoy es este portafolio: tres idiomas, una página por cada proyecto principal y el camino que acabas de leer.",
      "Meine erste Seite war ein kleiner, schneller Blog auf eigener Domain, als ich gerade erst lernte, wie Websites funktionieren. Seitdem habe ich sie mehrmals neu gebaut. Heute ist sie dieses Portfolio: drei Sprachen, eine Seite je Hauptprojekt und der Weg, den du gerade gelesen hast."),
    learned: [L("Static sites", "Sitios estáticos", "Statische Websites"), L("Own domain", "Dominio propio", "Eigene Domain"), L("Iterating on a design", "Rediseñar y mejorar", "Design weiterentwickeln"), L("Several languages", "Varios idiomas", "Mehrsprachigkeit")] },
];

// Where the data lives, told inside the stage where it changed. Keys are chapter positions, from 0.
export const dataTitle = L("Where the data lives", "Dónde viven los datos", "Wo die Daten liegen");
export const data = {
  4: ["firebase", "Firebase", L("The first ERP stored everything as JSON documents. It got me started, but it did not convince me for this kind of data.", "El primer ERP guardaba todo en documentos JSON. Sirvió para arrancar, pero no me convenció para este tipo de datos.", "Das erste ERP speicherte alles als JSON-Dokumente. Gut zum Starten, für diese Daten hat es mich nicht überzeugt.")],
  7: ["pocketbase", L("PocketBase on my own server", "PocketBase en mi servidor", "PocketBase auf eigenem Server"), L("For small and personal projects I did not want to pay for a dedicated Supabase project each. On a very small private server at netcup I run PocketBase instances.", "Para proyectos pequeños y personales no quería pagar un servidor dedicado en Supabase para cada uno. En un servidor privado muy pequeño en netcup levanto instancias de PocketBase.", "Für kleine und eigene Projekte wollte ich nicht jeweils ein eigenes Supabase bezahlen. Auf einem sehr kleinen privaten Server bei netcup betreibe ich PocketBase-Instanzen.")],
  9: ["supabase", "Supabase", L("Taller moved to Postgres, with related tables: a much better fit for a company’s system.", "Taller pasó a Postgres, con tablas relacionadas: mucho más adecuado para el sistema de una empresa.", "Taller wechselte zu Postgres mit verknüpften Tabellen: viel passender für das System eines Betriebs.")],
};

// Pictures for each chapter, in the same order. logos: files in assets/logos. shots: [src, caption, phone].
const logo = (id, name) => [id, name];
const web = (name, caption) => [`/assets/shots/${name}.jpg`, caption];
const phone = (name, caption, size = [780, 1688]) => [`/assets/shots/${name}.jpg`, caption, size];

export const media = [
  { shots: [web("camino-papel", L("Illustration of how things were recorded", "Ilustración de cómo se registraban las cosas", "Illustration: so wurde früher erfasst"))] },
  { logos: [logo("gmail", "Gmail"), logo("googledrive", "Drive"), logo("googlecalendar", "Calendar"), logo("googlesheets", "Sheets")] },
  { logos: [logo("googlesheets", "Google Sheets")],
    shots: [web("camino-hoja", L("One of the project sheets: same columns and tabs, rebuilt with invented data", "Una de las hojas de proyectos: mismas columnas y pestañas, recreada con datos inventados", "Eine der Projekttabellen: gleiche Spalten und Reiter, mit erfundenen Daten nachgebaut"))] },
  { logos: [logo("codecademy", "Codecademy"), logo("python", "Python")],
    shots: [web("countdown", L("Countdown, a practice project", "Countdown, un proyecto de práctica", "Countdown, ein Übungsprojekt"))] },
  { logos: [logo("claude", "Claude Code"), logo("wix", "Wix"), logo("whatsapp", "WhatsApp API")],
    shots: [web("camino-erp-v1", L("The first ERP, version 1 (sample data)", "El primer ERP, versión 1 (datos de ejemplo)", "Das erste ERP, Version 1 (Beispieldaten)")),
      web("camino-web-antes", L("Before: the workshop’s site on Wix (2025)", "Antes: la web del taller en Wix (2025)", "Vorher: die Website der Werkstatt mit Wix (2025)")),
      web("camino-web-despues", L("After: the site in code, as it looks today", "Después: la web en código, como se ve hoy", "Nachher: die programmierte Website, Stand heute"))] },
  { logos: [logo("googleanalytics", "Google Analytics"), logo("googleads", "Google Ads"), logo("meta", "Meta Business Suite"), logo("googlesearchconsole", "Search Console")] },
  { logos: [logo("stripe", "Stripe"), logo("resend", "Resend")],
    shots: [web("santiago", "Antonio Santiago"), web("milpa", "Milpa")] },
  { logos: [logo("apple", "Mac")],
    shots: [phone("cuentas", "Cuentas"), phone("forma", "Forma", [390, 844]), phone("vialogo", "Vialogo")] },
  { logos: [logo("n8n", "n8n")],
    shots: [web("asolea", L("Asolea’s start page", "La página de inicio de Asolea", "Die Startseite von Asolea")), web("asolea-calculadora", L("The calculator", "La calculadora", "Der Rechner"))] },
  { shots: [web("taller", L("Taller today (sample data). Compare it with version 1 in stage 5", "Taller hoy (datos de ejemplo). Compáralo con la versión 1 de la etapa 5", "Taller heute (Beispieldaten). Zum Vergleich: Version 1 in Etappe 5"))] },
  { logos: [logo("netcup", "netcup"), logo("pocketbase", "PocketBase")],
    shots: [web("scala", "Scala")] },
  { logos: [logo("git", "Git"), logo("github", "GitHub"), logo("vercel", "Vercel"), logo("cloudflare", "Cloudflare"), logo("resend", "Resend")] },
  { cover: 3, logos: [logo("hugo", "Hugo"), logo("netlify", "Netlify"), logo("github", "GitHub Pages")],
    shots: [web("camino-yo-0", L("August 2025: a blog with a ready-made theme", "Agosto de 2025: un blog con un tema ya hecho", "August 2025: ein Blog mit fertigem Theme")),
      web("camino-yo-1", L("March 2026: a first design of my own", "Marzo de 2026: un primer diseño propio", "März 2026: ein erstes eigenes Design")),
      web("camino-yo-2", L("September 2026: refocused on small businesses", "Septiembre de 2026: enfocada a negocios pequeños", "September 2026: auf kleine Betriebe ausgerichtet")),
      web("camino-yo-3", L("Today: the portfolio you are looking at", "Hoy: el portafolio que estás viendo", "Heute: das Portfolio, das du gerade siehst"))] },
];

// Organic Google searches for the workshop's site (Search Console, web search). Weekly totals: [Monday, impressions].
export const search = {
  stage: 5,
  title: L("Appearances in Google, per week", "Apariciones en Google por semana", "Einblendungen bei Google pro Woche"),
  stats: [
    [L("≈340", "≈340", "≈340"), L("≈2,950", "≈2,950", "≈2.950"), L("appearances per week", "apariciones por semana", "Einblendungen pro Woche")],
    [L("≈14", "≈14", "≈14"), L("≈57", "≈57", "≈57"), L("clicks per week", "clics por semana", "Klicks pro Woche")],
  ],
  weeks: [["27.07", 398], ["03.08", 317], ["10.08", 315], ["17.08", 368], ["24.08", 366], ["31.08", 431], ["07.09", 341], ["14.09", 317], ["21.09", 332], ["28.09", 264], ["05.10", 271], ["12.10", 298], ["19.10", 2156], ["26.10", 2904]],
  newFrom: 12,
  before: L("Wix site", "Sitio en Wix", "Wix-Seite"),
  after: L("New site", "Sitio nuevo", "Neue Seite"),
  note: L(
    "Unpaid searches, from Google Search Console, 27 July to 30 October 2026. The last week has five days. The averages compare the 11 weeks before the launch with the 12 days from 19 October: it is an early reading.",
    "Búsquedas sin pago, de Google Search Console, del 27 de julio al 30 de octubre de 2026. La última semana tiene cinco días. Los promedios comparan las 11 semanas previas con los 12 días desde el 19 de octubre: es una primera lectura.",
    "Unbezahlte Suche laut Google Search Console, 27. Juli bis 30. Oktober 2026. Die letzte Woche hat fünf Tage. Die Mittelwerte vergleichen 11 Wochen vorher mit den 12 Tagen ab 19. Oktober: ein erster Zwischenstand."),
};

// The same processes, then and now. Shown in the first stage.
export const processes = {
  stage: 0,
  title: L("The same processes, then and today", "Los mismos procesos, antes y hoy", "Dieselben Abläufe, früher und heute"),
  results: [
    [L("4 h → 1 h", "4 h → 1 h", "4 Std. → 1 Std."), L("weekly payroll. Before, the 4 hours came on top of filling tables every day", "nómina semanal. Antes, esas 4 horas eran además de llenar tablas a diario", "Wochenabrechnung. Früher kamen die 4 Stunden zum täglichen Tabellenpflegen hinzu")],
    [L("Days → minutes", "Días → minutos", "Tage → Minuten"), L("for a material request to be approved and bought", "para que un pedido de material pueda aprobarse y comprarse", "bis eine Materialanfrage freigegeben und gekauft sein kann")],
    [L("6", "6", "6"), L("people use the system all the time", "personas usan el sistema constantemente", "Personen nutzen das System laufend")],
  ],
  head: [L("Process", "Proceso", "Ablauf"), L("Then", "Antes", "Früher"), L("Today, in Taller", "Hoy, en Taller", "Heute, in Taller")],
  rows: [
    [L("Company data", "Datos de la empresa", "Firmendaten"), L("Separate Excel files, nothing in the cloud, data got lost", "Excel separados, nada en la nube, datos perdidos", "Getrennte Excel-Dateien, keine Cloud, Datenverluste"), L("One system with a cloud database", "Un solo sistema con base de datos en la nube", "Ein System mit Datenbank in der Cloud")],
    [L("Sharing information", "Compartir información", "Informationen teilen"), L("Not shared between people", "No se compartía entre las personas", "Wurde nicht geteilt"), L("Each role sees the work that is theirs", "Cada rol ve el trabajo que le toca", "Jede Rolle sieht ihre Arbeit")],
    [L("Requesting material", "Pedir material", "Material anfragen"), L("A paper slip; approval or purchase could take days", "Una hoja de papel; aprobar o comprar podía tomar días", "Ein Zettel; Freigabe oder Kauf konnten Tage dauern"), L("A five-step flow: request, confirm, buy, authorise, receive. It can take minutes", "Un flujo de cinco pasos: pedir, confirmar, comprar, autorizar, recibir. Puede tomar minutos", "Fünf Schritte: anfragen, bestätigen, kaufen, freigeben, empfangen. Teils in Minuten")],
    [L("Attendance and payroll", "Asistencia y nómina", "Anwesenheit und Lohn"), L("Attendance on paper, tables filled in every day and about 4 hours each Friday", "Asistencia en papel, tablas que llenar todos los días y unas 4 horas cada viernes", "Anwesenheit auf Papier, täglich Tabellen pflegen und etwa 4 Stunden jeden Freitag"), L("Recorded in the system. Payroll takes about 1 hour, and the slowest part is counting the cash", "Registrada en el sistema. La nómina toma alrededor de 1 hora y lo más tardado ya es contar el efectivo", "Im System erfasst. Die Abrechnung dauert etwa 1 Stunde, am längsten das Bargeldzählen")],
    [L("Payments and purchases", "Pagos y compras", "Zahlungen und Einkäufe"), L("Confirmed on paper", "Confirmados en papel", "Auf Papier bestätigt"), L("Closed only when received, paid with proof and invoiced", "Se cierran solo cuando están recibidos, pagados con comprobante y facturados", "Abgeschlossen erst, wenn empfangen, belegt bezahlt und abgerechnet")],
  ],
  note: L("Taller replaced the old way step by step, one module at a time. Times are my own approximate estimates.", "Taller fue sustituyendo la forma anterior poco a poco, módulo por módulo. Los tiempos son estimaciones mías, aproximadas.", "Taller hat die alte Arbeitsweise Schritt für Schritt abgelöst, Modul für Modul. Die Zeiten sind meine eigenen Schätzungen."),
};
