// One page per main project. Every [a, b, c] is [English, Español, Deutsch].
// Screenshots come from the real apps, filled with invented data. Never put real customers, prices or names in them.
const L = (en, es, de) => [en, es, de];

export const caseUi = {
  open: L("See the whole project", "Ver el proyecto completo", "Das ganze Projekt ansehen"),
  back: L("All projects", "Todos los proyectos", "Alle Projekte"),
  why: L("Why I built it", "Por qué lo hice", "Warum ich es gebaut habe"),
  can: L("What you can do in it", "Qué puedes hacer en la app", "Was man damit machen kann"),
  role: L("My part", "Mi papel", "Meine Rolle"),
  decisions: L("Decisions I made", "Decisiones que tomé", "Meine Entscheidungen"),
  status: L("Where it stands", "En qué estado está", "Stand heute"),
  sample: L("Real screens of the app, with invented sample data.", "Pantallas reales de la app, con datos de ejemplo inventados.", "Echte Ansichten der App mit erfundenen Beispieldaten."),
  more: L("Other main projects", "Otros proyectos principales", "Weitere Hauptprojekte"),
};

export const cases = {
  taller: {
    why: L(
      "I worked at the workshop as project manager. Quotes, purchasing, hours and payments lived in separate spreadsheets, on paper and in chat threads, so a simple question like “did this job make money?” took hours to answer.",
      "Trabajé en el taller como project manager. Cotizaciones, compras, horas y cobros vivían en hojas de cálculo separadas, en papel y en chats, así que una pregunta tan simple como «¿este trabajo dejó dinero?» tomaba horas contestarla.",
      "Ich habe in der Werkstatt als Projektmanager gearbeitet. Angebote, Einkauf, Stunden und Zahlungen lagen in getrennten Tabellen, auf Papier und in Chats. Eine einfache Frage wie „Hat sich dieser Auftrag gelohnt?“ dauerte Stunden."),
    role: L(
      "I led it as project manager: cleaned and structured the historical data, defined the processes with the team, wrote the requirements, tested with the people who use it and reviewed what was built, using AI-assisted development.",
      "Lo lideré como project manager: limpié y estructuré los datos históricos, definí los procesos con el equipo, escribí los requisitos, probé con quienes lo usan y revisé lo construido, con desarrollo asistido por IA.",
      "Ich habe es als Projektmanager geleitet: historische Daten bereinigt und strukturiert, Abläufe mit dem Team definiert, Anforderungen geschrieben, mit den Nutzern getestet und das Gebaute geprüft, mit KI-gestützter Entwicklung."),
    status: L("In production, used by 10 people, all active in the last 30 days. Built iteratively, replacing older tools one module at a time.", "En producción y en uso por 10 personas, todas activas en los últimos 30 días. Creció de forma iterativa, sustituyendo las herramientas anteriores módulo por módulo.", "Produktiv im Einsatz und von 10 Personen genutzt, alle in den letzten 30 Tagen aktiv. Schrittweise entwickelt und hat die älteren Werkzeuge Modul für Modul ersetzt."),
    metrics: [
      [L("67,478 h", "67.478 h", "67.478 Std."), L("recorded hours on client projects", "horas registradas en proyectos de clientes", "erfasste Stunden in Kundenprojekten")],
      [L("8,496", "8.496", "8.496"), L("daily work entries", "registros diarios de trabajo", "tägliche Arbeitseinträge")],
      [L("118", "118", "118"), L("client projects with logged work", "proyectos de clientes con horas registradas", "Kundenprojekte mit erfasster Arbeit")],
    ],
    metricsNote: L("Historical work log, 2 Jan 2025–9 Dec 2026. Excludes absences and the TLL test project.", "Histórico de trabajo, del 2 ene 2025 al 9 dic 2026. Excluye faltas y el proyecto de prueba TLL.", "Historische Arbeitsprotokolle vom 2. Jan. 2025 bis 9. Dez. 2026. Ohne Abwesenheiten und das Testprojekt TLL."),
    shots: [
      ["/assets/shots/taller.jpg", L("A project: its stage, what was sold and collected, and cost against the quote", "Un proyecto: en qué etapa va, lo vendido y cobrado, y el costo contra lo cotizado", "Ein Projekt: Stand, Verkauftes und Bezahltes, Kosten gegen Angebot")],
    ],
  },
  scala: {
    why: L(
      "Friends of mine who own climbing or CrossFit gyms still run much of their administration in Excel or Google Sheets. I wanted to give them software that keeps members, class times, payments, cash and staff together in the cloud: first what any gym needs, then what is special to each discipline.",
      "Amigos míos que son dueños de gimnasios de escalada o de CrossFit siguen llevando buena parte de su administración en hojas de Excel o de Google. Quise darles un software que reúna en la nube miembros, horarios, pagos, caja y personal: primero lo que necesita cualquier gimnasio y después lo propio de cada disciplina.",
      "Freunde von mir mit Kletterhallen oder CrossFit-Studios verwalten noch vieles in Excel oder Google Sheets. Ich wollte ihnen eine Software geben, die Mitglieder, Kurszeiten, Zahlungen, Kasse und Personal in der Cloud zusammenführt: zuerst das, was jedes Studio braucht, dann das Besondere jeder Disziplin."),
    can: [
      [L("Plan the week", "Organizar la semana", "Die Woche planen"), L("A calendar by day, week or month. Classes repeat, show their instructor and location, and how full they are.", "Calendario por día, semana o mes. Las clases se repiten, muestran instructor y sede, y qué tan llenas están.", "Kalender nach Tag, Woche oder Monat. Kurse wiederholen sich und zeigen Trainer, Standort und Auslastung.")],
      [L("Book and wait in line", "Reservar y formarse en la lista", "Buchen und nachrücken"), L("Members book their classes. The system checks the membership and its limits, and moves the next person up when someone cancels.", "Los miembros reservan sus clases. El sistema revisa membresía y cupos, y sube al siguiente de la lista cuando alguien cancela.", "Mitglieder buchen ihre Kurse. Das System prüft Mitgliedschaft und Kontingent und rückt nach, wenn jemand absagt.")],
      [L("Run the front desk", "Atender la recepción", "Den Empfang führen"), L("Search a person and see at once whether they can come in: membership, debt, signed waiver. Day passes and live headcount.", "Buscas a la persona y ves al momento si puede entrar: membresía, adeudo y responsiva firmada. Pases de día y aforo en vivo.", "Person suchen und sofort sehen, ob sie rein darf: Mitgliedschaft, Schulden, Haftungserklärung. Tagespässe und Live-Belegung.")],
      [L("Charge and close the day", "Cobrar y cerrar el día", "Kassieren und abschließen"), L("Sell products and passes, keep each member’s balance, record expenses and close the cash drawer.", "Vender productos y pases, llevar el saldo de cada miembro, registrar gastos y hacer el corte de caja.", "Produkte und Pässe verkaufen, Salden führen, Ausgaben erfassen und den Kassenabschluss machen.")],
      [L("Pay the team", "Pagar al equipo", "Das Team bezahlen"), L("Hours worked, pay per class or per attendee, fixed salaries and one payroll.", "Horas trabajadas, pago por clase o por asistente, sueldos fijos y una sola nómina.", "Arbeitsstunden, Honorar je Kurs oder Teilnehmer, Festgehälter und eine Abrechnung.")],
    ],
    role: L("It is my own product. I decide what it does, design the flows, direct the AI-assisted development, test it with sample data and publish it.", "Es un producto propio. Decido qué hace, diseño los flujos, dirijo el desarrollo asistido por IA, lo pruebo con datos de ejemplo y lo publico.", "Es ist mein eigenes Produkt. Ich entscheide über den Umfang, entwerfe die Abläufe, steuere die KI-gestützte Entwicklung, teste mit Beispieldaten und veröffentliche."),
    decisions: [
      [L("Not tied to one sport", "No amarrarlo a una disciplina", "Nicht an eine Sportart binden"), L("One common core for any gym. What is special to climbing is added once real gyms confirm they need it.", "Un núcleo común para cualquier gimnasio. Lo propio de la escalada se agrega cuando gimnasios reales confirmen que lo necesitan.", "Ein gemeinsamer Kern für jedes Studio. Kletterspezifisches kommt, wenn echte Hallen den Bedarf bestätigen.")],
      [L("Cash and transfer first", "Primero efectivo y transferencia", "Erst Bargeld und Überweisung"), L("Online payments, tax invoices and automatic WhatsApp were left for later on purpose.", "Dejé para después, a propósito, los cobros en línea, la facturación y el WhatsApp automático.", "Online-Zahlung, Rechnungsstellung und automatisches WhatsApp habe ich bewusst verschoben.")],
      [L("Test apart from real data", "Probar lejos de los datos reales", "Getrennt von echten Daten testen"), L("Every change is tried against a test database before it reaches the public one. Daily backups.", "Cada cambio se prueba contra una base de prueba antes de llegar a la pública. Respaldos diarios.", "Jede Änderung läuft zuerst gegen eine Testdatenbank. Tägliche Sicherungen.")],
    ],
    status: L("A first version is online; no gym uses it yet. Front desk, point of sale, waivers, payroll and several locations work in testing and are still to be published. Next: a pilot with a climbing gym.", "Hay una primera versión en línea; todavía no la usa ningún gimnasio. Recepción, punto de venta, responsivas, nómina y sedes funcionan en pruebas y falta publicarlas. Lo siguiente: un piloto con un gimnasio de escalada.", "Eine erste Version ist online; noch nutzt sie kein Studio. Empfang, Verkauf, Haftungserklärungen, Abrechnung und Standorte laufen im Test und sind noch nicht veröffentlicht. Als Nächstes: ein Pilot mit einer Kletterhalle."),
    shots: [
      ["/assets/shots/scala.jpg", L("The week’s classes, with how full each one is", "Las clases de la semana, con la ocupación de cada una", "Die Kurse der Woche mit Auslastung")],
      ["/assets/shots/scala-inicio.jpg", L("The start page: what needs attention today", "El inicio: lo que hay que atender hoy", "Die Startseite: was heute ansteht")],
      ["/assets/shots/scala-miembros.jpg", L("Members, with status and waiver", "Miembros, con su estado y responsiva", "Mitglieder mit Status und Haftungserklärung")],
    ],
  },
  asolea: {
    why: L(
      "My background is in energy and solar always interested me; at the workshop I also planned its rooftop system. Asolea mixes that knowledge with software. Most people only have their electricity bill and a salesperson’s promise, and I wanted them to see the numbers first.",
      "Mi formación está en energía y la solar siempre me interesó; en el taller además planeé el sistema del techo. Asolea mezcla ese conocimiento con software. La mayoría de la gente solo tiene su recibo de luz y la promesa de un vendedor, y quise que primero pudieran ver los números.",
      "Mein Hintergrund ist Energietechnik, und Solar hat mich immer interessiert; in der Werkstatt habe ich auch die Dachanlage geplant. Asolea verbindet dieses Wissen mit Software. Die meisten haben nur ihre Stromrechnung und das Versprechen eines Verkäufers, und sie sollen zuerst die Zahlen sehen."),
    can: [
      [L("Upload your bill", "Subir tu recibo", "Rechnung hochladen"), L("A PDF or a photo of a CFE bill. AI reads consumption and tariff, and you check them.", "PDF o foto de un recibo de CFE. La IA lee consumo y tarifa, y tú los revisas.", "PDF oder Foto einer CFE-Rechnung. Die KI liest Verbrauch und Tarif, du prüfst sie.")],
      [L("Or calculate without it", "O calcular sin recibo", "Oder ohne Rechnung rechnen"), L("Tariff and what you paid are enough for a first system size, number of panels, savings and payback range.", "Con tu tarifa y lo que pagaste salen un primer tamaño de sistema, número de paneles, ahorro y rango de recuperación.", "Tarif und Betrag genügen für Anlagengröße, Modulanzahl, Ersparnis und Amortisationsspanne.")],
      [L("Keep your receipts", "Guardar tus recibos", "Rechnungen speichern"), L("Sign in with a link by email and combine the bills of several meters.", "Entras con un enlace por correo y puedes juntar los recibos de varios medidores.", "Anmeldung per E-Mail-Link; Rechnungen mehrerer Zähler lassen sich zusammenführen.")],
      [L("Understand before buying", "Entender antes de comprar", "Verstehen vor dem Kauf"), L("Guides and a page that explains how every figure is calculated.", "Guías y una página que explica cómo se calcula cada cifra.", "Ratgeber und eine Seite, die jede Zahl erklärt.")],
    ],
    role: L("My own product, from the question to the published site: what to calculate, which assumptions to show, the design and the AI-assisted development.", "Producto propio, desde la pregunta hasta el sitio publicado: qué calcular, qué supuestos mostrar, el diseño y el desarrollo asistido por IA.", "Eigenes Produkt von der Frage bis zur veröffentlichten Seite: was berechnet wird, welche Annahmen sichtbar sind, Design und KI-gestützte Entwicklung."),
    decisions: [
      [L("An estimate, not a quote", "Una estimación, no una cotización", "Schätzung statt Angebot"), L("Results come with ranges and say what they assume. If the tariff is subsidised, it warns that savings may be smaller.", "Los resultados vienen con rangos y dicen qué suponen. Si la tarifa está subsidiada, avisa que el ahorro puede ser menor.", "Ergebnisse mit Spannen und Annahmen. Bei subventioniertem Tarif der Hinweis, dass weniger gespart werden kann.")],
      [L("Useful without an account", "Útil sin crear cuenta", "Nützlich ohne Konto"), L("The calculator answers right away. Signing in is only needed to keep documents.", "La calculadora responde de inmediato. Solo se pide entrar para guardar documentos.", "Der Rechner antwortet sofort. Ein Login braucht man nur zum Speichern.")],
    ],
    status: L("Online at asolea.app, in Spanish and English.", "En línea en asolea.app, en español e inglés.", "Online unter asolea.app, auf Spanisch und Englisch."),
    shots: [
      ["/assets/shots/asolea-calculadora.jpg", L("The calculator: system size, savings and payback from one payment", "La calculadora: tamaño del sistema, ahorro y recuperación a partir de un pago", "Der Rechner: Anlagengröße, Ersparnis und Amortisation aus einer Zahlung")],
      ["/assets/shots/asolea.jpg", L("The start page", "La página de inicio", "Die Startseite")],
      ["/assets/shots/asolea-guias.jpg", L("Guides that explain the subject", "Guías que explican el tema", "Ratgeber zum Thema")],
    ],
  },
  cuentas: {
    why: L(
      "I built it to keep my finances in order in my shared flat. Subscriptions, instalments and shared expenses end up scattered across cards, apps and chats: you find out about a charge when it has already happened, and who owes whom becomes a guess.",
      "La hice para llevar mis finanzas en la WG. Suscripciones, mensualidades y gastos compartidos terminan repartidos entre tarjetas, apps y chats: te enteras del cargo cuando ya pasó, y quién le debe a quién se vuelve adivinanza.",
      "Entstanden, um meine Finanzen in der WG im Griff zu haben. Abos, Raten und geteilte Ausgaben verteilen sich auf Karten, Apps und Chats: Von einer Abbuchung erfährt man hinterher, und wer wem etwas schuldet, wird geraten."),
    can: [
      [L("See your month", "Ver tu mes", "Den Monat sehen"), L("What you earn, what is already committed and what is left.", "Cuánto ganas, cuánto ya está comprometido y cuánto te queda.", "Was reinkommt, was fest verplant ist und was bleibt.")],
      [L("Know what is coming", "Saber qué viene", "Wissen, was kommt"), L("A calendar of charges up to a year ahead, with a warning before each one and before a free trial starts charging.", "Calendario de cobros hasta un año adelante, con aviso antes de cada uno y antes de que una prueba gratis empiece a cobrar.", "Abbuchungskalender bis ein Jahr im Voraus, mit Warnung vor jeder Zahlung und vor dem Ende einer Testphase.")],
      [L("Split with others", "Dividir con otros", "Mit anderen teilen"), L("Groups and people, equal parts or amounts, who owes what, and settle up.", "Grupos y personas, partes iguales o montos, quién debe qué y quedar a mano.", "Gruppen und Personen, gleiche Teile oder Beträge, wer was schuldet, und ausgleichen.")],
      [L("Keep your data", "Llevarte tus datos", "Daten mitnehmen"), L("Several currencies, a budget per category, and export to CSV or a full backup.", "Varias monedas, presupuesto por categoría y exportación a CSV o respaldo completo.", "Mehrere Währungen, Budget je Kategorie, Export als CSV oder Komplettsicherung.")],
    ],
    role: L("My own app: the idea, the design, the AI-assisted development and running it on my server.", "App propia: la idea, el diseño, el desarrollo asistido por IA y mantenerla en mi servidor.", "Eigene App: Idee, Design, KI-gestützte Entwicklung und Betrieb auf meinem Server."),
    decisions: [
      [L("Try it before typing anything", "Probarla antes de capturar nada", "Ausprobieren ohne Tippen"), L("A new account can load an example and play with it, then start clean.", "Una cuenta nueva puede cargar un ejemplo, jugar con él y después empezar de cero.", "Ein neues Konto kann ein Beispiel laden und danach leer beginnen.")],
      [L("Phone first, Mac too", "Primero el celular, también en Mac", "Erst Handy, auch Mac"), L("An installable web app that also opens without connection, plus a native Mac app.", "Una web app instalable que también abre sin conexión, y una app para Mac.", "Installierbare Web-App, die auch offline öffnet, plus Mac-App.")],
    ],
    status: L("Online at cuentas.milpa.cloud, in Spanish and English.", "En línea en cuentas.milpa.cloud, en español e inglés.", "Online unter cuentas.milpa.cloud, auf Spanisch und Englisch."),
    shots: [
      ["/assets/shots/cuentas.jpg", L("Your month", "Tu mes", "Dein Monat")],
      ["/assets/shots/cuentas-calendario.jpg", L("Upcoming charges", "Próximos cobros", "Anstehende Abbuchungen")],
      ["/assets/shots/cuentas-compartido.jpg", L("Shared expenses", "Gastos compartidos", "Geteilte Ausgaben")],
    ],
  },
  vialogo: {
    why: L(
      "Language learning is easier to remember when words are connected to the places, habits and small social rules where people use them. Vialogo turns everyday situations into a guided route through language and culture.",
      "Aprender un idioma se vuelve más memorable cuando las palabras se conectan con los lugares, hábitos y pequeñas reglas sociales donde se usan. Vialogo convierte situaciones cotidianas en un recorrido guiado por el idioma y la cultura.",
      "Sprachen lernt man leichter, wenn Wörter mit den Orten, Gewohnheiten und kleinen sozialen Regeln verbunden sind, in denen sie verwendet werden. Vialogo macht Alltagssituationen zu einem geführten Weg durch Sprache und Kultur."),
    can: [
      [L("Start with a scene", "Empieza con una escena", "Mit einer Szene starten"), L("Meet a familiar everyday situation and see where the language appears in context.", "Encuentra una situación cotidiana y observa cómo aparece el idioma en contexto.", "Eine vertraute Alltagssituation erleben und sehen, wie Sprache darin vorkommt.")],
      [L("Read between the lines", "Leer entre líneas", "Zwischen den Zeilen lesen"), L("Connect useful words with customs, local meaning and the logic behind an expression.", "Conecta palabras útiles con costumbres, significados locales y la lógica de una expresión.", "Nützliche Wörter mit Gewohnheiten, lokaler Bedeutung und der Logik einer Redewendung verbinden.")],
      [L("Follow a route", "Seguir un recorrido", "Einem Lernpfad folgen"), L("Move from language foundations towards everyday fluency and cultural nuance.", "Avanza desde los fundamentos del idioma hacia la vida cotidiana y sus matices culturales.", "Von den Grundlagen zu Alltagssprache und kulturellen Nuancen weitergehen.")],
    ],
    role: L("I shaped the product concept and learning structure, developed its visual identity and built the web experience with AI-assisted implementation. The landing page is online while the learning app continues in development.", "Definí el concepto y la estructura de aprendizaje, desarrollé su identidad visual y construí la experiencia web con desarrollo asistido por IA. La landing page ya está en línea y la app de aprendizaje sigue en desarrollo.", "Ich habe Produktidee und Lernstruktur ausgearbeitet, die visuelle Identität entwickelt und die Web-Erfahrung KI-gestützt umgesetzt. Die Landingpage ist online, während die Lern-App weiterentwickelt wird."),
    decisions: [
      [L("Context before translation", "Primero el contexto", "Kontext vor Übersetzung"), L("Begin with a real situation, then explain the language and cultural detail that help it make sense.", "Primero una situación real; después, el idioma y los detalles culturales que ayudan a entenderla.", "Zuerst eine Alltagssituation, dann Sprache und kulturelle Hinweise, die sie verständlich machen.")],
      [L("A brand that can grow", "Una marca que puede crecer", "Eine Marke, die wachsen kann"), L("The identity is about language and culture broadly. German for Spanish speakers is the first learning route.", "La identidad abarca idiomas y culturas. Alemán para hispanohablantes es el primer recorrido.", "Die Marke steht allgemein für Sprache und Kultur. Deutsch für Spanischsprachige ist der erste Lernpfad.")],
      [L("Short, guided steps", "Pasos breves y guiados", "Kurze, geführte Schritte"), L("A clear sequence makes it easy to pause, continue later and keep learning at your own pace.", "Una secuencia clara facilita hacer una pausa, volver después y aprender a tu propio ritmo.", "Eine klare Abfolge macht Pausen, späteres Fortsetzen und Lernen im eigenen Tempo einfach.")],
    ],
    status: L("The Vialogo landing page is online. The interactive learning app is still in development.", "La landing page de Vialogo está en línea. La app interactiva de aprendizaje sigue en desarrollo.", "Die Vialogo-Landingpage ist online. Die interaktive Lern-App befindet sich noch in Entwicklung."),
    sample: L("Landing page screenshot from the live Vialogo site.", "Captura de la landing page del sitio en línea de Vialogo.", "Screenshot der Live-Landingpage von Vialogo."),
    shots: [
      ["/assets/shots/vialogo-landing.png", L("The live landing page introduces Vialogo’s context-first approach.", "La landing page presenta el enfoque de Vialogo, que parte del contexto.", "Die Live-Landingpage zeigt Vialogos kontextorientierten Ansatz."), [1440, 1000]],
    ],
  },
};
