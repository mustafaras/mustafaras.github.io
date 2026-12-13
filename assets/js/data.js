/* ==========================================================================
   Single source of truth for site content — English, Turkish and German.
   Edit this file to update every page in all three languages.
   Any field that differs per language is an object: { en: "…", tr: "…", de: "…" }.
   Keys inside CATEGORY_LABELS, the project "category" field and data-* attributes
   stay English: they drive figures, CSS accents and URLs, so only visible text
   is translated.
   ========================================================================== */

/* Identity, contact and keywords. */
window.SITE = {
  name: "Mustafa Raşit Şahin",
  short: "Mustafa Raşit",
  handle: "mustafaras",
  location: { en: "Ankara, Türkiye", tr: "Ankara, Türkiye", de: "Ankara, Türkei" },
  email: "mustafarasit@gmail.com",
  academicEmail: "rsahin@metu.edu.tr",
  orcid: "0009-0001-4809-3950",
  links: {
    github: "https://github.com/mustafaras",
    linkedin: "https://www.linkedin.com/in/mustafarasit/",
    orcid: "https://orcid.org/0009-0001-4809-3950"
  },
  roles: {
    en: ["Urban morphology", "Spatial complexity", "Agentic AI", "Scientific visualisation"],
    tr: ["Kentsel morfoloji", "Mekânsal karmaşıklık", "Etmen tabanlı YZ", "Bilimsel görselleştirme"],
    de: ["Urbane Morphologie", "Räumliche Komplexität", "Agentische KI", "Wissenschaftliche Visualisierung"]
  },
  keywords: {
    en: [
      "sub-fractal scaling",
      "urban morphology",
      "space syntax",
      "statistical mechanics",
      "dual-phase modelling",
      "adaptive capacity",
      "RAG",
      "agentic AI"
    ],
    tr: [
      "alt-fraktal ölçeklenme",
      "kentsel morfoloji",
      "mekân dizimi",
      "istatistiksel mekanik",
      "iki evreli modelleme",
      "uyarlanabilirlik kapasitesi",
      "RAG",
      "etmen tabanlı YZ"
    ],
    de: [
      "subfraktale Skalierung",
      "urbane Morphologie",
      "Space Syntax",
      "statistische Mechanik",
      "zweiphasige Modellierung",
      "adaptive Kapazität",
      "RAG",
      "agentische KI"
    ]
  }
};

/* Category keys stay in English: they appear in URLs (?cat=) and drive the
   generated figure kinds, so only the visible label is translated. */
window.CATEGORY_LABELS = {
  "Urban AI": { en: "Urban AI", tr: "Kentsel YZ", de: "Urbane KI" },
  Research: { en: "Research", tr: "Araştırma", de: "Forschung" },
  Agentic: { en: "Agentic", tr: "Etmen tabanlı", de: "Agentisch" },
  "Scientific Viz": { en: "Scientific Viz", tr: "Bilimsel görselleştirme", de: "Wissenschaftliche Visualisierung" },
  "Health AI": { en: "Health AI", tr: "Sağlık YZ", de: "Gesundheits-KI" },
  Tooling: { en: "Tooling", tr: "Araçlar", de: "Werkzeuge" }
};

/* Interface strings rendered from JavaScript, one block per language.
   Locales also drive Intl number and date formatting. */
window.UI = {
  en: {
    locale: "en-GB",
    numberLocale: "en-GB",
    figLabel: "Fig.",
    themeLight: "Switch to light theme",
    themeDark: "Switch to dark theme",
    source: "Source",
    privateRepo: "Private — on request",
    live: "Live",
    sourceCode: "Source code",
    openLive: "Open live",
    citation: "Citation",
    read: "Read",
    copied: "Copied to clipboard",
    emailCopied: "E-mail copied",
    orcidCopied: "ORCID iD copied",
    all: "All",
    filterLabel: "Filter by field",
    count: "{shown} / {total} projects",
    noMatch: "Nothing matches that.",
    deep: {
      home: "Home",
      work: "Work",
      back: "Back to the archive",
      prev: "Previous project",
      next: "Next project",
      perm: "Page",
      permLong: "Permanent page"
    },
    figures: {
      loglog: { caption: "Log–log scaling of block perimeter", metric: "α {alpha} · n {n}" },
      field: { caption: "Regime field under mask-aware growth", metric: "cells {cells} · Δt +10 yr" },
      ranksize: { caption: "Rank–size distribution of centres", metric: "q {q} · cities {n}" },
      graph: { caption: "Tool-call graph and degree structure", metric: "k̄ {mean} · nodes {count}" },
      spectrum: { caption: "Spectral density of morphological form", metric: "f* {peak} · bands {bands}" },
      scatter: { caption: "Observed against predicted density", metric: "r {r} · n {n}" }
    },
    palette: {
      sections: "Sections",
      pages: "Pages",
      actions: "Actions",
      projects: "Projects",
      top: "Top",
      topHint: "home",
      focus: "Focus areas",
      work: "Selected work",
      papers: "Publications",
      stack: "Toolbox",
      contact: "Contact",
      archive: "Work archive",
      archiveHint: "{n} projects",
      searchArchive: "Search the archive",
      searchArchiveHint: "title, tag, blurb",
      toggleTheme: "Toggle theme",
      toggleThemeHint: "light / dark",
      copyEmail: "Copy e-mail",
      openGithub: "Open GitHub",
      openOrcid: "Open ORCID",
      restricted: "Restricted work",
      restrictedHint: "on request",
      formulas: "Formula sheet",
      formBase: "Governing form — no potential fields",
      formBaseHint: "reaction–diffusion",
      formA: "Governing form A — source / saturation",
      formAHint: "potential field A",
      formB: "Governing form B — drift / advection",
      formBHint: "gradient drift"
    },
    charts: {
      title: "Distribution of output",
      lead: "Two readings computed from the archive itself. The values are counted from the published record at load time — no figure is typed in by hand.",
      pub: "Publications per year",
      cat: "Projects per field",
      year: "year",
      count: "count",
      field: "field",
      computed: "computed at load",
      pubAlt: "Bar chart, publications per year: {list}.",
      catAlt: "Bar chart, projects per field: {list}."
    },
    keys: {
      title: "Keyboard",
      lead: "Every command below is bound on this page.",
      palette: "Command palette",
      paletteHint: "jump or run",
      search: "Search the archive",
      searchHint: "title, tag, blurb",
      help: "This panel",
      theme: "Cycle theme",
      themeHint: "light → dark → Doomsday green",
      home: "Front page",
      close: "Close"
    },
    langHint: "This page is also available in {lang}.",
    langNames: { en: "English", tr: "Türkçe", de: "Deutsch" },
    langExonyms: { en: "English", tr: "Turkish", de: "German" },
    metrics: {
      publications: "Publications",
      publicationsSub: "{n} with DOI",
      projects: "Projects",
      projectsSub: "{n} featured",
      threads: "Research threads",
      threadsSub: "active programmes",
      span: "Output span",
      spanSub: "years on record"
    }
  },
  tr: {
    locale: "tr-TR",
    numberLocale: "tr-TR",
    figLabel: "Şek.",
    themeLight: "Açık temaya geç",
    themeDark: "Koyu temaya geç",
    source: "Kaynak",
    privateRepo: "Özel — talep üzerine",
    live: "Canlı",
    sourceCode: "Kaynak kodu",
    openLive: "Canlıyı aç",
    citation: "Atıf",
    read: "Oku",
    copied: "Panoya kopyalandı",
    emailCopied: "E-posta kopyalandı",
    orcidCopied: "ORCID iD kopyalandı",
    all: "Tümü",
    filterLabel: "Alana göre filtrele",
    count: "{shown} / {total} proje",
    noMatch: "Bu filtreye uyan bir kayıt yok.",
    deep: {
      home: "Ana sayfa",
      work: "İşler",
      back: "Arşive dön",
      prev: "Önceki proje",
      next: "Sonraki proje",
      perm: "Sayfa",
      permLong: "Kalıcı sayfa"
    },
    figures: {
      loglog: { caption: "Ada çevresinin log–log ölçeklenmesi", metric: "α {alpha} · n {n}" },
      field: { caption: "Maske duyarlı büyümede rejim alanı", metric: "hücre {cells} · Δt +10 yıl" },
      ranksize: { caption: "Merkezlerin sıra–boyut dağılımı", metric: "q {q} · kent {n}" },
      graph: { caption: "Araç çağrısı grafiği ve derece yapısı", metric: "k̄ {mean} · düğüm {count}" },
      spectrum: { caption: "Morfolojik biçimin spektral yoğunluğu", metric: "f* {peak} · bant {bands}" },
      scatter: { caption: "Gözlenen ve öngörülen yoğunluk", metric: "r {r} · n {n}" }
    },
    palette: {
      sections: "Bölümler",
      pages: "Sayfalar",
      actions: "Eylemler",
      projects: "Projeler",
      top: "Başa dön",
      topHint: "sayfa başı",
      focus: "Odak alanları",
      work: "Seçili çalışmalar",
      papers: "Yayınlar",
      stack: "Yöntem",
      contact: "İletişim",
      archive: "Çalışma arşivi",
      archiveHint: "{n} proje",
      searchArchive: "Arşivde ara",
      searchArchiveHint: "başlık, etiket, özet",
      toggleTheme: "Temayı değiştir",
      toggleThemeHint: "açık / koyu",
      copyEmail: "E-postayı kopyala",
      openGithub: "GitHub'ı aç",
      openOrcid: "ORCID'i aç",
      restricted: "Sınırlı çalışmalar",
      restrictedHint: "talep üzerine",
      formulas: "Formül defteri",
      formBase: "Temel form — potansiyel alan yok",
      formBaseHint: "tepkime–yayınım",
      formA: "Form A — kaynak / doygunluk",
      formAHint: "potansiyel alan A",
      formB: "Form B — sürüklenme / taşınım",
      formBHint: "eğim sürüklenmesi"
    },
    charts: {
      title: "Çıktının dağılımı",
      lead: "Arşivin kendisinden hesaplanan iki okuma. Değerler yüklenirken yayın kaydından sayılır; hiçbir sayı elle yazılmadı.",
      pub: "Yıla göre yayınlar",
      cat: "Alana göre projeler",
      year: "yıl",
      count: "sayı",
      field: "alan",
      computed: "yüklenirken hesaplandı",
      pubAlt: "Çubuk grafik, yıla göre yayınlar: {list}.",
      catAlt: "Çubuk grafik, alana göre projeler: {list}."
    },
    keys: {
      title: "Klavye",
      lead: "Aşağıdaki komutların hepsi bu sayfada bağlı.",
      palette: "Komut paleti",
      paletteHint: "git veya çalıştır",
      search: "Arşivde ara",
      searchHint: "başlık, etiket, özet",
      help: "Bu panel",
      theme: "Temayı değiştir",
      themeHint: "açık → koyu → Doomsday yeşili",
      home: "Ana sayfa",
      close: "Kapat"
    },
    langHint: "Bu sayfanın {lang} sürümü de var.",
    langNames: { en: "English", tr: "Türkçe", de: "Deutsch" },
    langExonyms: { en: "İngilizce", tr: "Türkçe", de: "Almanca" },
    metrics: {
      publications: "Yayın",
      publicationsSub: "{n} DOI'li",
      projects: "Proje",
      projectsSub: "{n} öne çıkan",
      threads: "Araştırma hattı",
      threadsSub: "etkin program",
      span: "Üretim aralığı",
      spanSub: "kayıtlı yıl"
    }
  },
  de: {
    locale: "de-DE",
    numberLocale: "de-DE",
    figLabel: "Abb.",
    themeLight: "Zum hellen Thema wechseln",
    themeDark: "Zum dunklen Thema wechseln",
    source: "Quelle",
    privateRepo: "Privat — auf Anfrage",
    live: "Live",
    sourceCode: "Quellcode",
    openLive: "Live öffnen",
    citation: "Zitat",
    read: "Lesen",
    copied: "In die Zwischenablage kopiert",
    emailCopied: "E-Mail kopiert",
    orcidCopied: "ORCID iD kopiert",
    all: "Alle",
    filterLabel: "Nach Feld filtern",
    count: "{shown} / {total} Projekte",
    noMatch: "Dazu passt nichts.",
    deep: {
      home: "Start",
      work: "Arbeiten",
      back: "Zurück zum Archiv",
      prev: "Vorheriges Projekt",
      next: "Nächstes Projekt",
      perm: "Seite",
      permLong: "Permanente Seite"
    },
    figures: {
      loglog: { caption: "Log–log-Skalierung des Blockumfangs", metric: "α {alpha} · n {n}" },
      field: { caption: "Regimefeld bei maskenbewusstem Wachstum", metric: "Zellen {cells} · Δt +10 a" },
      ranksize: { caption: "Rang-Größen-Verteilung der Zentren", metric: "q {q} · Städte {n}" },
      graph: { caption: "Werkzeugaufruf-Graph und Gradstruktur", metric: "k̄ {mean} · Knoten {count}" },
      spectrum: { caption: "Spektrale Dichte der morphologischen Form", metric: "f* {peak} · Bänder {bands}" },
      scatter: { caption: "Beobachtete gegen vorhergesagte Dichte", metric: "r {r} · n {n}" }
    },
    palette: {
      sections: "Bereiche",
      pages: "Seiten",
      actions: "Aktionen",
      projects: "Projekte",
      top: "Anfang",
      topHint: "Seitenanfang",
      focus: "Schwerpunkte",
      work: "Ausgewählte Arbeiten",
      papers: "Publikationen",
      stack: "Werkzeuge",
      contact: "Kontakt",
      archive: "Arbeitsarchiv",
      archiveHint: "{n} Projekte",
      searchArchive: "Im Archiv suchen",
      searchArchiveHint: "Titel, Schlagwort, Kurztext",
      toggleTheme: "Thema wechseln",
      toggleThemeHint: "hell / dunkel",
      copyEmail: "E-Mail kopieren",
      openGithub: "GitHub öffnen",
      openOrcid: "ORCID öffnen",
      restricted: "Geschlossene Arbeit",
      restrictedHint: "auf Anfrage",
      formulas: "Formelblatt",
      formBase: "Grundform — ohne Potenzialfelder",
      formBaseHint: "Reaktion–Diffusion",
      formA: "Form A — Quelle / Sättigung",
      formAHint: "Potenzialfeld A",
      formB: "Form B — Drift / Advektion",
      formBHint: "Gradientendrift"
    },
    charts: {
      title: "Verteilung der Ergebnisse",
      lead: "Zwei Kennwerte, aus dem Archiv selbst berechnet. Die Werte werden beim Laden aus dem veröffentlichten Bestand gezählt – keine Zahl ist eingetippt.",
      pub: "Publikationen pro Jahr",
      cat: "Projekte pro Feld",
      year: "Jahr",
      count: "Anzahl",
      field: "Feld",
      computed: "beim Laden berechnet",
      pubAlt: "Balkendiagramm, Publikationen pro Jahr: {list}.",
      catAlt: "Balkendiagramm, Projekte pro Feld: {list}."
    },
    keys: {
      title: "Tastatur",
      lead: "Alle folgenden Befehle sind auf dieser Seite belegt.",
      palette: "Befehlspalette",
      paletteHint: "springen oder ausführen",
      search: "Im Archiv suchen",
      searchHint: "Titel, Schlagwort, Kurztext",
      help: "Dieses Panel",
      theme: "Design wechseln",
      themeHint: "hell → dunkel → Doomsday-Grün",
      home: "Startseite",
      close: "Schließen"
    },
    langHint: "Diese Seite gibt es auch auf {lang}.",
    langNames: { en: "English", tr: "Türkçe", de: "Deutsch" },
    langExonyms: { en: "Englisch", tr: "Türkisch", de: "Deutsch" },
    metrics: {
      publications: "Publikationen",
      publicationsSub: "{n} mit DOI",
      projects: "Projekte",
      projectsSub: "{n} hervorgehoben",
      threads: "Forschungslinien",
      threadsSub: "aktive Programme",
      span: "Produktionsspanne",
      spanSub: "erfasste Jahre"
    }
  }
};

/* Sixteen projects. `repo`, `demo` and `cite` stay language-neutral; only
   title, blurb, detail and tags are translated. */
/* Static page chrome that static HTML files must print themselves. The
   generators in tools/ read this block so a project page carries exactly the
   same labels as the page it came from. */
window.CHROME = {
  en: {
    skip: "Skip to content",
    navLabel: "Primary",
    brandHome: "Mustafa Raşit Şahin — home",
    focus: "Focus",
    work: "Work",
    papers: "Papers",
    stack: "Stack",
    archive: "Archive",
    contact: "Contact",
    search: "Search the site",
    theme: "Switch to light theme",
    menu: "Menu",
    language: "Language",
    paletteLabel: "Command palette",
    palettePlaceholder: "Jump to a section or project…",
    paletteSearch: "Search sections and projects",
    paletteResults: "Results",
    projectKicker: "Project",
    breadcrumb: "Breadcrumb",
    projectNav: "Project navigation",
    toTop: "Back to top",
    close: "Close"
  },
  tr: {
    skip: "İçeriğe geç",
    navLabel: "Ana menü",
    brandHome: "Mustafa Raşit Şahin — ana sayfa",
    focus: "Odak",
    work: "İşler",
    papers: "Yayınlar",
    stack: "Araçlar",
    archive: "Arşiv",
    contact: "İletişim",
    search: "Sitede ara",
    theme: "Açık temaya geç",
    menu: "Menü",
    language: "Dil",
    paletteLabel: "Komut paleti",
    palettePlaceholder: "Bir bölüme ya da projeye git…",
    paletteSearch: "Bölümlerde ve projelerde ara",
    paletteResults: "Sonuçlar",
    projectKicker: "Proje",
    breadcrumb: "Sayfa yolu",
    projectNav: "Proje gezinmesi",
    toTop: "Başa dön",
    close: "Kapat"
  },
  de: {
    skip: "Zum Inhalt springen",
    navLabel: "Hauptnavigation",
    brandHome: "Mustafa Raşit Şahin — Startseite",
    focus: "Schwerpunkt",
    work: "Projekte",
    papers: "Publikationen",
    stack: "Werkzeuge",
    archive: "Archiv",
    contact: "Kontakt",
    search: "Website durchsuchen",
    theme: "Zum hellen Thema wechseln",
    menu: "Menü",
    language: "Sprache",
    paletteLabel: "Befehlspalette",
    palettePlaceholder: "Zu einem Abschnitt oder Projekt springen…",
    paletteSearch: "Abschnitte und Projekte durchsuchen",
    paletteResults: "Ergebnisse",
    projectKicker: "Projekt",
    breadcrumb: "Seitenpfad",
    projectNav: "Projektnavigation",
    toTop: "Nach oben",
    close: "Schließen"
  }
};

window.PROJECTS = [
  {
    id: "regime-conditioned-urban-morphology",
    title: {
      en: "Regime-Conditioned Urban Morphology Lab",
      tr: "Rejim Koşullu Kentsel Morfoloji Laboratuvarı",
      de: "Labor für regimebedingte urbane Morphologie"
    },
    category: "Urban AI",
    lang: "HTML",
    year: "2026",
    blurb: {
      en: "An interactive research interface for mask-aware urban change forecasting, pairing manuscript artefacts with diagnostics such as PR-AUC, MAE, Moran's I and calibration.",
      tr: "Maske duyarlı kentsel değişim öngörüsü için etkileşimli bir araştırma arayüzü; makale çıktılarını PR-AUC, MAE, Moran's I ve kalibrasyon gibi tanılama ölçütleriyle eşleştirir.",
      de: "Eine interaktive Forschungsoberfläche für die maskenbewusste Vorhersage urbanen Wandels, die Manuskript-Artefakte mit Diagnostiken wie PR-AUC, MAE, Moran's I und Kalibrierung verbindet."
    },
    detail: {
      en: "The lab exists so a forecast can be audited rather than admired. Every map is shown next to the numbers that qualify it — precision-recall, error surfaces, spatial autocorrelation and calibration curves — and each figure is regenerated from the same pipeline that produced the manuscript.",
      tr: "Laboratuvar, bir öngörünün beğenilmesi değil denetlenebilmesi için var. Her harita, onu nitelendiren sayıların yanında gösterilir — kesinlik-duyarlılık, hata yüzeyleri, mekânsal otokorelasyon ve kalibrasyon eğrileri — ve her şekil, makaleyi üreten aynı iş akışından yeniden üretilir.",
      de: "Das Labor existiert, damit eine Vorhersage geprüft statt bewundert wird. Jede Karte erscheint neben den Zahlen, die sie qualifizieren — Precision-Recall, Fehlerflächen, räumliche Autokorrelation und Kalibrierungskurven — und jede Abbildung wird aus derselben Pipeline neu erzeugt, die das Manuskript hervorgebracht hat."
    },
    tags: {
      en: ["Urban change", "Forecasting", "Diagnostics", "Research UI"],
      tr: ["Kentsel değişim", "Öngörü", "Tanılama", "Araştırma arayüzü"],
      de: ["Urbaner Wandel", "Vorhersage", "Diagnostik", "Forschungsoberfläche"]
    },
    /* private repository, not linked: https://github.com/mustafaras/regime_conditioned_urban_morphology */
    repoPrivate: true,
    demo: "https://mustafaras.github.io/regime_conditioned_urban_morphology/",
    featured: true,
    accent: "violet"
  },
  {
    id: "urban-growth-forecasting",
    title: { en: "Urban Growth Forecasting", tr: "Kentsel Büyüme Öngörüsü", de: "Vorhersage urbanen Wachstums" },
    category: "Urban AI",
    lang: "Python",
    year: "2026",
    blurb: {
      en: "A scientific platform for mask-aware reaction–diffusion urban growth that unifies simulation, calibration, validation and uncertainty quantification in one interface.",
      tr: "Maske duyarlı tepkime–difüzyon kentsel büyüme için simülasyon, kalibrasyon, doğrulama ve belirsizlik nicelendirmesini tek arayüzde birleştiren bilimsel bir platform.",
      de: "Eine wissenschaftliche Plattform für maskenbewusstes urbanes Wachstum mit Reaktions-Diffusion, die Simulation, Kalibrierung, Validierung und Unsicherheitsquantifizierung in einer Oberfläche vereint."
    },
    detail: {
      en: "Reaction–diffusion dynamics are fitted to observed land-use transitions, then propagated forward under explicit constraints. Calibration, validation and uncertainty quantification share one workspace, so the gap between a model and its claim stays visible.",
      tr: "Tepkime–difüzyon dinamikleri gözlenen arazi kullanımı geçişlerine uyarlanır, ardından açık kısıtlar altında ileriye yayılır. Kalibrasyon, doğrulama ve belirsizlik nicelendirmesi tek bir çalışma alanını paylaşır; böylece model ile iddiası arasındaki açıklık görünür kalır.",
      de: "Reaktions-Diffusions-Dynamiken werden an beobachtete Landnutzungsübergänge angepasst und anschließend unter expliziten Randbedingungen fortgeschrieben. Kalibrierung, Validierung und Unsicherheitsquantifizierung teilen sich einen Arbeitsbereich, damit die Lücke zwischen Modell und Behauptung sichtbar bleibt."
    },
    tags: {
      en: ["Reaction–diffusion", "Calibration", "Uncertainty", "Visual analytics"],
      tr: ["Tepkime–difüzyon", "Kalibrasyon", "Belirsizlik", "Görsel analitik"],
      de: ["Reaktions-Diffusion", "Kalibrierung", "Unsicherheit", "Visuelle Analytik"]
    },
    /* private repository, not linked: https://github.com/mustafaras/urban_growth_forcasting */
    repoPrivate: true,
    demo: "https://mustafaras.github.io/urban_growth_forcasting/",
    featured: true,
    accent: "ember"
  },
  {
    id: "belief-emergence",
    title: { en: "Belief Emergence", tr: "İnancın Belirişi", de: "Entstehung von Überzeugungen" },
    category: "Research",
    lang: "TypeScript",
    year: "2026",
    blurb: {
      en: "A fully reproducible study: data ingestion and harmonisation, panel construction, analysis, derived metrics, figures and the LaTeX manuscript sources.",
      tr: "Tamamen yeniden üretilebilir bir çalışma: veri alımı ve uyumlaştırma, panel kurulumu, analiz, türetilmiş ölçütler, şekiller ve LaTeX makale kaynakları.",
      de: "Eine vollständig reproduzierbare Studie: Datenerfassung und Harmonisierung, Panelaufbau, Analyse, abgeleitete Kennzahlen, Abbildungen und die LaTeX-Quellen des Manuskripts."
    },
    detail: {
      en: "The repository is the paper. Ingestion, harmonisation, panel construction, metric derivation, figures and the LaTeX sources live together, so a reader can rerun the argument instead of trusting its conclusion.",
      tr: "Depo, makalenin kendisidir. Veri alımı, uyumlaştırma, panel kurulumu, ölçüt türetimi, şekiller ve LaTeX kaynakları bir arada durur; böylece okuyucu sonuca güvenmek yerine argümanı yeniden çalıştırabilir.",
      de: "Das Repository ist das Paper. Erfassung, Harmonisierung, Panelaufbau, Kennzahlenableitung, Abbildungen und LaTeX-Quellen liegen zusammen, sodass Leserinnen und Leser das Argument erneut ausführen können, statt seiner Schlussfolgerung zu vertrauen."
    },
    tags: {
      en: ["Reproducibility", "Panel data", "LaTeX", "Vite"],
      tr: ["Yeniden üretilebilirlik", "Panel verisi", "LaTeX", "Vite"],
      de: ["Reproduzierbarkeit", "Paneldaten", "LaTeX", "Vite"]
    },
    /* private repository, not linked: https://github.com/mustafaras/belief_emergence */
    repoPrivate: true,
    demo: "https://mustafaras.github.io/belief_emergence/",
    featured: true,
    accent: "cyan"
  },
  {
    id: "synapse-ide",
    title: { en: "Synapse IDE", tr: "Synapse IDE", de: "Synapse IDE" },
    category: "Agentic",
    lang: "TypeScript",
    year: "2025",
    blurb: {
      en: "A browser-based IDE on React and Monaco with a streaming assistant across OpenAI, Anthropic, Gemini and local Ollama, plus a safe apply-plan edit pipeline.",
      tr: "React ve Monaco üzerine kurulu, tarayıcı tabanlı bir IDE: OpenAI, Anthropic, Gemini ve yerel Ollama üzerinden akan bir asistan ile güvenli bir apply-plan düzenleme hattı.",
      de: "Eine browserbasierte IDE auf React und Monaco mit einem streamenden Assistenten über OpenAI, Anthropic, Gemini und lokales Ollama sowie einer sicheren Apply-Plan-Pipeline für Änderungen."
    },
    detail: {
      en: "Models propose; the runtime disposes. Edits arrive as explicit plans that are validated and applied step by step, and every tool call is traced — which is what makes a multi-model assistant usable on real code.",
      tr: "Modeller önerir, çalışma zamanı karar verir. Düzenlemeler doğrulanan ve adım adım uygulanan açık planlar olarak gelir; her araç çağrısı izlenir — çok modelli bir asistanı gerçek kod üzerinde kullanılabilir kılan budur.",
      de: "Modelle schlagen vor, die Laufzeit entscheidet. Änderungen treffen als explizite Pläne ein, die validiert und Schritt für Schritt angewendet werden; jeder Werkzeugaufruf wird protokolliert — das macht einen mehrmodelligen Assistenten auf echtem Code nutzbar."
    },
    tags: {
      en: ["Monaco", "Streaming LLM", "Apply-plan", "Tracing"],
      tr: ["Monaco", "Akan LLM", "Apply-plan", "İzleme"],
      de: ["Monaco", "Streaming-LLM", "Apply-Plan", "Tracing"]
    },
    repo: "https://github.com/mustafaras/Synapse_IDE",
    demo: "",
    cite: "https://doi.org/10.5281/zenodo.17164863",
    featured: true,
    accent: "violet"
  },
  {
    id: "horizon-quantum-gravity-atlas",
    title: {
      en: "Horizon — Quantum Gravity Atlas",
      tr: "Horizon — Kuantum Kütleçekimi Atlası",
      de: "Horizon — Atlas der Quantengravitation"
    },
    category: "Scientific Viz",
    lang: "JavaScript",
    year: "2026",
    blurb: {
      en: "An interactive atlas of quantum gravity with WebGL black-hole thermodynamics, QFT scattering, spacetime curvature, holography and experimental constraints.",
      tr: "Kuantum kütleçekiminin etkileşimli atlası: WebGL ile kara delik termodinamiği, kuantum alan teorisi saçılması, uzay-zaman eğriliği, holografi ve deneysel kısıtlar.",
      de: "Ein interaktiver Atlas der Quantengravitation mit WebGL-Schwarze-Loch-Thermodynamik, QFT-Streuung, Raumzeitkrümmung, Holografie und experimentellen Randbedingungen."
    },
    detail: {
      en: "Black-hole thermodynamics, scattering amplitudes, curvature and holographic bounds, rendered as instruments rather than illustrations: drag a parameter and watch the constraint surface respond.",
      tr: "Kara delik termodinamiği, saçılma genlikleri, eğrilik ve holografik sınırlar illüstrasyon değil ölçüm aleti olarak işlenir: bir parametreyi sürükleyin ve kısıt yüzeyinin yanıtını izleyin.",
      de: "Schwarze-Loch-Thermodynamik, Streuamplituden, Krümmung und holografische Schranken, als Instrumente statt als Illustrationen gerendert: einen Parameter ziehen und die Reaktion der Zwangsfläche beobachten."
    },
    tags: {
      en: ["WebGL", "Shaders", "Physics", "Data viz"],
      tr: ["WebGL", "Gölgelendiriciler", "Fizik", "Veri görselleştirme"],
      de: ["WebGL", "Shader", "Physik", "Datenvisualisierung"]
    },
    repo: "https://github.com/mustafaras/horizon-quantum-gravity-atlas",
    demo: "https://mustafaras.github.io/horizon-quantum-gravity-atlas/",
    featured: true,
    accent: "cyan"
  },
  {
    id: "moodforge",
    title: { en: "MoodForge Advanced", tr: "MoodForge Advanced", de: "MoodForge Advanced" },
    category: "Health AI",
    lang: "Python",
    year: "2025",
    blurb: {
      en: "A multimodal simulation engine for digital psychiatry: synthetic patients, daily psychological profiles, and evaluation through NLP, emotion and psychometrics.",
      tr: "Dijital psikiyatri için çok kipli bir simülasyon motoru: sentetik hastalar, günlük psikolojik profiller ve doğal dil işleme, duygu ve psikometri üzerinden değerlendirme.",
      de: "Eine multimodale Simulationsmaschine für digitale Psychiatrie: synthetische Patientinnen und Patienten, tägliche psychologische Profile und Evaluation über NLP, Emotion und Psychometrie."
    },
    detail: {
      en: "Synthetic cohorts are generated day by day, then judged by the same instruments a clinician would use — language, affect and psychometric scores — so a simulation can fail honestly.",
      tr: "Sentetik kohortlar gün gün üretilir, ardından bir klinisyenin kullanacağı aynı araçlarla — dil, duygu durumu ve psikometrik puanlar — değerlendirilir; böylece bir simülasyon dürüstçe başarısız olabilir.",
      de: "Synthetische Kohorten werden Tag für Tag erzeugt und anschließend mit denselben Instrumenten bewertet, die eine Klinikerin nutzen würde — Sprache, Affekt und psychometrische Werte — damit eine Simulation ehrlich scheitern kann."
    },
    tags: {
      en: ["Synthetic patients", "Multimodal", "Psychometrics", "Simulation"],
      tr: ["Sentetik hastalar", "Çok kipli", "Psikometri", "Simülasyon"],
      de: ["Synthetische Patienten", "Multimodal", "Psychometrie", "Simulation"]
    },
    repo: "https://github.com/mustafaras/moodforge_advanced_psychiatry_psychology",
    demo: "",
    cite: "https://doi.org/10.5281/zenodo.17164900",
    featured: true,
    accent: "ember"
  },
  {
    id: "periodic-intelligence-lab",
    title: { en: "Periodic Intelligence Lab", tr: "Periyodik Zekâ Laboratuvarı", de: "Periodic Intelligence Lab" },
    category: "Scientific Viz",
    lang: "JavaScript",
    year: "2026",
    blurb: {
      en: "An interactive atlas of matter with 3D atoms, orbital clouds, periodic trends, spectra, compounds and cosmic origin.",
      tr: "Maddenin etkileşimli atlası: 3B atomlar, yörünge bulutları, periyodik eğilimler, spektrumlar, bileşikler ve kozmik köken.",
      de: "Ein interaktiver Atlas der Materie mit 3D-Atomen, Orbitalwolken, periodischen Trends, Spektren, Verbindungen und kosmischem Ursprung."
    },
    detail: {
      en: "Each element is a small instrument: orbital geometry, trends across groups, spectra and nucleosynthesis origin, all in one navigable 3D scene.",
      tr: "Her element küçük bir ölçüm aletidir: yörünge geometrisi, gruplar arası eğilimler, spektrumlar ve nükleosentez kökeni, tek bir gezilebilir 3B sahnede.",
      de: "Jedes Element ist ein kleines Instrument: Orbitalgeometrie, Trends über die Gruppen, Spektren und nukleosynthetischer Ursprung — alles in einer navigierbaren 3D-Szene."
    },
    tags: {
      en: ["3D", "Chemistry", "Interactive"],
      tr: ["3B", "Kimya", "Etkileşimli"],
      de: ["3D", "Chemie", "Interaktiv"]
    },
    repo: "https://github.com/mustafaras/periodic-intelligence-lab",
    demo: "https://mustafaras.github.io/periodic-intelligence-lab/"
  },
  {
    id: "cytoatlas-pro-3d",
    title: { en: "CytoAtlas Pro 3D", tr: "CytoAtlas Pro 3D", de: "CytoAtlas Pro 3D" },
    category: "Scientific Viz",
    lang: "JavaScript",
    year: "2026",
    blurb: {
      en: "GPU-accelerated interactive cell biology that runs entirely in the browser.",
      tr: "Tamamen tarayıcıda çalışan, GPU hızlandırmalı etkileşimli hücre biyolojisi.",
      de: "GPU-beschleunigte, interaktive Zellbiologie, die vollständig im Browser läuft."
    },
    detail: {
      en: "Organelles, membranes and transport machinery rendered on the GPU with no server round trip — the whole atlas ships as static files.",
      tr: "Organeller, zarlar ve taşıma mekanizmaları sunucuya gidiş-dönüş olmadan GPU üzerinde işlenir — atlasın tamamı statik dosyalar olarak dağıtılır.",
      de: "Organellen, Membranen und Transportmaschinerie werden auf der GPU gerendert, ohne Serverumweg — der gesamte Atlas wird als statische Dateien ausgeliefert."
    },
    tags: {
      en: ["GPU", "Cell biology", "WebGL"],
      tr: ["GPU", "Hücre biyolojisi", "WebGL"],
      de: ["GPU", "Zellbiologie", "WebGL"]
    },
    repo: "https://github.com/mustafaras/cytoatlas-pro-3d",
    demo: "https://mustafaras.github.io/cytoatlas-pro-3d/"
  },
  {
    id: "solar",
    title: { en: "Solar — 3D Observatory", tr: "Solar — 3B Gözlemevi", de: "Solar — 3D-Observatorium" },
    category: "Scientific Viz",
    lang: "JavaScript",
    year: "2025",
    blurb: {
      en: "A static 3D WebGL observatory of the solar system.",
      tr: "Güneş sisteminin statik 3B WebGL gözlemevi.",
      de: "Ein statisches 3D-WebGL-Observatorium des Sonnensystems."
    },
    detail: {
      en: "A single static page that orbits, tilts and scales the solar system, built to test how far WebGL can go without a build step.",
      tr: "Güneş sistemini yörüngede döndüren, eğen ve ölçekleyen tek bir statik sayfa; WebGL'in derleme adımı olmadan nereye kadar gidebildiğini sınamak için yapıldı.",
      de: "Eine einzige statische Seite, die das Sonnensystem in die Umlaufbahn bringt, neigt und skaliert — gebaut, um zu prüfen, wie weit WebGL ohne Build-Schritt kommt."
    },
    tags: {
      en: ["WebGL", "Astronomy", "Static site"],
      tr: ["WebGL", "Astronomi", "Statik site"],
      de: ["WebGL", "Astronomie", "Statische Website"]
    },
    repo: "https://github.com/mustafaras/solar",
    demo: "https://mustafaras.github.io/solar/"
  },
  {
    id: "synapse-ide-psychiatry",
    title: { en: "Synapse IDE — Psychiatry", tr: "Synapse IDE — Psikiyatri", de: "Synapse IDE — Psychiatrie" },
    category: "Health AI",
    lang: "TypeScript",
    year: "2025",
    blurb: {
      en: "A programmable digital psychiatry workbench for modelling, simulation and analysis of clinical scenarios.",
      tr: "Klinik senaryoların modellenmesi, simülasyonu ve analizi için programlanabilir bir dijital psikiyatri tezgâhı.",
      de: "Eine programmierbare Werkbank für digitale Psychiatrie zur Modellierung, Simulation und Analyse klinischer Szenarien."
    },
    detail: {
      en: "Clinical scenarios become executable notebooks: define a patient model, run it, and inspect the psychometric output alongside the code that produced it.",
      tr: "Klinik senaryolar çalıştırılabilir defterlere dönüşür: bir hasta modeli tanımlayın, çalıştırın ve psikometrik çıktıyı onu üreten kodla birlikte inceleyin.",
      de: "Klinische Szenarien werden zu ausführbaren Notebooks: ein Patientenmodell definieren, ausführen und die psychometrische Ausgabe neben dem erzeugenden Code prüfen."
    },
    tags: {
      en: ["Workbench", "Modelling", "Simulation"],
      tr: ["Tezgâh", "Modelleme", "Simülasyon"],
      de: ["Werkbank", "Modellierung", "Simulation"]
    },
    repo: "https://github.com/mustafaras/Synapse_IDE_PSYCHIATRY",
    demo: "",
    cite: "https://doi.org/10.5281/zenodo.17929634"
  },
  {
    id: "flux2-studio",
    title: {
      en: "FLUX.2 Architectural & Urban Studio",
      tr: "FLUX.2 Mimarlık ve Kent Stüdyosu",
      de: "FLUX.2 Studio für Architektur und Stadt"
    },
    category: "Urban AI",
    lang: "Python",
    year: "2026",
    blurb: {
      en: "A Streamlit environment for architectural and urban design generation with FLUX.2.",
      tr: "FLUX.2 ile mimari ve kentsel tasarım üretimi için bir Streamlit ortamı.",
      de: "Eine Streamlit-Umgebung für architektonische und urbane Entwurfsgenerierung mit FLUX.2."
    },
    detail: {
      en: "Prompt scaffolds, control images and evaluation presets for architectural massing studies — generative design treated as a design instrument, not a slot machine.",
      tr: "Mimari kütle çalışmaları için istem iskeletleri, kontrol görüntüleri ve değerlendirme ön ayarları — üretken tasarım bir kumar makinesi değil, tasarım aleti olarak ele alınır.",
      de: "Prompt-Gerüste, Kontrollbilder und Evaluationsvorgaben für architektonische Massenstudien — generatives Entwerfen als Entwurfsinstrument, nicht als Spielautomat."
    },
    tags: {
      en: ["Generative design", "Streamlit", "Diffusion"],
      tr: ["Üretken tasarım", "Streamlit", "Difüzyon"],
      de: ["Generatives Entwerfen", "Streamlit", "Diffusion"]
    },
    repo: "https://github.com/mustafaras/flux2_architectural_urban_studio",
    demo: "",
    cite: "https://doi.org/10.5281/zenodo.22109212"
  },
  {
    id: "echoforge",
    title: { en: "EchoForge Whisper", tr: "EchoForge Whisper", de: "EchoForge Whisper" },
    category: "Tooling",
    lang: "Python",
    year: "2025",
    blurb: {
      en: "A multilingual audio transcription platform on Whisper with YouTube ingestion, GPT-4 analysis and an over-engineered-for-fun UI.",
      tr: "Whisper üzerine kurulu çok dilli bir ses transkripsiyon platformu: YouTube alımı, GPT-4 analizi ve eğlence için fazlasıyla abartılmış bir arayüz.",
      de: "Eine mehrsprachige Plattform zur Audiotranskription auf Whisper-Basis mit YouTube-Erfassung, GPT-4-Analyse und einer zum Vergnügen überdimensionierten Oberfläche."
    },
    detail: {
      en: "Whisper transcription, YouTube ingestion and LLM analysis behind a deliberately excessive interface — a testbed for long-audio pipelines.",
      tr: "Whisper transkripsiyonu, YouTube alımı ve LLM analizi, bilinçli olarak aşırıya kaçan bir arayüzün arkasında — uzun ses hatları için bir deneme ortamı.",
      de: "Whisper-Transkription, YouTube-Erfassung und LLM-Analyse hinter einer bewusst überzogenen Oberfläche — ein Prüfstand für lange Audio-Pipelines."
    },
    tags: {
      en: ["Whisper", "Transcription", "Multilingual"],
      tr: ["Whisper", "Transkripsiyon", "Çok dilli"],
      de: ["Whisper", "Transkription", "Mehrsprachig"]
    },
    repo: "https://github.com/mustafaras/echoforge_whisper",
    demo: "",
    cite: "https://doi.org/10.5281/zenodo.17164879"
  },
  {
    id: "medigenius",
    title: { en: "MediGenius AI", tr: "MediGenius AI", de: "MediGenius AI" },
    category: "Health AI",
    lang: "Python",
    year: "2025",
    blurb: {
      en: "A medical AI platform with retrieval-augmented generation over 125K+ sources and multi-model support for clinical decision support.",
      tr: "125K+ kaynak üzerinde erişimle güçlendirilmiş üretim ve klinik karar desteği için çok model desteği sunan bir medikal YZ platformu.",
      de: "Eine medizinische KI-Plattform mit retrievalgestützter Generierung über mehr als 125K Quellen und Mehrmodell-Unterstützung für klinische Entscheidungshilfe."
    },
    detail: {
      en: "Retrieval over a large clinical corpus with model-agnostic orchestration, built around the idea that a clinical answer must show its sources.",
      tr: "Geniş bir klinik derlem üzerinde erişim, modelden bağımsız orkestrasyonla birleşir; kurgu, klinik bir yanıtın kaynaklarını göstermesi gerektiği fikri üzerine kuruludur.",
      de: "Retrieval über einen großen klinischen Korpus mit modellunabhängiger Orchestrierung — aufgebaut auf der Idee, dass eine klinische Antwort ihre Quellen zeigen muss."
    },
    tags: {
      en: ["RAG", "Clinical support", "Multi-model"],
      tr: ["RAG", "Klinik destek", "Çok model"],
      de: ["RAG", "Klinische Unterstützung", "Mehrmodell"]
    },
    repo: "https://github.com/mustafaras/MEDIGENIUSAI",
    demo: "",
    cite: "https://doi.org/10.5281/zenodo.17164802"
  },
  {
    id: "neuro-clarity",
    title: { en: "Neuro-Clarity", tr: "Neuro-Clarity", de: "Neuro-Clarity" },
    category: "Health AI",
    lang: "Python",
    year: "2025",
    blurb: {
      en: "An AI dashboard for psychiatry that analyses mood, voice, text, video and health data with psychometric tests and patient reports.",
      tr: "Psikiyatri için ruh hâli, ses, metin, video ve sağlık verilerini psikometrik testler ve hasta raporlarıyla analiz eden bir YZ panosu.",
      de: "Ein KI-Dashboard für die Psychiatrie, das Stimmung, Stimme, Text, Video und Gesundheitsdaten mit psychometrischen Tests und Patientenberichten analysiert."
    },
    detail: {
      en: "Multimodal signals — mood, voice, text, video, wearable data — reconciled into one longitudinal view with validated psychometric instruments.",
      tr: "Çok kipli sinyaller — ruh hâli, ses, metin, video, giyilebilir veriler — doğrulanmış psikometrik araçlarla tek bir boylamsal görünümde uzlaştırılır.",
      de: "Multimodale Signale — Stimmung, Stimme, Text, Video, Wearable-Daten — werden mit validierten psychometrischen Instrumenten in einer longitudinalen Sicht zusammengeführt."
    },
    tags: {
      en: ["Dashboard", "Mood tracking", "Multimodal"],
      tr: ["Pano", "Ruh hâli izleme", "Çok kipli"],
      de: ["Dashboard", "Stimmungsverlauf", "Multimodal"]
    },
    repo: "https://github.com/mustafaras/Neuro-Clarity_Psychiatric_Psychologic_moodtracking",
    demo: "",
    cite: "https://doi.org/10.5281/zenodo.17164815"
  },
  {
    id: "aura",
    title: { en: "AURA — Local Voice Agent", tr: "AURA — Yerel Ses Ajanı", de: "AURA — Lokaler Sprachagent" },
    category: "Agentic",
    lang: "Swift",
    year: "2026",
    blurb: {
      en: "A privacy-first local voice and computer-use agent for macOS, with a premium interaction pack.",
      tr: "macOS için gizlilik öncelikli, yerel bir ses ve bilgisayar kullanımı ajanı; premium bir etkileşim paketiyle.",
      de: "Ein datenschutzorientierter lokaler Sprach- und Computernutzungsagent für macOS, mit einem Premium-Interaktionspaket."
    },
    detail: {
      en: "Speech, screen understanding and tool use all run on-device; nothing leaves the machine. The interaction pack is where latency and turn-taking get tuned.",
      tr: "Konuşma, ekran anlama ve araç kullanımı tamamen cihaz üzerinde çalışır; hiçbir şey makineden ayrılmaz. Etkileşim paketi, gecikme ve sıra alma davranışının ayarlandığı yerdir.",
      de: "Sprache, Bildschirmverständnis und Werkzeugnutzung laufen vollständig auf dem Gerät; nichts verlässt den Rechner. Im Interaktionspaket werden Latenz und Sprecherwechsel abgestimmt."
    },
    tags: {
      en: ["Voice", "Computer use", "On-device", "macOS"],
      tr: ["Ses", "Bilgisayar kullanımı", "Cihaz üzerinde", "macOS"],
      de: ["Sprache", "Computernutzung", "Auf dem Gerät", "macOS"]
    },
    repo: "https://github.com/mustafaras/AURA-Local-Voice-Agent-Premium-Pack",
    demo: ""
  },
  {
    id: "bilim-kutuphanesi",
    title: { en: "Bilim Kütüphanesi", tr: "Bilim Kütüphanesi", de: "Bilim Kütüphanesi" },
    category: "Tooling",
    lang: "Python",
    year: "2025",
    blurb: {
      en: "A multilingual book selection and Nobel archive catalogue, with personal documents kept on Google Drive.",
      tr: "Çok dilli bir kitap seçkisi ve Nobel arşivi kataloğu; kişisel belgeler Google Drive'da tutulur.",
      de: "Ein mehrsprachiger Katalog für Buchauswahl und Nobel-Archiv, mit persönlichen Dokumenten auf Google Drive."
    },
    detail: {
      en: "A catalogue that treats a reading list as a research dataset: multilingual metadata, Nobel archive cross-references and a browsable interface.",
      tr: "Okuma listesini bir araştırma veri kümesi gibi ele alan bir katalog: çok dilli üst veri, Nobel arşivi çapraz referansları ve gezilebilir bir arayüz.",
      de: "Ein Katalog, der eine Leseliste als Forschungsdatensatz behandelt: mehrsprachige Metadaten, Querverweise zum Nobel-Archiv und eine durchsuchbare Oberfläche."
    },
    tags: {
      en: ["Catalogue", "Archive", "Multilingual"],
      tr: ["Katalog", "Arşiv", "Çok dilli"],
      de: ["Katalog", "Archiv", "Mehrsprachig"]
    },
    repo: "https://github.com/mustafaras/bilim-kutuphanesi",
    demo: "https://mustafaras.github.io/bilim-kutuphanesi/"
  }
];

/* Published titles and journal names stay in their original language;
   only the venue descriptor and the type label are translated. */
window.EDITION = {
  "urban-growth-forecasting": {
    en: ["Can a growth model beat a local forecast?", "Across six held-out İzmir transitions, mean RMSE was 0.149 for reaction–diffusion versus about 0.137 for local-delta boosting. Lower is better."],
    tr: ["Büyüme modeli yerel öngörüyü geçebilir mi?", "İzmir’de sırayla dışarıda bırakılan altı geçişte ortalama RMSE, tepkime–difüzyon için 0,149, yerel değişime dayalı artırmalı model için yaklaşık 0,137 idi. Düşük hata daha iyi."],
    de: ["Schlägt das Wachstumsmodell eine lokale Prognose?", "Über sechs einzeln zurückgehaltene Übergänge in İzmir lag der mittlere RMSE für Reaktion–Diffusion bei 0,149, für lokales Delta-Boosting bei etwa 0,137. Kleiner ist besser."]
  },
  "regime-conditioned-urban-morphology": {
    en: ["Which comparisons survive a change of spatial support?", "The atlas separates seven audited level–difference pairs from 27 quarantined discrepancies. The descriptive audit does not establish predictive skill."],
    tr: ["Mekânsal kapsam değişince hangi karşılaştırmalar geçerli kalır?", "Atlas, denetlenen yedi düzey–fark çiftini inceleme dışında tutulan 27 tutarsızlıktan ayırıyor. Bu betimsel denetim öngörü başarısını kanıtlamıyor."],
    de: ["Welche Vergleiche tragen bei veränderter räumlicher Bezugsfläche?", "Der Atlas trennt sieben geprüfte Niveau-Differenz-Paare von 27 ausgesonderten Unstimmigkeiten. Die deskriptive Prüfung belegt keine Prognosegüte."]
  },
  "horizon-quantum-gravity-atlas": {
    en: ["What sets the radius of a black hole?", "For a Schwarzschild black hole, doubling the mass doubles the horizon radius. This follows from the equation, not from a measurement."],
    tr: ["Kara deliğin yarıçapını ne belirler?", "Schwarzschild kara deliğinde kütle iki katına çıkınca ufuk yarıçapı da iki katına çıkar. Bu bir ölçüm değil, denklemin doğrudan sonucudur."],
    de: ["Was bestimmt den Radius eines Schwarzen Lochs?", "Bei einem Schwarzschild-Loch verdoppelt die doppelte Masse den Horizontradius. Das folgt aus der Gleichung und ist kein Messwert."]
  }
};

window.PUBLICATIONS = [
  {
    year: "2026",
    title: {
      en: "İzmir'in Erken Cumhuriyet Dönemi Planlama Deneyimi (1923–1965): Aru Planı Üzerinden Yol Ağı Morfolojisi ve Fraktal Analiz",
      tr: "İzmir'in Erken Cumhuriyet Dönemi Planlama Deneyimi (1923–1965): Aru Planı Üzerinden Yol Ağı Morfolojisi ve Fraktal Analiz",
      de: "İzmir'in Erken Cumhuriyet Dönemi Planlama Deneyimi (1923–1965): Aru Planı Üzerinden Yol Ağı Morfolojisi ve Fraktal Analiz"
    },
    venue: { en: "Zenodo · conference paper", tr: "Zenodo · konferans bildirisi", de: "Zenodo · Konferenzbeitrag" },
    type: { en: "Paper", tr: "Bildiri", de: "Beitrag" },
    doi: "https://doi.org/10.5281/zenodo.22109212",
    finding: true,
    reading: {
      en: "How did the Aru plan redirect İzmir? Box counting and local fractal maps show a more hierarchical corridor network in the proposal and greater complexity by 1970.",
      tr: "Aru Planı İzmir’i nasıl yönlendirdi? Kutu sayımı ve yerel fraktal haritalar, öneride daha hiyerarşik bir koridor ağına ve 1970’te artan karmaşıklığa işaret ediyor.",
      de: "Wie lenkte der Aru-Plan İzmir? Box-Counting und lokale Fraktalkarten zeigen hierarchischere Korridore im Entwurf und eine höhere Komplexität bis 1970."
    }
  },
  {
    year: "2026",
    title: {
      en: "Urban complexity: Izmir's adaptive capacity through sub-fractal difference analysis",
      tr: "Kentsel karmaşıklık: İzmir'in uyarlanabilirlik kapasitesi, alt-fraktal fark analizi üzerinden",
      de: "Urban complexity: Izmir's adaptive capacity through sub-fractal difference analysis"
    },
    venue: {
      en: "Environment and Planning B: Urban Analytics and City Science",
      tr: "Environment and Planning B: Urban Analytics and City Science",
      de: "Environment and Planning B: Urban Analytics and City Science"
    },
    type: { en: "Journal", tr: "Dergi", de: "Zeitschrift" },
    doi: "https://doi.org/10.1177/23998083251379282",
    finding: true,
    reading: {
      en: "How adaptable is İzmir’s road network? Sub-fractal differences from the 1950s to the 2020s place the study’s adaptive capacity range between 0 and 0.25.",
      tr: "İzmir’in yol ağı ne kadar uyarlanabilir? 1950’lerden 2020’lere uzanan alt-fraktal fark analizinde uyarlanabilirlik kapasitesi aralığı 0 ile 0,25 arasında kaldı.",
      de: "Wie anpassungsfähig ist İzmirs Straßennetz? Subfraktale Differenzen von den 1950er bis zu den 2020er Jahren ergeben eine Anpassungsspanne von 0 bis 0,25."
    }
  },
  {
    year: "2026",
    title: {
      en: "From Awareness to Engagement: Shifting Perceptions of AI Among Planning Students",
      tr: "Farkındalıktan Katılıma: Planlama Öğrencilerinin YZ Algısının Dönüşümü",
      de: "From Awareness to Engagement: Shifting Perceptions of AI Among Planning Students"
    },
    venue: { en: "Manuscript · in review", tr: "Makale · değerlendirmede", de: "Manuskript · in Begutachtung" },
    reading: { en: "How do planning students move from AI awareness to engagement?", tr: "Planlama öğrencileri YZ farkındalığından katılıma nasıl geçiyor?", de: "Wie kommen Planungsstudierende vom KI-Bewusstsein zur Beteiligung?" },
    type: { en: "Paper", tr: "Makale", de: "Beitrag" }
  },
  {
    year: "2025",
    title: {
      en: "Assessing Urban Morphological Complexity Through Fractal Geometry: Evidence From Turkish Cities",
      tr: "Kentsel Morfolojik Karmaşıklığın Fraktal Geometriyle Değerlendirilmesi: Türkiye Kentlerinden Kanıtlar",
      de: "Assessing Urban Morphological Complexity Through Fractal Geometry: Evidence From Turkish Cities"
    },
    venue: { en: "Architecture — IAU Journal", tr: "Architecture — IAU Journal", de: "Architecture — IAU Journal" },
    type: { en: "Journal", tr: "Dergi", de: "Zeitschrift" },
    doi: "https://doi.org/10.17932/IAU.ARCH.2015.017/arch_v011i2005",
    reading: { en: "What distinguishes urban forms in Türkiye? A comparison using fractal geometry.", tr: "Türkiye’de kent biçimlerini ne ayırıyor? Fraktal geometriyle bir karşılaştırma.", de: "Was unterscheidet Stadtformen in der Türkei? Ein Vergleich mittels fraktaler Geometrie." }
  },
  {
    year: "2025",
    title: {
      en: "How Can Urban Planners in Türkiye Foster Stronger Connections with the Agricultural/Food Sector While Transitioning from Closed Plans to Open Plans?",
      tr: "Türkiye'de Kent Plancıları Kapalı Planlardan Açık Planlara Geçerken Tarım/Gıda Sektörüyle Daha Güçlü Bağlar Nasıl Kurabilir?",
      de: "How Can Urban Planners in Türkiye Foster Stronger Connections with the Agricultural/Food Sector While Transitioning from Closed Plans to Open Plans?"
    },
    venue: {
      en: "Journal of Planning (Planlama)",
      tr: "Journal of Planning (Planlama)",
      de: "Journal of Planning (Planlama)"
    },
    type: { en: "Journal", tr: "Dergi", de: "Zeitschrift" },
    doi: "https://doi.org/10.14744/planlama.2024.52386",
    reading: { en: "How can open planning connect planners and the food sector?", tr: "Açık planlama, plancılarla gıda sektörünü nasıl buluşturabilir?", de: "Wie kann offene Planung die Verbindung zur Lebensmittelbranche stärken?" }
  },
  {
    year: "2025",
    title: {
      en: "Advanced Quantification of Urban Complexity and Adaptive Capacity: Sub-Fractal Analysis and Spatial Statistics in Izmir",
      tr: "Kentsel Karmaşıklık ve Uyarlanabilirlik Kapasitesinin İleri Nicelendirmesi: İzmir'de Alt-Fraktal Analiz ve Mekânsal İstatistik",
      de: "Advanced Quantification of Urban Complexity and Adaptive Capacity: Sub-Fractal Analysis and Spatial Statistics in Izmir"
    },
    venue: { en: "AESOP 2025 · Istanbul", tr: "AESOP 2025 · İstanbul", de: "AESOP 2025 · Istanbul" },
    type: { en: "Talk", tr: "Sunum", de: "Vortrag" },
    reading: { en: "How can adaptability be measured? Sub-fractal analysis meets spatial statistics in İzmir.", tr: "Uyarlanabilirlik nasıl ölçülür? İzmir’de alt-fraktal analiz ile mekânsal istatistik birlikte ele alınıyor.", de: "Wie misst man Anpassungsfähigkeit? Subfraktale Analyse und Raumstatistik am Beispiel İzmir." }
  },
  {
    year: "2025",
    title: {
      en: "Exploring Regionalization and Centralization in Izmir: A Dual-Phase Analysis of Urban Morphology Using Sub-Fractal and Space Syntax Methods",
      tr: "İzmir'de Bölgeselleşme ve Merkezileşmenin İncelenmesi: Alt-Fraktal ve Mekân Dizimi Yöntemleriyle İki Evreli Kentsel Morfoloji Analizi",
      de: "Exploring Regionalization and Centralization in Izmir: A Dual-Phase Analysis of Urban Morphology Using Sub-Fractal and Space Syntax Methods"
    },
    venue: { en: "AESOP 2025 · Istanbul", tr: "AESOP 2025 · İstanbul", de: "AESOP 2025 · Istanbul" },
    type: { en: "Poster", tr: "Poster", de: "Poster" },
    reading: { en: "Where does İzmir centralise? A two-phase comparison using sub-fractals and space syntax.", tr: "İzmir nerede merkezileşiyor? Alt-fraktallar ve mekân dizimiyle iki aşamalı bir karşılaştırma.", de: "Wo zentralisiert sich İzmir? Zweiphasiger Vergleich mit Subfraktalen und Space Syntax." }
  },
  {
    year: "2024",
    title: {
      en: "Dijitalleşen Araçlarda Kentsel Karmaşıklığın Ölçülmesi ve Alt-Fraktal Analizlerin Mekansal İstatistiği",
      tr: "Dijitalleşen Araçlarda Kentsel Karmaşıklığın Ölçülmesi ve Alt-Fraktal Analizlerin Mekansal İstatistiği",
      de: "Dijitalleşen Araçlarda Kentsel Karmaşıklığın Ölçülmesi ve Alt-Fraktal Analizlerin Mekansal İstatistiği"
    },
    venue: {
      en: "47th World Town Planning Day Colloquium",
      tr: "47. Dünya Şehircilik Günü Kolokyumu",
      de: "47. Kolloquium zum Weltstädtebautag"
    },
    type: { en: "Talk", tr: "Sunum", de: "Vortrag" },
    reading: { en: "How can digital tools measure complexity? Spatial statistics of sub-fractals.", tr: "Dijital araçlar karmaşıklığı nasıl ölçebilir? Alt-fraktalların mekânsal istatistiği.", de: "Wie messen digitale Werkzeuge Komplexität? Räumliche Statistik von Subfraktalen." }
  },
  {
    year: "2024",
    title: {
      en: "Transition from Traditional Urban Models to Complex System Models",
      tr: "Geleneksel Kent Modellerinden Karmaşık Sistem Modellerine Geçiş",
      de: "Transition from Traditional Urban Models to Complex System Models"
    },
    venue: {
      en: "Journal of Planning (Planlama)",
      tr: "Journal of Planning (Planlama)",
      de: "Journal of Planning (Planlama)"
    },
    type: { en: "Journal", tr: "Dergi", de: "Zeitschrift" },
    doi: "https://doi.org/10.14744/planlama.2024.38243",
    reading: { en: "What changes when a city is modelled as a complex system?", tr: "Kent karmaşık sistem olarak modellenince ne değişir?", de: "Was ändert sich, wenn die Stadt als komplexes System modelliert wird?" }
  },
  {
    year: "2023",
    title: {
      en: "Conceptualizations of Urban, Rural and Region in \"Urban Age\"",
      tr: "\"Kentsel Çağ\"da Kent, Kır ve Bölge Kavramsallaştırmaları",
      de: "Conceptualizations of Urban, Rural and Region in \"Urban Age\""
    },
    venue: {
      en: "Architectural Sciences · book chapter",
      tr: "Mimarlık Bilimleri · kitap bölümü",
      de: "Architekturwissenschaften · Buchkapitel"
    },
    type: { en: "Chapter", tr: "Kitap bölümü", de: "Buchkapitel" },
    reading: { en: "How are city, countryside and region defined in an urban age?", tr: "Kentsel çağda kent, kır ve bölge nasıl tanımlanır?", de: "Wie definiert das urbane Zeitalter Stadt, Land und Region?" }
  },
  {
    year: "2023",
    title: {
      en: "İzmir Bölgesinin Merkezileşme Eğilimlerinin Alt-fraktal Analiz Yöntemiyle İrdelenmesi",
      tr: "İzmir Bölgesinin Merkezileşme Eğilimlerinin Alt-fraktal Analiz Yöntemiyle İrdelenmesi",
      de: "İzmir Bölgesinin Merkezileşme Eğilimlerinin Alt-fraktal Analiz Yöntemiyle İrdelenmesi"
    },
    venue: {
      en: "23rd National Regional Science and Planning Congress",
      tr: "23. Ulusal Bölge Bilimi ve Planlama Kongresi",
      de: "23. Nationaler Kongress für Regionalwissenschaft und Planung"
    },
    type: { en: "Paper", tr: "Bildiri", de: "Beitrag" },
    reading: { en: "How can İzmir’s centralisation be traced? A regional sub-fractal analysis.", tr: "İzmir’in merkezileşmesi nasıl izlenir? Bölgesel alt-fraktal analiz.", de: "Wie lässt sich İzmirs Zentralisierung verfolgen? Regionale subfraktale Analyse." }
  }
];

/* Skill groups. Technical names stay as they are; group labels translate. */
window.TOOLBOX = [
  {
    label: { en: "Modelling", tr: "Modelleme", de: "Modellierung" },
    items: {
      en: [
        "Fractal & sub-fractal analysis",
        "Spatial statistics",
        "Hotspot & cluster analysis",
        "Statistical mechanics",
        "Regression & GLM",
        "Monte Carlo",
        "Agent-based simulation"
      ],
      tr: [
        "Fraktal ve alt-fraktal analiz",
        "Mekânsal istatistik",
        "Sıcak nokta ve küme analizi",
        "İstatistiksel mekanik",
        "Regresyon ve GLM",
        "Monte Carlo",
        "Etmen tabanlı simülasyon"
      ],
      de: [
        "Fraktal- und subfraktale Analyse",
        "Räumliche Statistik",
        "Hotspot- und Clusteranalyse",
        "Statistische Mechanik",
        "Regression und GLM",
        "Monte-Carlo",
        "Agentenbasierte Simulation"
      ]
    }
  },
  {
    label: { en: "Code & data", tr: "Kod ve veri", de: "Code und Daten" },
    items: {
      en: ["Python", "TypeScript", "JavaScript", "PyTorch", "Pandas · NumPy", "PostgreSQL · SQLite", "FastAPI"],
      tr: ["Python", "TypeScript", "JavaScript", "PyTorch", "Pandas · NumPy", "PostgreSQL · SQLite", "FastAPI"],
      de: ["Python", "TypeScript", "JavaScript", "PyTorch", "Pandas · NumPy", "PostgreSQL · SQLite", "FastAPI"]
    }
  },
  {
    label: { en: "AI systems", tr: "YZ sistemleri", de: "KI-Systeme" },
    items: {
      en: [
        "LLM integration",
        "Retrieval-augmented generation",
        "Multi-model orchestration",
        "Multimodal pipelines",
        "Whisper transcription",
        "Evaluation & benchmarking"
      ],
      tr: [
        "LLM entegrasyonu",
        "Erişimle güçlendirilmiş üretim",
        "Çok model orkestrasyonu",
        "Çok kipli hatlar",
        "Whisper transkripsiyonu",
        "Değerlendirme ve kıyaslama"
      ],
      de: [
        "LLM-Integration",
        "Retrieval-gestützte Generierung",
        "Mehrmodell-Orchestrierung",
        "Multimodale Pipelines",
        "Whisper-Transkription",
        "Evaluation und Benchmarking"
      ]
    }
  },
  {
    label: { en: "Space & design", tr: "Mekân ve tasarım", de: "Raum und Entwurf" },
    items: {
      en: [
        "GIS · QGIS",
        "Urban design & planning",
        "Map & dashboard design",
        "3D modelling",
        "CGI & visualisation"
      ],
      tr: [
        "CBS · QGIS",
        "Kentsel tasarım ve planlama",
        "Harita ve pano tasarımı",
        "3B modelleme",
        "CGI ve görselleştirme"
      ],
      de: [
        "GIS · QGIS",
        "Städtebau und Planung",
        "Karten- und Dashboard-Gestaltung",
        "3D-Modellierung",
        "CGI und Visualisierung"
      ]
    }
  },
  {
    label: { en: "Platforms", tr: "Platformlar", de: "Plattformen" },
    items: {
      en: ["React · Next.js", "Node.js · Vite", "Streamlit", "Docker", "GitHub Actions", "Linux"],
      tr: ["React · Next.js", "Node.js · Vite", "Streamlit", "Docker", "GitHub Actions", "Linux"],
      de: ["React · Next.js", "Node.js · Vite", "Streamlit", "Docker", "GitHub Actions", "Linux"]
    }
  },
  {
    label: { en: "Scholarship", tr: "Akademik", de: "Wissenschaft" },
    items: {
      en: [
        "Academic writing",
        "Peer review — Heliyon, Land Use Policy",
        "Conference presentations",
        "Studio & course instruction"
      ],
      tr: [
        "Akademik yazım",
        "Hakemlik — Heliyon, Land Use Policy",
        "Konferans sunumları",
        "Stüdyo ve ders yürütücülüğü"
      ],
      de: [
        "Wissenschaftliches Schreiben",
        "Peer Review — Heliyon, Land Use Policy",
        "Konferenzvorträge",
        "Studio- und Lehrtätigkeit"
      ]
    }
  }
];

/* Four research focus areas shown on the front page. */
window.FOCUS = [
  {
    icon: "city",
    title: { en: "Urban complexity", tr: "Kentsel karmaşıklık", de: "Urbane Komplexität" },
    body: {
      en: "Sub-fractal and dual-phase analyses of urban form — measuring how cities scale, adapt and transition between morphological regimes.",
      tr: "Kentsel biçimin alt-fraktal ve iki evreli analizleri — kentlerin nasıl ölçeklendiğini, uyarlandığını ve morfolojik rejimler arasında nasıl geçtiğini ölçmek.",
      de: "Subfraktale und zweiphasige Analysen urbaner Form — messen, wie Städte skalieren, sich anpassen und zwischen morphologischen Regimen wechseln."
    }
  },
  {
    icon: "grid",
    title: { en: "Spatial intelligence", tr: "Mekânsal zekâ", de: "Räumliche Intelligenz" },
    body: {
      en: "GIS-native analytics and regime-conditioned models that turn spatial data into audit-ready evidence for planning decisions.",
      tr: "Mekânsal veriyi planlama kararları için denetlenebilir kanıta dönüştüren CBS-yerlisi analitik ve rejim koşullu modeller.",
      de: "GIS-native Analytik und regimebedingte Modelle, die räumliche Daten in prüfbare Evidenz für Planungsentscheidungen verwandeln."
    }
  },
  {
    icon: "agent",
    title: { en: "Agentic systems", tr: "Etmen tabanlı sistemler", de: "Agentische Systeme" },
    body: {
      en: "Multi-model AI workbenches — IDEs, retrieval platforms and simulation engines — that operationalise research as usable software.",
      tr: "Çok modelli YZ tezgâhları — IDE'ler, erişim platformları ve simülasyon motorları — araştırmayı kullanılabilir yazılım olarak işletir.",
      de: "Mehrmodellige KI-Werkbänke — IDEs, Retrieval-Plattformen und Simulationsmaschinen — die Forschung als nutzbare Software betreiben."
    }
  },
  {
    icon: "heart",
    title: { en: "Health & care", tr: "Sağlık ve bakım", de: "Gesundheit und Pflege" },
    body: {
      en: "Digital-psychiatry simulation, multimodal mood modelling and clinical decision support, each with an explicit evaluation loop.",
      tr: "Dijital psikiyatri simülasyonu, çok kipli ruh hâli modellemesi ve klinik karar desteği; her biri açık bir değerlendirme döngüsüyle.",
      de: "Simulation in der digitalen Psychiatrie, multimodale Stimmungsmodellierung und klinische Entscheidungshilfe, jeweils mit expliziter Evaluationsschleife."
    }
  }
];

/* Open manuscripts and studies listed under the toolbox. */
window.RESEARCH = [
  {
    title: {
      en: "Landscape and Urban Planning — manuscript",
      tr: "Landscape and Urban Planning — makale",
      de: "Landscape and Urban Planning — Manuskript"
    },
    meta: { en: "Manuscript · LUP-D-26-02193", tr: "Makale · LUP-D-26-02193", de: "Manuskript · LUP-D-26-02193" },
    blurb: {
      en: "Mask-aware urban growth modelling with reaction–diffusion dynamics, calibration and uncertainty quantification for planning practice.",
      tr: "Planlama pratiği için tepkime–difüzyon dinamikleri, kalibrasyon ve belirsizlik nicelendirmesiyle maske duyarlı kentsel büyüme modellemesi.",
      de: "Maskenbewusste urbane Wachstumsmodellierung mit Reaktions-Diffusions-Dynamik, Kalibrierung und Unsicherheitsquantifizierung für die Planungspraxis."
    },
    /* private repository, not linked: github.com/mustafaras/LUP-D-26-02193 */
    private: true
  },
  {
    title: { en: "Belief Emergence", tr: "İnancın Belirişi", de: "Entstehung von Überzeugungen" },
    meta: {
      en: "Reproducible study · 2026",
      tr: "Yeniden üretilebilir çalışma · 2026",
      de: "Reproduzierbare Studie · 2026"
    },
    blurb: {
      en: "How beliefs aggregate across panel populations: harmonised data, derived metrics and a fully scripted analysis pipeline.",
      tr: "İnançların panel popülasyonları boyunca nasıl toplandığı: uyumlaştırılmış veri, türetilmiş ölçütler ve tamamen betiklenmiş bir analiz hattı.",
      de: "Wie sich Überzeugungen über Panelpopulationen aggregieren: harmonisierte Daten, abgeleitete Kennzahlen und eine vollständig skriptgesteuerte Analyse-Pipeline."
    },
    private: true
  },
  {
    title: {
      en: "Regime-Conditioned Urban Morphology",
      tr: "Rejim Koşullu Kentsel Morfoloji",
      de: "Regimebedingte urbane Morphologie"
    },
    meta: { en: "Research UI · 2026", tr: "Araştırma arayüzü · 2026", de: "Forschungsoberfläche · 2026" },
    blurb: {
      en: "Diagnostics-first evaluation of urban change forecasts: PR-AUC, MAE, Moran's I and calibration reported alongside reproducible maps.",
      tr: "Kentsel değişim öngörülerinin tanılama öncelikli değerlendirmesi: PR-AUC, MAE, Moran's I ve kalibrasyon, yeniden üretilebilir haritalarla birlikte raporlanır.",
      de: "Diagnostikorientierte Bewertung urbaner Wandelprognosen: PR-AUC, MAE, Moran's I und Kalibrierung, berichtet neben reproduzierbaren Karten."
    },
    private: true
  }
];

/* Restricted work — conceptual and anonymous by design.
   No repository names, URLs, DOIs, counts or result claims belong in this block. */
window.RESTRICTED = {
  note: {
    en: "private study · on request",
    tr: "özel çalışma · talep üzerine",
    de: "interne Studie · auf Anfrage"
  },
  items: [
    {
      id: "R-01",
      title: {
        en: "Spatial causality and regime transitions",
        tr: "Mekânsal nedensellik ve rejim geçişleri",
        de: "Räumliche Kausalität und Regimeübergänge"
      },
      line: {
        en: "How urban systems flip between morphological regimes, and which spatial conditions trigger the transition.",
        tr: "Kentsel sistemlerin morfolojik rejimler arasında nasıl salındığı ve bu geçişi hangi mekânsal koşulların tetiklediği.",
        de: "Wie urbane Systeme zwischen morphologischen Regimen kippen — und welche räumlichen Bedingungen diesen Übergang auslösen."
      }
    },
    {
      id: "R-02",
      title: {
        en: "Evaluation protocols in clinical simulation",
        tr: "Klinik simülasyonda değerlendirme protokolleri",
        de: "Evaluationsprotokolle in der klinischen Simulation"
      },
      line: {
        en: "Review protocols for synthetic clinical scenarios: when a simulation may count as evidence.",
        tr: "Sentetik klinik senaryolar için inceleme protokolleri: bir simülasyon ne zaman kanıt sayılabilir.",
        de: "Prüfprotokolle für synthetische klinische Szenarien: wann eine Simulation als Evidenz zählen darf."
      }
    },
    {
      id: "R-03",
      title: {
        en: "Traceability in agent orchestration",
        tr: "Etmen orkestrasyonunda izlenebilirlik",
        de: "Nachvollziehbarkeit in der Agentenorchestrierung"
      },
      line: {
        en: "Logging, replayability and the limits of multi-step agent pipelines.",
        tr: "Günlükleme, yeniden oynatılabilirlik ve çok adımlı etmen hatlarının sınırları.",
        de: "Protokollierung, Wiederholbarkeit und die Grenzen mehrstufiger Agentenpipelines."
      }
    },
    {
      id: "R-04",
      title: {
        en: "Morphological measurement and calibration",
        tr: "Morfolojik ölçüm ve kalibrasyon",
        de: "Morphologische Messung und Kalibrierung"
      },
      line: {
        en: "Calibrating fractal and sub-fractal measures across uneven administrative units.",
        tr: "Fraktal ve alt-fraktal ölçütlerin eşitsiz yönetim birimleri boyunca kalibrasyonu.",
        de: "Kalibrierung fraktaler und subfraktaler Maße über ungleiche administrative Einheiten hinweg."
      }
    },
    {
      id: "R-05",
      title: {
        en: "Auditability in generative design",
        tr: "Üretken tasarımda denetlenebilirlik",
        de: "Prüfbarkeit im generativen Entwurf"
      },
      line: {
        en: "How generative design output is recorded so that it stays open to inspection.",
        tr: "Üretken tasarım çıktısının denetime açık kalması için nasıl kaydedildiği.",
        de: "Wie generative Entwurfsausgaben dokumentiert werden, damit sie überprüfbar bleiben."
      }
    }
  ]
};

/* ==========================================================================
   Instrument layer (round 3). Strings for the measurement UI: live readout,
   register lines, schematic plates, notation strip, palette output, themes.
   Kept in its own object so the page copy above stays untouched.
   Every value that a reader can see is { en, tr, de }.
   ========================================================================== */
window.INSTRUMENT = {
  en: {
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    themeToForge: "Switch to the Doomsday green theme",
    themeNow: "theme",
    readout: "Live readout",
    clock: "Ankara time",
    coords: "Coordinates",
    orcidCheck: "ORCID check digit",
    pointer: "Pointer",
    register: "Register",
    units: {
      threads: "threads",
      featured: "featured",
      records: "records",
      papers: "papers",
      groups: "groups",
      closed: "closed lines",
      inboxes: "inboxes"
    },
    normScale: "normalized 0–1",
    yearUnit: "yr",
    seed: "seed",
    marks: "marks",
    schematic: "schematic · generative signature",
    sketchAria: "Schematic generative signature for {name}: a seeded curve, not measured data.",
    redacted: "redacted",
    stamp: "restricted",
    lastComputed: "last computed",
    scroll: "scroll",
    bibtex: "BibTeX",
    bibtexCopied: "BibTeX copied to clipboard",
    footnote: "DOI record",
    backToRef: "back to reference",
    reproTitle: "Reproducibility",
    errTitle: "Measurement error",
    errCode: "ERR 404 · no reading at this path",
    errRef: "reference",
    errPath: "requested path",
    checksum: "content checksum",
    notation: "Method / notation",
    notationLead:
      "Five expressions from the growth-forecasting manuscript, rendered from its own LaTeX: the base operator with its two extensions, the three-class target and the normalisation step. Every row is set from the source file named on it; nothing here is typed by hand.",
    fieldNote:
      "Demonstration field, not a result: the reaction–diffusion pattern behind the ledger is generated in this browser with Gray–Scott kinetics and is not the manuscript's parameterisation.",
    stripLink: "Full formula sheet →",
    repro: { code: "code", data: "data", seed: "seed" },
    ticker: "keyword · projects carrying it",
    plateAxis: "axis",
    scale: "scale",
    plate: "Plate"
  },
  tr: {
    themeToLight: "Açık temaya geç",
    themeToDark: "Koyu temaya geç",
    themeToForge: "Doomsday yeşili temaya geç",
    themeNow: "tema",
    readout: "Canlı okuma",
    clock: "Ankara saati",
    coords: "Koordinatlar",
    orcidCheck: "ORCID sağlama basamağı",
    pointer: "İmleç",
    register: "Kayıt",
    units: {
      threads: "hat",
      featured: "seçili",
      records: "kayıt",
      papers: "yayın",
      groups: "grup",
      closed: "kapalı hat",
      inboxes: "adres"
    },
    normScale: "normalize 0–1",
    yearUnit: "yıl",
    seed: "tohum",
    marks: "işaret",
    schematic: "şematik · üretken imza",
    sketchAria: "{name} için şematik üretken imza: tohumlanmış bir eğri, ölçülmüş veri değil.",
    redacted: "gizlenmiş",
    stamp: "kısıtlı",
    lastComputed: "son hesaplama",
    scroll: "kaydırma",
    bibtex: "BibTeX",
    bibtexCopied: "BibTeX panoya kopyalandı",
    footnote: "DOI kaydı",
    backToRef: "kaynağa dön",
    reproTitle: "Yeniden üretilebilirlik",
    errTitle: "Ölçüm hatası",
    errCode: "ERR 404 · bu yolda okuma yok",
    errRef: "referans",
    errPath: "istenen yol",
    checksum: "içerik sağlaması",
    notation: "Yöntem / gösterim",
    notationLead:
      "Büyüme öngörüsü elyazmasından beş ifade, kendi LaTeX'iyle dizildi: temel operatör ve iki uzantısı, üç sınıflı hedef ile normalleştirme adımı. Her satır, üzerinde adı yazan kaynak dosyadan dizildi; burada hiçbir ifade elle yazılmadı.",
    fieldNote:
      "Gösterim alanı, sonuç değil: defterin arkasındaki reaksiyon–difüzyon deseni bu tarayıcıda Gray–Scott kinetiğiyle üretilir ve elyazmasının parametrelemesi değildir.",
    stripLink: "Tam formül defteri →",
    repro: { code: "kod", data: "veri", seed: "tohum" },
    ticker: "anahtar sözcük · taşıyan proje",
    plateAxis: "eksen",
    scale: "ölçek",
    plate: "Plaka"
  },
  de: {
    themeToLight: "Zum hellen Thema wechseln",
    themeToDark: "Zum dunklen Thema wechseln",
    themeToForge: "Zum Doomsday-Grün-Thema wechseln",
    themeNow: "Thema",
    readout: "Live-Ablesung",
    clock: "Ankara-Zeit",
    coords: "Koordinaten",
    orcidCheck: "ORCID-Prüfziffer",
    pointer: "Cursor",
    register: "Register",
    units: {
      threads: "Stränge",
      featured: "ausgewählt",
      records: "Einträge",
      papers: "Beiträge",
      groups: "Gruppen",
      closed: "geschlossene Linien",
      inboxes: "Adressen"
    },
    normScale: "normiert 0–1",
    yearUnit: "a",
    seed: "Seed",
    marks: "Marken",
    schematic: "schematisch · generative Signatur",
    sketchAria: "Schematische generative Signatur für {name}: eine gesetzte Kurve, keine Messdaten.",
    redacted: "geschwärzt",
    stamp: "gesperrt",
    lastComputed: "zuletzt berechnet",
    scroll: "Scroll",
    bibtex: "BibTeX",
    bibtexCopied: "BibTeX in die Zwischenablage kopiert",
    footnote: "DOI-Datensatz",
    backToRef: "zurück zur Referenz",
    reproTitle: "Reproduzierbarkeit",
    errTitle: "Messfehler",
    errCode: "ERR 404 · kein Messwert auf diesem Pfad",
    errRef: "Referenz",
    errPath: "angeforderter Pfad",
    checksum: "Inhalts-Prüfsumme",
    notation: "Methode / Notation",
    notationLead:
      "Fünf Ausdrücke aus dem Manuskript zur Wachstumsprognose, aus ihrem eigenen LaTeX gesetzt: der Grundoperator mit seinen zwei Erweiterungen, das Dreiklassen-Ziel und die Normierung. Jede Zeile ist aus der genannten Quelldatei gesetzt; nichts davon ist von Hand geschrieben.",
    fieldNote:
      "Demonstrationsfeld, kein Ergebnis: Das Reaktion–Diffusions-Muster hinter dem Register entsteht in diesem Browser mit Gray–Scott-Kinetik und ist nicht die Parametrisierung des Manuskripts.",
    stripLink: "Vollständiges Formelblatt →",
    repro: { code: "Code", data: "Daten", seed: "Seed" },
    ticker: "Stichwort · Projekte damit",
    plateAxis: "Achse",
    scale: "Maßstab",
    plate: "Tafel"
  }
};

/* The notation strip's five expressions used to live here as hand-written
   ASCII, which put a term in the model that the manuscript does not contain.
   They are now rendered from the manuscript's own LaTeX at build time and
   shipped as assets/js/methods-prerender.js — run `node tools/build_math.js`.
   Do not reintroduce a hand-typed equation in this file. */
