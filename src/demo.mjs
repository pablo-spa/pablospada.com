// The before / after demo on the home page: five kinds of work, told with the same six pieces.
// Every [a, b, c] is [English, Español, Deutsch]. Only things that exist in a real project.
const L = (...x) => x;

export const demoUi = {
  title: L("What I do, before and after", "Lo que hago, antes y después", "Was ich mache, vorher und nachher"),
  pause: L("Pause", "Pausar", "Pausieren"),
  play: L("Play", "Reproducir", "Abspielen"),
};

// A piece is [icon, loose name before, name after, explanation].
export const scenarios = [
  {
    tab: L("Operations", "Operaciones", "Abläufe"), layout: "hub",
    caption: L("A furniture workshop in Oaxaca", "Un taller de muebles en Oaxaca", "Eine Möbelwerkstatt in Oaxaca"),
    hub: L("One system", "Un sistema", "Ein System"),
    before: L("Much of the work ran on separate spreadsheets. Each area kept its own version.", "Buena parte del trabajo vivía en hojas de cálculo separadas. Cada área tenía su propia versión.", "Vieles lief in einzelnen Excel-Dateien. Jeder Bereich pflegte seine eigene Version."),
    after: L("Step by step, the data came together in one system.", "Paso a paso, los datos se unieron en un solo sistema.", "Schritt für Schritt kamen die Daten in einem System zusammen."),
    badge: L("Payroll: 4 h → 1 h", "Nómina: 4 h → 1 h", "Abrechnung: 4 Std. → 1 Std."),
    logos: ["supabase", "vercel", "github"],
    pieces: [
      ["doc", "quotes.xlsx", L("Quotes", "Cotizaciones", "Angebote"), L("Prices and hours estimated from the same data the workshop records.", "Precios y horas estimados con los mismos datos que registra el taller.", "Preise und Stunden aus denselben Daten, die die Werkstatt erfasst.")],
      ["flag", "jobs_v3.xlsx", L("Projects", "Proyectos", "Aufträge"), L("Each order with its status, materials and people.", "Cada encargo con su estado, materiales y personas.", "Jeder Auftrag mit Status, Material und Beteiligten.")],
      ["cart", "orders.xlsx", L("Purchasing", "Compras", "Einkauf"), L("From request to quote, approval and order.", "De la solicitud a la cotización, la autorización y el pedido.", "Von der Anfrage über Angebot und Freigabe zur Bestellung.")],
      ["box", "stock (copy).xlsx", L("Inventory", "Inventario", "Lager"), L("What is in stock and which job it belongs to.", "Qué hay en existencia y para qué proyecto es.", "Was vorrätig ist und zu welchem Auftrag es gehört.")],
      ["clock", "hours.xlsx", L("Production", "Producción", "Fertigung"), L("Real working hours, compared with the quoted ones.", "Horas reales de trabajo, comparadas con las cotizadas.", "Tatsächliche Stunden im Vergleich zum Angebot.")],
      ["coin", "cash_final.xlsx", L("Finance", "Finanzas", "Finanzen"), L("Entries that are far easier to reconcile.", "Movimientos mucho más fáciles de conciliar.", "Buchungen, die sich viel leichter abstimmen lassen.")],
    ],
  },
  {
    tab: L("Automation", "Automatización", "Automatisierung"), layout: "flow",
    caption: L("Customer enquiries on a website", "Consultas de clientes en una web", "Kundenanfragen über eine Website"),
    before: L("Every enquiry arrives differently and someone has to read them all to know which are worth it.", "Cada consulta llega distinta y alguien tiene que leerlas todas para saber cuáles valen la pena.", "Jede Anfrage kommt anders an, und jemand muss alle lesen, um die passenden zu finden."),
    after: L("A form asks, scores and records, and the team receives each request with its priority.", "Un formulario pregunta, califica y registra, y el equipo recibe cada consulta con su prioridad.", "Ein Formular fragt, bewertet und speichert; das Team erhält jede Anfrage mit Priorität."),
    badge: L("Less time on projects that don’t fit", "Menos tiempo en proyectos que no convienen", "Weniger Zeit für unpassende Projekte"),
    logos: ["cloudflare", "supabase", "resend"],
    pieces: [
      ["chat", L("“how much?”", "«¿cuánto sale?»", "„was kostet?“"), L("Form", "Formulario", "Formular"), L("Short questions about the project.", "Preguntas cortas sobre el proyecto.", "Kurze Fragen zum Projekt.")],
      ["gauge", L("no details", "sin detalles", "ohne Details"), L("Score", "Puntaje", "Punktzahl"), L("Each answer counts toward a score.", "Cada respuesta suma a un puntaje.", "Jede Antwort zählt zur Punktzahl.")],
      ["box", L("lost email", "correo perdido", "verlorene Mail"), L("Record", "Registro", "Eintrag"), L("Saved in the database, so nothing gets lost.", "Se guarda en la base de datos y nada se pierde.", "In der Datenbank gespeichert, nichts geht verloren.")],
      ["flag", L("urgent??", "¿¿urgente??", "dringend??"), L("Priority", "Prioridad", "Priorität"), L("High, medium or low.", "Alta, media o baja.", "Hoch, mittel oder niedrig.")],
      ["mail", L("photo.jpg", "foto.jpg", "foto.jpg"), L("Email", "Correo", "E-Mail"), L("The team gets the summary and the files.", "El equipo recibe el resumen y los archivos.", "Das Team erhält Zusammenfassung und Dateien.")],
      ["people", L("who answers?", "¿quién contesta?", "wer antwortet?"), L("Team", "Equipo", "Team"), L("The people in charge decide what to take on.", "Las personas encargadas deciden qué tomar.", "Die Verantwortlichen entscheiden, was sie annehmen.")],
    ],
  },
  {
    tab: L("AI", "IA", "KI"), layout: "funnel",
    caption: L("AI that turns loose input into data", "IA que convierte lo suelto en datos", "KI macht aus Rohem Daten"),
    hub: L("AI", "IA", "KI"),
    before: L("Bills, photos and sentences that someone would have to type up by hand.", "Recibos, fotos y frases que alguien tendría que capturar a mano.", "Rechnungen, Fotos und Sätze, die jemand abtippen müsste."),
    after: L("AI reads them and returns something ready to use. A person checks it.", "La IA los lee y devuelve algo listo para usar. Una persona lo revisa.", "Die KI liest sie und liefert etwas Fertiges. Ein Mensch prüft es."),
    badge: L("Asolea · Cuali · workshop website", "Asolea · Cuali · web del taller", "Asolea · Cuali · Website"),
    logos: ["n8n", "cloudflare", "pocketbase"],
    pieces: [
      ["doc", L("power bill", "recibo de luz", "Stromrechnung"), L("Bill photo", "Foto del recibo", "Rechnungsfoto"), L("Asolea reads a Mexican electricity bill.", "Asolea lee un recibo de luz mexicano.", "Asolea liest eine mexikanische Stromrechnung.")],
      ["chat", L("“two eggs…”", "«dos huevos…»", "„zwei Eier…“"), L("A sentence", "Una frase", "Ein Satz"), L("Cuali takes a meal described in one sentence.", "Cuali recibe una comida descrita en una frase.", "Cuali nimmt eine Mahlzeit in einem Satz.")],
      ["image", "IMG_4821.jpg", L("Work photos", "Fotos de obra", "Werkfotos"), L("Photos from the workshop.", "Fotos del taller.", "Fotos aus der Werkstatt.")],
      ["sun", "?", L("Solar estimate", "Ahorro solar", "Solarschätzung"), L("A first estimate of system size and savings.", "Una primera estimación de tamaño y ahorro.", "Eine erste Schätzung von Größe und Ersparnis.")],
      ["gauge", "?", L("Nutrients", "Nutrientes", "Nährwerte"), L("Calories, protein and fibre counted.", "Calorías, proteína y fibra contadas.", "Kalorien, Eiweiß und Ballaststoffe gezählt.")],
      ["doc", "?", L("Web text", "Texto para la web", "Webtext"), L("A draft to publish with the photos.", "Un borrador para publicar con las fotos.", "Ein Entwurf zum Veröffentlichen.")],
    ],
  },
  {
    tab: L("Web", "Web", "Web"), layout: "funnel", vertical: true,
    caption: L("A website that gets found", "Una web que se encuentra", "Eine Website, die gefunden wird"),
    hub: L("Your site", "Tu web", "Die Seite"),
    before: L("A site hardly anyone reaches, and no idea what people do there.", "Una página a la que casi nadie llega y sin saber qué hace la gente en ella.", "Eine Seite, die kaum jemand erreicht, ohne Wissen, was dort passiert."),
    after: L("People arrive from search and ads, write easily, and the numbers show what works.", "La gente llega por búsquedas y anuncios, escribe fácil y las cifras muestran qué funciona.", "Besucher kommen über Suche und Anzeigen, schreiben leicht, Zahlen zeigen, was wirkt."),
    badge: L("Google clicks: ≈14 → ≈57 a week", "Clics de Google: ≈14 → ≈57 por semana", "Google-Klicks: ≈14 → ≈57 pro Woche"),
    logos: ["googlesearchconsole", "googleanalytics", "googleads", "meta"],
    pieces: [
      ["search", L("page 5", "página 5", "Seite 5"), L("Search", "Búsquedas", "Suche"), L("Pages written so Google understands each service.", "Páginas escritas para que Google entienda cada servicio.", "Seiten, die Google je Leistung versteht.")],
      ["flag", L("old flyer", "volante viejo", "alter Flyer"), L("Ads", "Anuncios", "Anzeigen"), L("Google Ads.", "Google Ads.", "Google Ads.")],
      ["people", L("likes?", "¿likes?", "Likes?"), L("Social", "Redes", "Social"), L("Meta Business Suite.", "Meta Business Suite.", "Meta Business Suite.")],
      ["chat", L("no button", "sin botón", "kein Knopf"), "WhatsApp", L("Writing is one tap away.", "Escribir queda a un toque.", "Schreiben mit einem Tipp.")],
      ["doc", L("nothing", "nada", "nichts"), L("Enquiries", "Consultas", "Anfragen"), L("A form that sorts requests.", "Un formulario que ordena las consultas.", "Ein Formular, das Anfragen sortiert.")],
      ["gauge", L("guessing", "adivinar", "raten"), L("Analytics", "Analítica", "Analyse"), L("What people look for and where they leave.", "Qué buscan las personas y dónde se van.", "Was gesucht wird und wo man abspringt.")],
    ],
  },
  {
    tab: L("Product", "Producto", "Produkt"), layout: "app",
    caption: L("Scala: software for gyms", "Scala: software para gimnasios", "Scala: Software für Studios"),
    before: L("A gym run with spreadsheets, chats and a notebook at the front desk.", "Un gimnasio llevado con hojas, chats y una libreta en recepción.", "Ein Studio mit Tabellen, Chats und einem Heft am Empfang."),
    after: L("The daily operation in one app, defined together with the people who run gyms.", "La operación diaria en una sola app, definida con quienes llevan gimnasios.", "Der Alltag in einer App, entworfen mit Studiobetreibern."),
    badge: L("Prototype online", "Prototipo en línea", "Prototyp online"),
    logos: ["pocketbase", "netcup", "github"],
    pieces: [
      ["people", "socios.xlsx", L("Members", "Miembros", "Mitglieder"), L("Who is in, and with which plan.", "Quién está inscrito y con qué plan.", "Wer dabei ist und mit welchem Tarif.")],
      ["clock", L("chat group", "grupo de chat", "Chatgruppe"), L("Bookings", "Reservas", "Buchungen"), L("Classes with their places.", "Clases con sus lugares.", "Kurse mit Plätzen.")],
      ["flag", L("notebook", "libreta", "Heft"), L("Attendance", "Asistencia", "Anwesenheit"), L("Check-in at reception.", "Registro en recepción.", "Check-in am Empfang.")],
      ["cart", L("cash box", "caja chica", "Kasse"), L("Sales", "Ventas", "Verkauf"), L("What is sold at the desk.", "Lo que se vende en recepción.", "Verkäufe am Empfang.")],
      ["coin", "pagos (2).xlsx", L("Memberships", "Membresías", "Beiträge"), L("Plans and when they expire.", "Planes y cuándo vencen.", "Tarife und Laufzeiten.")],
      ["chat", "DMs", L("Leads", "Prospectos", "Interessenten"), L("People who asked and have not joined yet.", "Quienes preguntaron y aún no entran.", "Wer gefragt hat und noch fehlt.")],
    ],
  },
];

export const pieceIcons = {
  doc: '<path d="M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5"/>',
  flag: '<path d="M6 21V4M6 4h11l-2 4 2 4H6"/>',
  cart: '<path d="M3 4h2l2 11h11l2-8H6"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
  box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M15 9c-1-2-6-2-6 0s6 2 6 4-5 3-6 1M12 6v12"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  gauge: '<path d="M4 17a8 8 0 1116 0M12 17l4-5"/>',
  mail: '<path d="M3 6h18v12H3zM3 7l9 7 9-7"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5M16 5a3 3 0 010 6M18 15c2 1 3 3 3 5"/>',
  image: '<path d="M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4"/><circle cx="15" cy="9" r="1.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M16 16l5 5"/>',
};
