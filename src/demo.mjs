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
    caption: L("Operational records brought into one system", "Registros operativos reunidos en un sistema", "Betriebliche Daten in einem System zusammengeführt"),
    hub: L("Shared system", "Sistema compartido", "Gemeinsames System"),
    before: L("Projects, purchases, materials and hours were spread across files, forms and messages.", "Proyectos, compras, materiales y horas estaban repartidos entre archivos, formularios y mensajes.", "Projekte, Einkäufe, Material und Stunden waren über Dateien, Formulare und Nachrichten verteilt."),
    after: L("I shaped a shared system around the work: connected records, clear ownership and a current project view.", "Organicé un sistema compartido alrededor del trabajo: registros vinculados, responsables claros y una vista actualizada de los proyectos.", "Ich habe ein gemeinsames System entlang der Abläufe gestaltet: verknüpfte Einträge, klare Zuständigkeiten und einen aktuellen Projektüberblick."),
    badge: L("3 versions · from spreadsheets to production software", "3 versiones · de hojas de cálculo a software en producción", "3 Versionen · von Tabellen zu produktiver Software"),
    logos: ["supabase", "vercel", "github"],
    pieces: [
      ["doc", "quotes.xlsx", L("Quotes", "Cotizaciones", "Angebote"), L("Versions, costs and estimated hours linked to each project.", "Versiones, costos y horas estimadas vinculadas con cada proyecto.", "Versionen, Kosten und geplante Stunden je Projekt.")],
      ["flag", "projects_v3.xlsx", L("Projects", "Proyectos", "Projekte"), L("Status, assigned people and next actions in one view.", "Estado, responsables y próximas acciones en una vista.", "Status, Zuständigkeiten und nächste Aufgaben in einer Übersicht.")],
      ["cart", "orders.xlsx", L("Purchasing", "Compras", "Einkauf"), L("From request to quote, approval and order.", "De la solicitud a la cotización, la autorización y el pedido.", "Von der Anfrage über Angebot und Freigabe zur Bestellung.")],
      ["box", "materials_final.xlsx", L("Materials", "Materiales", "Material"), L("Stock levels and project allocations stay connected.", "Las existencias y las asignaciones a proyectos quedan vinculadas.", "Bestände und Projektzuordnungen bleiben verknüpft.")],
      ["clock", "hours.xlsx", L("Hours", "Horas", "Stunden"), L("Recorded and estimated hours can be compared.", "Las horas registradas pueden compararse con las estimadas.", "Erfasste und geplante Stunden lassen sich vergleichen.")],
      ["coin", "cash_final.xlsx", L("Finance", "Finanzas", "Finanzen"), L("Entries that are far easier to reconcile.", "Movimientos mucho más fáciles de conciliar.", "Buchungen, die sich viel leichter abstimmen lassen.")],
    ],
  },
  {
    tab: L("Automation", "Automatización", "Automatisierung"), layout: "flow",
    hub: L("", "", ""),
    caption: L("Project intake with conditional routing and follow-up", "Recepción de proyectos con rutas condicionales y seguimiento", "Projektaufnahme mit bedingter Weiterleitung und Rückfragen"),
    before: L("Project requests arrive through different channels and may be missing key details.", "Las solicitudes llegan por distintos canales y pueden carecer de datos importantes.", "Projektanfragen kommen über verschiedene Kanäle und enthalten möglicherweise wichtige Lücken."),
    after: L("The workflow checks required fields, routes complete requests, and follows up on missing details before checking again.", "El flujo revisa los campos obligatorios, dirige las solicitudes completas y pide los datos faltantes antes de volver a validarlas.", "Der Ablauf prüft Pflichtangaben, leitet vollständige Anfragen weiter und fragt fehlende Informationen nach, bevor erneut geprüft wird."),
    badge: L("Illustrative automation · branches + follow-up", "Automatización ilustrativa · bifurcaciones y seguimiento", "Beispielhafte Automatisierung · Verzweigungen und Rückfragen"),
    logos: ["cloudflare", "supabase", "resend"],
    pieces: [
      ["chat", L("new request", "nueva solicitud", "neue Anfrage"), L("Intake", "Entrada", "Eingang"), L("A new project request starts the workflow.", "Una nueva solicitud inicia el flujo.", "Eine neue Projektanfrage startet den Ablauf.")],
      ["gauge", L("fields mixed", "campos mezclados", "Felder ungeordnet"), L("Check details", "Revisar datos", "Angaben prüfen"), L("Required details are checked and normalized.", "Se revisan y normalizan los datos obligatorios.", "Pflichtangaben werden geprüft und vereinheitlicht.")],
      ["flag", L("complete?", "¿completo?", "vollständig?"), L("Branch", "Bifurcación", "Verzweigung"), L("Complete and incomplete requests follow different paths.", "Las solicitudes completas e incompletas siguen rutas distintas.", "Vollständige und unvollständige Anfragen nehmen unterschiedliche Wege.")],
      ["box", L("untracked request", "solicitud sin registrar", "Anfrage nicht erfasst"), L("Log request", "Registrar solicitud", "Anfrage erfassen"), L("Complete requests are saved and routed to the right team.", "Las solicitudes completas se registran y envían al equipo adecuado.", "Vollständige Anfragen werden gespeichert und ans zuständige Team geleitet.")],
      ["mail", L("summary ready", "resumen listo", "Zusammenfassung bereit"), L("Notify team", "Avisar al equipo", "Team benachrichtigen"), L("The responsible team receives a summary and next action.", "El equipo responsable recibe un resumen y la siguiente acción.", "Das zuständige Team erhält eine Zusammenfassung und den nächsten Schritt.")],
      ["people", L("missing fields", "faltan datos", "Angaben fehlen"), L("Request details", "Pedir datos", "Angaben anfragen"), L("Missing details trigger a follow-up and return for validation.", "Los datos faltantes generan un seguimiento y vuelven a validarse.", "Fehlende Angaben lösen eine Rückfrage aus und werden erneut geprüft.")],
    ],
  },
  {
    tab: L("AI", "IA", "KI"), layout: "funnel",
    caption: L("AI-assisted document processing with human review", "Procesamiento de documentos con IA y revisión humana", "KI-gestützte Dokumentenverarbeitung mit menschlicher Prüfung"),
    hub: L("AI", "IA", "KI"),
    before: L("Bills, supplier quotes, photos and notes arrive in formats that are difficult to compare.", "Recibos, cotizaciones, fotos y notas llegan en formatos difíciles de comparar.", "Rechnungen, Lieferantenangebote, Fotos und Notizen kommen in schwer vergleichbaren Formaten an."),
    after: L("AI extracts key fields into a structured draft; a person verifies uncertain or missing values before use.", "La IA extrae los datos clave en un borrador estructurado; una persona verifica los valores dudosos o faltantes antes de usarlos.", "Die KI überträgt wichtige Angaben in einen strukturierten Entwurf; eine Person prüft unklare oder fehlende Werte vor der Nutzung."),
    badge: L("Illustrative AI workflow · human review", "Flujo ilustrativo con IA · revisión humana", "Beispielhafter KI-Ablauf · menschliche Prüfung"),
    logos: ["n8n", "cloudflare", "pocketbase"],
    pieces: [
      ["doc", L("bill_scan.pdf", "recibo.pdf", "rechnung.pdf"), L("Electricity bill", "Recibo de luz", "Stromrechnung"), L("Consumption and tariff are extracted for a first estimate.", "Se extraen consumo y tarifa para una primera estimación.", "Verbrauch und Tarif werden für eine erste Schätzung erfasst.")],
      ["doc", "quote_02.pdf", L("Supplier quote", "Cotización", "Lieferantenangebot"), L("Prices and specifications become comparable fields.", "Precios y especificaciones se convierten en campos comparables.", "Preise und Spezifikationen werden vergleichbar strukturiert.")],
      ["image", "site_photo.jpg", L("Site photo", "Foto del sitio", "Standortfoto"), L("Images stay linked to the source record for review.", "Las imágenes quedan vinculadas al registro original para revisarlas.", "Bilder bleiben zur Prüfung mit dem Quelldatensatz verknüpft.")],
      ["sun", "?? kWp · €…", L("Project values", "Datos del proyecto", "Projektwerte"), L("Key figures are organized for comparison.", "Las cifras clave se organizan para compararlas.", "Kennzahlen werden für den Vergleich strukturiert.")],
      ["gauge", "18.4? · 0?", L("Check fields", "Revisar datos", "Angaben prüfen"), L("Missing or inconsistent values are flagged for a person.", "Los valores faltantes o incoherentes se marcan para revisión humana.", "Fehlende oder uneinheitliche Werte werden zur menschlichen Prüfung markiert.")],
      ["doc", "review_draft.json", L("Review draft", "Borrador por revisar", "Entwurf prüfen"), L("A structured draft keeps source documents and extracted values together.", "Un borrador estructurado mantiene juntos los documentos y los datos extraídos.", "Ein strukturierter Entwurf führt Quelldokumente und extrahierte Werte zusammen.")],
    ],
  },
  {
    tab: L("Data", "Datos", "Daten"), layout: "funnel", vertical: true,
    caption: L("From inconsistent records to clear trends", "De registros inconsistentes a tendencias claras", "Von uneinheitlichen Datensätzen zu klaren Trends"),
    hub: L("Decision view", "Vista para decidir", "Entscheidungsübersicht"),
    before: L("Exports mix date formats, labels and incomplete values, making comparisons unreliable.", "Las exportaciones mezclan formatos de fecha, etiquetas y datos incompletos, lo que dificulta comparar.", "Exporte mischen Datumsformate, Bezeichnungen und unvollständige Werte und erschweren Vergleiche."),
    after: L("I clean and structure the records, then use charts to make patterns, outliers and changes easier to discuss.", "Limpio y organizo los datos, y después uso gráficas para facilitar la conversación sobre patrones, valores atípicos y cambios.", "Ich bereinige und strukturiere die Daten und mache Muster, Ausreißer und Veränderungen mit Diagrammen leichter besprechbar."),
    badge: L("Illustrative analysis · structured records → trends", "Análisis ilustrativo · registros organizados → tendencias", "Beispielanalyse · strukturierte Daten → Trends"),
    logos: ["googlesearchconsole", "googleanalytics", "googleads", "meta"],
    pieces: [
      ["search", "17-04-26 · grp_04", L("Dates", "Fechas", "Daten"), L("Mixed formats are standardized before analysis.", "Los formatos mezclados se normalizan antes del análisis.", "Gemischte Formate werden vor der Analyse vereinheitlicht.")],
      ["flag", "cat_04 · cat_04b", L("Categories", "Categorías", "Kategorien"), L("Similar labels are grouped for a fair comparison.", "Las etiquetas similares se agrupan para compararlas correctamente.", "Ähnliche Bezeichnungen werden für faire Vergleiche gruppiert.")],
      ["people", "NULL · ??", L("Missing values", "Datos faltantes", "Fehlende Werte"), L("Unknown values are identified rather than hidden.", "Los valores desconocidos se identifican en vez de ocultarlos.", "Unbekannte Werte werden sichtbar gemacht statt verborgen.")],
      ["clock", "per=5 · 58/61", L("Time series", "Serie de tiempo", "Zeitreihe"), L("Records arranged by date reveal change over time.", "Los registros ordenados por fecha muestran los cambios.", "Chronologisch geordnete Daten zeigen Veränderungen im Zeitverlauf.")],
      ["coin", "€2.340? · 17.04", L("Measures", "Medidas", "Messwerte"), L("Values are checked and aligned to common units.", "Los valores se revisan y se expresan en unidades comunes.", "Werte werden geprüft und auf gemeinsame Einheiten gebracht.")],
      ["gauge", "row__3 · val??", L("Trend view", "Tendencias", "Trends"), L("Charts help teams see patterns and decide what to investigate.", "Las gráficas ayudan a ver patrones y decidir qué investigar.", "Diagramme helfen Teams, Muster zu erkennen und nächste Fragen abzuleiten.")],
    ],
  },
  {
    tab: L("Product", "Producto", "Produkt"), layout: "app",
    hub: L("", "", ""),
    caption: L("Project workspace · illustrative software", "Espacio de proyecto · software ilustrativo", "Projektarbeitsraum · beispielhafte Software"),
    before: L("Tasks, owners, milestones and decisions were scattered across files and message threads.", "Las tareas, responsables, fechas y decisiones estaban repartidos entre archivos y mensajes.", "Aufgaben, Zuständigkeiten, Meilensteine und Entscheidungen waren über Dateien und Nachrichten verteilt."),
    after: L("A shared workspace connects scope, owners, milestones, files and decisions so the team can follow progress and next actions.", "Un espacio compartido conecta alcance, responsables, fechas, archivos y decisiones para que el equipo pueda seguir el avance y las próximas acciones.", "Ein gemeinsamer Arbeitsraum verbindet Umfang, Zuständigkeiten, Meilensteine, Dateien und Entscheidungen, damit das Team Fortschritt und nächste Aufgaben nachverfolgen kann."),
    badge: L("Illustrative project workspace", "Espacio de proyecto ilustrativo", "Beispielhafter Projektarbeitsraum"),
    logos: ["pocketbase", "netcup", "github"],
    pieces: [
      ["people", "projects_v3.xlsx", L("Projects", "Proyectos", "Projekte"), L("Scope, owner and current status for each project.", "Alcance, responsable y estado actual de cada proyecto.", "Umfang, Zuständigkeit und Status je Projekt.")],
      ["clock", "chat: update?", L("Tasks", "Tareas", "Aufgaben"), L("Actions assigned to an owner with a due date.", "Acciones asignadas a una persona con fecha límite.", "Aufgaben mit Zuständigkeit und Termin.")],
      ["flag", "dates_v3.xlsx", L("Milestones", "Hitos", "Meilensteine"), L("Key dates and delivery progress.", "Fechas clave y avance de entregables.", "Wichtige Termine und Lieferfortschritt.")],
      ["cart", "team_map.csv", L("Team", "Equipo", "Team"), L("People involved and their responsibilities.", "Personas involucradas y sus responsabilidades.", "Beteiligte und ihre Zuständigkeiten.")],
      ["coin", "handover_v2.pdf", L("Documents", "Documentos", "Dokumente"), L("Files stay with the relevant project.", "Los archivos quedan vinculados con el proyecto.", "Dateien bleiben beim jeweiligen Projekt.")],
      ["chat", "decisions.docx", L("Decisions", "Decisiones", "Entscheidungen"), L("Agreements and next actions are recorded for the team.", "Los acuerdos y próximos pasos quedan registrados para el equipo.", "Vereinbarungen und nächste Schritte werden fürs Team festgehalten.")],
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
