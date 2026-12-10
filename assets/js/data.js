/* ==========================================================================
   Single source of truth for site content — English and Turkish.
   Edit this file to update every page in both languages.
   Any field that differs per language is an object: { en: "…", tr: "…" }.
   ========================================================================== */

window.SITE = {
  name: "Mustafa Raşit Şahin",
  short: "Mustafa Raşit",
  handle: "mustafaras",
  location: { en: "Ankara, Türkiye", tr: "Ankara, Türkiye" },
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
    tr: ["Kentsel morfoloji", "Mekânsal karmaşıklık", "Etmen tabanlı YZ", "Bilimsel görselleştirme"]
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
    ]
  }
};

/* Category keys stay in English: they appear in URLs (?cat=) and drive the
   generated figure kinds, so only the visible label is translated. */
window.CATEGORY_LABELS = {
  "Urban AI": { en: "Urban AI", tr: "Kentsel YZ" },
  Research: { en: "Research", tr: "Araştırma" },
  Agentic: { en: "Agentic", tr: "Etmen tabanlı" },
  "Scientific Viz": { en: "Scientific Viz", tr: "Bilimsel görselleştirme" },
  "Health AI": { en: "Health AI", tr: "Sağlık YZ" },
  Tooling: { en: "Tooling", tr: "Araçlar" }
};

/* Interface strings rendered from JavaScript, one block per language. */
window.UI = {
  en: {
    locale: "en-GB",
    numberLocale: "en-GB",
    figLabel: "Fig.",
    themeLight: "Switch to light theme",
    themeDark: "Switch to dark theme",
    source: "Source",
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
      archiveHint: "16 projects",
      toggleTheme: "Toggle theme",
      toggleThemeHint: "light / dark",
      copyEmail: "Copy e-mail",
      openGithub: "Open GitHub",
      openOrcid: "Open ORCID"
    },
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
      archiveHint: "16 proje",
      toggleTheme: "Temayı değiştir",
      toggleThemeHint: "açık / koyu",
      copyEmail: "E-postayı kopyala",
      openGithub: "GitHub'ı aç",
      openOrcid: "ORCID'i aç"
    },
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
  }
};

window.PROJECTS = [
  {
    id: "regime-conditioned-urban-morphology",
    title: {
      en: "Regime-Conditioned Urban Morphology Lab",
      tr: "Rejim Koşullu Kentsel Morfoloji Laboratuvarı"
    },
    category: "Urban AI",
    lang: "HTML",
    year: "2026",
    blurb: {
      en: "An interactive research interface for mask-aware urban change forecasting, pairing manuscript artefacts with diagnostics such as PR-AUC, MAE, Moran's I and calibration.",
      tr: "Maske duyarlı kentsel değişim öngörüsü için etkileşimli bir araştırma arayüzü; makale çıktılarını PR-AUC, MAE, Moran's I ve kalibrasyon gibi tanılama ölçütleriyle eşleştirir."
    },
    detail: {
      en: "The lab exists so a forecast can be audited rather than admired. Every map is shown next to the numbers that qualify it — precision-recall, error surfaces, spatial autocorrelation and calibration curves — and each figure is regenerated from the same pipeline that produced the manuscript.",
      tr: "Laboratuvar, bir öngörünün beğenilmesi değil denetlenebilmesi için var. Her harita, onu nitelendiren sayıların yanında gösterilir — kesinlik-duyarlılık, hata yüzeyleri, mekânsal otokorelasyon ve kalibrasyon eğrileri — ve her şekil, makaleyi üreten aynı iş akışından yeniden üretilir."
    },
    tags: {
      en: ["Urban change", "Forecasting", "Diagnostics", "Research UI"],
      tr: ["Kentsel değişim", "Öngörü", "Tanılama", "Araştırma arayüzü"]
    },
    repo: "https://github.com/mustafaras/regime_conditioned_urban_morphology",
    demo: "https://mustafaras.github.io/regime_conditioned_urban_morphology/",
    featured: true,
    accent: "violet"
  },
  {
    id: "urban-growth-forecasting",
    title: { en: "Urban Growth Forecasting", tr: "Kentsel Büyüme Öngörüsü" },
    category: "Urban AI",
    lang: "Python",
    year: "2026",
    blurb: {
      en: "A scientific platform for mask-aware reaction–diffusion urban growth that unifies simulation, calibration, validation and uncertainty quantification in one interface.",
      tr: "Maske duyarlı tepkime–difüzyon kentsel büyüme için simülasyon, kalibrasyon, doğrulama ve belirsizlik nicelendirmesini tek arayüzde birleştiren bilimsel bir platform."
    },
    detail: {
      en: "Reaction–diffusion dynamics are fitted to observed land-use transitions, then propagated forward under explicit constraints. Calibration, validation and uncertainty quantification share one workspace, so the gap between a model and its claim stays visible.",
      tr: "Tepkime–difüzyon dinamikleri gözlenen arazi kullanımı geçişlerine uyarlanır, ardından açık kısıtlar altında ileriye yayılır. Kalibrasyon, doğrulama ve belirsizlik nicelendirmesi tek bir çalışma alanını paylaşır; böylece model ile iddiası arasındaki açıklık görünür kalır."
    },
    tags: {
      en: ["Reaction–diffusion", "Calibration", "Uncertainty", "Visual analytics"],
      tr: ["Tepkime–difüzyon", "Kalibrasyon", "Belirsizlik", "Görsel analitik"]
    },
    repo: "https://github.com/mustafaras/urban_growth_forcasting",
    demo: "https://mustafaras.github.io/urban_growth_forcasting/",
    featured: true,
    accent: "ember"
  },
  {
    id: "belief-emergence",
    title: { en: "Belief Emergence", tr: "İnancın Belirişi" },
    category: "Research",
    lang: "TypeScript",
    year: "2026",
    blurb: {
      en: "A fully reproducible study: data ingestion and harmonisation, panel construction, analysis, derived metrics, figures and the LaTeX manuscript sources.",
      tr: "Tamamen yeniden üretilebilir bir çalışma: veri alımı ve uyumlaştırma, panel kurulumu, analiz, türetilmiş ölçütler, şekiller ve LaTeX makale kaynakları."
    },
    detail: {
      en: "The repository is the paper. Ingestion, harmonisation, panel construction, metric derivation, figures and the LaTeX sources live together, so a reader can rerun the argument instead of trusting its conclusion.",
      tr: "Depo, makalenin kendisidir. Veri alımı, uyumlaştırma, panel kurulumu, ölçüt türetimi, şekiller ve LaTeX kaynakları bir arada durur; böylece okuyucu sonuca güvenmek yerine argümanı yeniden çalıştırabilir."
    },
    tags: {
      en: ["Reproducibility", "Panel data", "LaTeX", "Vite"],
      tr: ["Yeniden üretilebilirlik", "Panel verisi", "LaTeX", "Vite"]
    },
    repo: "https://github.com/mustafaras/belief_emergence",
    demo: "https://mustafaras.github.io/belief_emergence/",
    featured: true,
    accent: "cyan"
  },
  {
    id: "synapse-ide",
    title: { en: "Synapse IDE", tr: "Synapse IDE" },
    category: "Agentic",
    lang: "TypeScript",
    year: "2025",
    blurb: {
      en: "A browser-based IDE on React and Monaco with a streaming assistant across OpenAI, Anthropic, Gemini and local Ollama, plus a safe apply-plan edit pipeline.",
      tr: "React ve Monaco üzerine kurulu, tarayıcı tabanlı bir IDE: OpenAI, Anthropic, Gemini ve yerel Ollama üzerinden akan bir asistan ile güvenli bir apply-plan düzenleme hattı."
    },
    detail: {
      en: "Models propose; the runtime disposes. Edits arrive as explicit plans that are validated and applied step by step, and every tool call is traced — which is what makes a multi-model assistant usable on real code.",
      tr: "Modeller önerir, çalışma zamanı karar verir. Düzenlemeler doğrulanan ve adım adım uygulanan açık planlar olarak gelir; her araç çağrısı izlenir — çok modelli bir asistanı gerçek kod üzerinde kullanılabilir kılan budur."
    },
    tags: {
      en: ["Monaco", "Streaming LLM", "Apply-plan", "Tracing"],
      tr: ["Monaco", "Akan LLM", "Apply-plan", "İzleme"]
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
      tr: "Horizon — Kuantum Kütleçekimi Atlası"
    },
    category: "Scientific Viz",
    lang: "JavaScript",
    year: "2026",
    blurb: {
      en: "An interactive atlas of quantum gravity with WebGL black-hole thermodynamics, QFT scattering, spacetime curvature, holography and experimental constraints.",
      tr: "Kuantum kütleçekiminin etkileşimli atlası: WebGL ile kara delik termodinamiği, kuantum alan teorisi saçılması, uzay-zaman eğriliği, holografi ve deneysel kısıtlar."
    },
    detail: {
      en: "Black-hole thermodynamics, scattering amplitudes, curvature and holographic bounds, rendered as instruments rather than illustrations: drag a parameter and watch the constraint surface respond.",
      tr: "Kara delik termodinamiği, saçılma genlikleri, eğrilik ve holografik sınırlar illüstrasyon değil ölçüm aleti olarak işlenir: bir parametreyi sürükleyin ve kısıt yüzeyinin yanıtını izleyin."
    },
    tags: {
      en: ["WebGL", "Shaders", "Physics", "Data viz"],
      tr: ["WebGL", "Gölgelendiriciler", "Fizik", "Veri görselleştirme"]
    },
    repo: "https://github.com/mustafaras/horizon-quantum-gravity-atlas",
    demo: "https://mustafaras.github.io/horizon-quantum-gravity-atlas/",
    featured: true,
    accent: "cyan"
  },
  {
    id: "moodforge",
    title: { en: "MoodForge Advanced", tr: "MoodForge Advanced" },
    category: "Health AI",
    lang: "Python",
    year: "2025",
    blurb: {
      en: "A multimodal simulation engine for digital psychiatry: synthetic patients, daily psychological profiles, and evaluation through NLP, emotion and psychometrics.",
      tr: "Dijital psikiyatri için çok kipli bir simülasyon motoru: sentetik hastalar, günlük psikolojik profiller ve doğal dil işleme, duygu ve psikometri üzerinden değerlendirme."
    },
    detail: {
      en: "Synthetic cohorts are generated day by day, then judged by the same instruments a clinician would use — language, affect and psychometric scores — so a simulation can fail honestly.",
      tr: "Sentetik kohortlar gün gün üretilir, ardından bir klinisyenin kullanacağı aynı araçlarla — dil, duygu durumu ve psikometrik puanlar — değerlendirilir; böylece bir simülasyon dürüstçe başarısız olabilir."
    },
    tags: {
      en: ["Synthetic patients", "Multimodal", "Psychometrics", "Simulation"],
      tr: ["Sentetik hastalar", "Çok kipli", "Psikometri", "Simülasyon"]
    },
    repo: "https://github.com/mustafaras/moodforge_advanced_psychiatry_psychology",
    demo: "",
    cite: "https://doi.org/10.5281/zenodo.17164900",
    featured: true,
    accent: "ember"
  },
  {
    id: "periodic-intelligence-lab",
    title: { en: "Periodic Intelligence Lab", tr: "Periyodik Zekâ Laboratuvarı" },
    category: "Scientific Viz",
    lang: "JavaScript",
    year: "2026",
    blurb: {
      en: "An interactive atlas of matter with 3D atoms, orbital clouds, periodic trends, spectra, compounds and cosmic origin.",
      tr: "Maddenin etkileşimli atlası: 3B atomlar, yörünge bulutları, periyodik eğilimler, spektrumlar, bileşikler ve kozmik köken."
    },
    detail: {
      en: "Each element is a small instrument: orbital geometry, trends across groups, spectra and nucleosynthesis origin, all in one navigable 3D scene.",
      tr: "Her element küçük bir ölçüm aletidir: yörünge geometrisi, gruplar arası eğilimler, spektrumlar ve nükleosentez kökeni, tek bir gezilebilir 3B sahnede."
    },
    tags: {
      en: ["3D", "Chemistry", "Interactive"],
      tr: ["3B", "Kimya", "Etkileşimli"]
    },
    repo: "https://github.com/mustafaras/periodic-intelligence-lab",
    demo: "https://mustafaras.github.io/periodic-intelligence-lab/"
  },
  {
    id: "cytoatlas-pro-3d",
    title: { en: "CytoAtlas Pro 3D", tr: "CytoAtlas Pro 3D" },
    category: "Scientific Viz",
    lang: "JavaScript",
    year: "2026",
    blurb: {
      en: "GPU-accelerated interactive cell biology that runs entirely in the browser.",
      tr: "Tamamen tarayıcıda çalışan, GPU hızlandırmalı etkileşimli hücre biyolojisi."
    },
    detail: {
      en: "Organelles, membranes and transport machinery rendered on the GPU with no server round trip — the whole atlas ships as static files.",
      tr: "Organeller, zarlar ve taşıma mekanizmaları sunucuya gidiş-dönüş olmadan GPU üzerinde işlenir — atlasın tamamı statik dosyalar olarak dağıtılır."
    },
    tags: {
      en: ["GPU", "Cell biology", "WebGL"],
      tr: ["GPU", "Hücre biyolojisi", "WebGL"]
    },
    repo: "https://github.com/mustafaras/cytoatlas-pro-3d",
    demo: "https://mustafaras.github.io/cytoatlas-pro-3d/"
  },
  {
    id: "solar",
    title: { en: "Solar — 3D Observatory", tr: "Solar — 3B Gözlemevi" },
    category: "Scientific Viz",
    lang: "JavaScript",
    year: "2025",
    blurb: { en: "A static 3D WebGL observatory of the solar system.", tr: "Güneş sisteminin statik 3B WebGL gözlemevi." },
    detail: {
      en: "A single static page that orbits, tilts and scales the solar system, built to test how far WebGL can go without a build step.",
      tr: "Güneş sistemini yörüngede döndüren, eğen ve ölçekleyen tek bir statik sayfa; WebGL'in derleme adımı olmadan nereye kadar gidebildiğini sınamak için yapıldı."
    },
    tags: {
      en: ["WebGL", "Astronomy", "Static site"],
      tr: ["WebGL", "Astronomi", "Statik site"]
    },
    repo: "https://github.com/mustafaras/solar",
    demo: "https://mustafaras.github.io/solar/"
  },
  {
    id: "synapse-ide-psychiatry",
    title: { en: "Synapse IDE — Psychiatry", tr: "Synapse IDE — Psikiyatri" },
    category: "Health AI",
    lang: "TypeScript",
    year: "2025",
    blurb: {
      en: "A programmable digital psychiatry workbench for modelling, simulation and analysis of clinical scenarios.",
      tr: "Klinik senaryoların modellenmesi, simülasyonu ve analizi için programlanabilir bir dijital psikiyatri tezgâhı."
    },
    detail: {
      en: "Clinical scenarios become executable notebooks: define a patient model, run it, and inspect the psychometric output alongside the code that produced it.",
      tr: "Klinik senaryolar çalıştırılabilir defterlere dönüşür: bir hasta modeli tanımlayın, çalıştırın ve psikometrik çıktıyı onu üreten kodla birlikte inceleyin."
    },
    tags: {
      en: ["Workbench", "Modelling", "Simulation"],
      tr: ["Tezgâh", "Modelleme", "Simülasyon"]
    },
    repo: "https://github.com/mustafaras/Synapse_IDE_PSYCHIATRY",
    demo: "",
    cite: "https://doi.org/10.5281/zenodo.17929634"
  },
  {
    id: "flux2-studio",
    title: {
      en: "FLUX.2 Architectural & Urban Studio",
      tr: "FLUX.2 Mimarlık ve Kent Stüdyosu"
    },
    category: "Urban AI",
    lang: "Python",
    year: "2026",
    blurb: {
      en: "A Streamlit environment for architectural and urban design generation with FLUX.2.",
      tr: "FLUX.2 ile mimari ve kentsel tasarım üretimi için bir Streamlit ortamı."
    },
    detail: {
      en: "Prompt scaffolds, control images and evaluation presets for architectural massing studies — generative design treated as a design instrument, not a slot machine.",
      tr: "Mimari kütle çalışmaları için istem iskeletleri, kontrol görüntüleri ve değerlendirme ön ayarları — üretken tasarım bir kumar makinesi değil, tasarım aleti olarak ele alınır."
    },
    tags: {
      en: ["Generative design", "Streamlit", "Diffusion"],
      tr: ["Üretken tasarım", "Streamlit", "Difüzyon"]
    },
    repo: "https://github.com/mustafaras/flux2_architectural_urban_studio",
    demo: "",
    cite: "https://doi.org/10.5281/zenodo.22109212"
  },
  {
    id: "echoforge",
    title: { en: "EchoForge Whisper", tr: "EchoForge Whisper" },
    category: "Tooling",
    lang: "Python",
    year: "2025",
    blurb: {
      en: "A multilingual audio transcription platform on Whisper with YouTube ingestion, GPT-4 analysis and an over-engineered-for-fun UI.",
      tr: "Whisper üzerine kurulu çok dilli bir ses transkripsiyon platformu: YouTube alımı, GPT-4 analizi ve eğlence için fazlasıyla abartılmış bir arayüz."
    },
    detail: {
      en: "Whisper transcription, YouTube ingestion and LLM analysis behind a deliberately excessive interface — a testbed for long-audio pipelines.",
      tr: "Whisper transkripsiyonu, YouTube alımı ve LLM analizi, bilinçli olarak aşırıya kaçan bir arayüzün arkasında — uzun ses hatları için bir deneme ortamı."
    },
    tags: {
      en: ["Whisper", "Transcription", "Multilingual"],
      tr: ["Whisper", "Transkripsiyon", "Çok dilli"]
    },
    repo: "https://github.com/mustafaras/echoforge_whisper",
    demo: "",
    cite: "https://doi.org/10.5281/zenodo.17164879"
  },
  {
    id: "medigenius",
    title: { en: "MediGenius AI", tr: "MediGenius AI" },
    category: "Health AI",
    lang: "Python",
    year: "2025",
    blurb: {
      en: "A medical AI platform with retrieval-augmented generation over 125K+ sources and multi-model support for clinical decision support.",
      tr: "125K+ kaynak üzerinde erişimle güçlendirilmiş üretim ve klinik karar desteği için çok model desteği sunan bir medikal YZ platformu."
    },
    detail: {
      en: "Retrieval over a large clinical corpus with model-agnostic orchestration, built around the idea that a clinical answer must show its sources.",
      tr: "Geniş bir klinik derlem üzerinde erişim, modelden bağımsız orkestrasyonla birleşir; kurgu, klinik bir yanıtın kaynaklarını göstermesi gerektiği fikri üzerine kuruludur."
    },
    tags: {
      en: ["RAG", "Clinical support", "Multi-model"],
      tr: ["RAG", "Klinik destek", "Çok model"]
    },
    repo: "https://github.com/mustafaras/MEDIGENIUSAI",
    demo: "",
    cite: "https://doi.org/10.5281/zenodo.17164802"
  },
  {
    id: "neuro-clarity",
    title: { en: "Neuro-Clarity", tr: "Neuro-Clarity" },
    category: "Health AI",
    lang: "Python",
    year: "2025",
    blurb: {
      en: "An AI dashboard for psychiatry that analyses mood, voice, text, video and health data with psychometric tests and patient reports.",
      tr: "Psikiyatri için ruh hâli, ses, metin, video ve sağlık verilerini psikometrik testler ve hasta raporlarıyla analiz eden bir YZ panosu."
    },
    detail: {
      en: "Multimodal signals — mood, voice, text, video, wearable data — reconciled into one longitudinal view with validated psychometric instruments.",
      tr: "Çok kipli sinyaller — ruh hâli, ses, metin, video, giyilebilir veriler — doğrulanmış psikometrik araçlarla tek bir boylamsal görünümde uzlaştırılır."
    },
    tags: {
      en: ["Dashboard", "Mood tracking", "Multimodal"],
      tr: ["Pano", "Ruh hâli izleme", "Çok kipli"]
    },
    repo: "https://github.com/mustafaras/Neuro-Clarity_Psychiatric_Psychologic_moodtracking",
    demo: "",
    cite: "https://doi.org/10.5281/zenodo.17164815"
  },
  {
    id: "aura",
    title: { en: "AURA — Local Voice Agent", tr: "AURA — Yerel Ses Ajanı" },
    category: "Agentic",
    lang: "Swift",
    year: "2026",
    blurb: {
      en: "A privacy-first local voice and computer-use agent for macOS, with a premium interaction pack.",
      tr: "macOS için gizlilik öncelikli, yerel bir ses ve bilgisayar kullanımı ajanı; premium bir etkileşim paketiyle."
    },
    detail: {
      en: "Speech, screen understanding and tool use all run on-device; nothing leaves the machine. The interaction pack is where latency and turn-taking get tuned.",
      tr: "Konuşma, ekran anlama ve araç kullanımı tamamen cihaz üzerinde çalışır; hiçbir şey makineden ayrılmaz. Etkileşim paketi, gecikme ve sıra alma davranışının ayarlandığı yerdir."
    },
    tags: {
      en: ["Voice", "Computer use", "On-device", "macOS"],
      tr: ["Ses", "Bilgisayar kullanımı", "Cihaz üzerinde", "macOS"]
    },
    repo: "https://github.com/mustafaras/AURA-Local-Voice-Agent-Premium-Pack",
    demo: ""
  },
  {
    id: "bilim-kutuphanesi",
    title: { en: "Bilim Kütüphanesi", tr: "Bilim Kütüphanesi" },
    category: "Tooling",
    lang: "Python",
    year: "2025",
    blurb: {
      en: "A multilingual book selection and Nobel archive catalogue, with personal documents kept on Google Drive.",
      tr: "Çok dilli bir kitap seçkisi ve Nobel arşivi kataloğu; kişisel belgeler Google Drive'da tutulur."
    },
    detail: {
      en: "A catalogue that treats a reading list as a research dataset: multilingual metadata, Nobel archive cross-references and a browsable interface.",
      tr: "Okuma listesini bir araştırma veri kümesi gibi ele alan bir katalog: çok dilli üst veri, Nobel arşivi çapraz referansları ve gezilebilir bir arayüz."
    },
    tags: {
      en: ["Catalogue", "Archive", "Multilingual"],
      tr: ["Katalog", "Arşiv", "Çok dilli"]
    },
    repo: "https://github.com/mustafaras/bilim-kutuphanesi",
    demo: "https://mustafaras.github.io/bilim-kutuphanesi/"
  }
];

window.PUBLICATIONS = [
  {
    year: "2026",
    title: {
      en: "İzmir'in Erken Cumhuriyet Dönemi Planlama Deneyimi (1923–1965): Aru Planı Üzerinden Yol Ağı Morfolojisi ve Fraktal Analiz",
      tr: "İzmir'in Erken Cumhuriyet Dönemi Planlama Deneyimi (1923–1965): Aru Planı Üzerinden Yol Ağı Morfolojisi ve Fraktal Analiz"
    },
    venue: { en: "Zenodo · conference paper", tr: "Zenodo · konferans bildirisi" },
    type: { en: "Paper", tr: "Bildiri" },
    doi: "https://doi.org/10.5281/zenodo.22109212"
  },
  {
    year: "2026",
    title: {
      en: "Urban complexity: Izmir's adaptive capacity through sub-fractal difference analysis",
      tr: "Kentsel karmaşıklık: İzmir'in uyarlanabilirlik kapasitesi, alt-fraktal fark analizi üzerinden"
    },
    venue: {
      en: "Environment and Planning B: Urban Analytics and City Science",
      tr: "Environment and Planning B: Urban Analytics and City Science"
    },
    type: { en: "Journal", tr: "Dergi" },
    doi: "https://doi.org/10.1177/23998083251379282"
  },
  {
    year: "2026",
    title: {
      en: "From Awareness to Engagement: Shifting Perceptions of AI Among Planning Students",
      tr: "Farkındalıktan Katılıma: Planlama Öğrencilerinin YZ Algısının Dönüşümü"
    },
    venue: { en: "Manuscript · in review", tr: "Makale · değerlendirmede" },
    type: { en: "Paper", tr: "Makale" }
  },
  {
    year: "2025",
    title: {
      en: "Assessing Urban Morphological Complexity Through Fractal Geometry: Evidence From Turkish Cities",
      tr: "Kentsel Morfolojik Karmaşıklığın Fraktal Geometriyle Değerlendirilmesi: Türkiye Kentlerinden Kanıtlar"
    },
    venue: { en: "Architecture — IAU Journal", tr: "Architecture — IAU Journal" },
    type: { en: "Journal", tr: "Dergi" },
    doi: "https://doi.org/10.17932/IAU.ARCH.2015.017/arch_v011i2005"
  },
  {
    year: "2025",
    title: {
      en: "How Can Urban Planners in Türkiye Foster Stronger Connections with the Agricultural/Food Sector While Transitioning from Closed Plans to Open Plans?",
      tr: "Türkiye'de Kent Plancıları Kapalı Planlardan Açık Planlara Geçerken Tarım/Gıda Sektörüyle Daha Güçlü Bağlar Nasıl Kurabilir?"
    },
    venue: { en: "Journal of Planning (Planlama)", tr: "Journal of Planning (Planlama)" },
    type: { en: "Journal", tr: "Dergi" },
    doi: "https://doi.org/10.14744/planlama.2024.52386"
  },
  {
    year: "2025",
    title: {
      en: "Advanced Quantification of Urban Complexity and Adaptive Capacity: Sub-Fractal Analysis and Spatial Statistics in Izmir",
      tr: "Kentsel Karmaşıklık ve Uyarlanabilirlik Kapasitesinin İleri Nicelendirmesi: İzmir'de Alt-Fraktal Analiz ve Mekânsal İstatistik"
    },
    venue: { en: "AESOP 2025 · Istanbul", tr: "AESOP 2025 · İstanbul" },
    type: { en: "Talk", tr: "Sunum" }
  },
  {
    year: "2025",
    title: {
      en: "Exploring Regionalization and Centralization in Izmir: A Dual-Phase Analysis of Urban Morphology Using Sub-Fractal and Space Syntax Methods",
      tr: "İzmir'de Bölgeselleşme ve Merkezileşmenin İncelenmesi: Alt-Fraktal ve Mekân Dizimi Yöntemleriyle İki Evreli Kentsel Morfoloji Analizi"
    },
    venue: { en: "AESOP 2025 · Istanbul", tr: "AESOP 2025 · İstanbul" },
    type: { en: "Poster", tr: "Poster" }
  },
  {
    year: "2024",
    title: {
      en: "Dijitalleşen Araçlarda Kentsel Karmaşıklığın Ölçülmesi ve Alt-Fraktal Analizlerin Mekansal İstatistiği",
      tr: "Dijitalleşen Araçlarda Kentsel Karmaşıklığın Ölçülmesi ve Alt-Fraktal Analizlerin Mekansal İstatistiği"
    },
    venue: {
      en: "47th World Town Planning Day Colloquium",
      tr: "47. Dünya Şehircilik Günü Kolokyumu"
    },
    type: { en: "Talk", tr: "Sunum" }
  },
  {
    year: "2024",
    title: {
      en: "Transition from Traditional Urban Models to Complex System Models",
      tr: "Geleneksel Kent Modellerinden Karmaşık Sistem Modellerine Geçiş"
    },
    venue: { en: "Journal of Planning (Planlama)", tr: "Journal of Planning (Planlama)" },
    type: { en: "Journal", tr: "Dergi" },
    doi: "https://doi.org/10.14744/planlama.2024.38243"
  },
  {
    year: "2023",
    title: {
      en: 'Conceptualizations of Urban, Rural and Region in "Urban Age"',
      tr: '"Kentsel Çağ"da Kent, Kır ve Bölge Kavramsallaştırmaları'
    },
    venue: { en: "Architectural Sciences · book chapter", tr: "Mimarlık Bilimleri · kitap bölümü" },
    type: { en: "Chapter", tr: "Kitap bölümü" }
  },
  {
    year: "2023",
    title: {
      en: "İzmir Bölgesinin Merkezileşme Eğilimlerinin Alt-fraktal Analiz Yöntemiyle İrdelenmesi",
      tr: "İzmir Bölgesinin Merkezileşme Eğilimlerinin Alt-fraktal Analiz Yöntemiyle İrdelenmesi"
    },
    venue: {
      en: "23rd National Regional Science and Planning Congress",
      tr: "23. Ulusal Bölge Bilimi ve Planlama Kongresi"
    },
    type: { en: "Paper", tr: "Bildiri" }
  }
];

window.TOOLBOX = [
  {
    label: { en: "Modelling", tr: "Modelleme" },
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
      ]
    }
  },
  {
    label: { en: "Code & data", tr: "Kod ve veri" },
    items: {
      en: [
        "Python",
        "TypeScript",
        "JavaScript",
        "PyTorch",
        "Pandas · NumPy",
        "PostgreSQL · SQLite",
        "FastAPI"
      ],
      tr: [
        "Python",
        "TypeScript",
        "JavaScript",
        "PyTorch",
        "Pandas · NumPy",
        "PostgreSQL · SQLite",
        "FastAPI"
      ]
    }
  },
  {
    label: { en: "AI systems", tr: "YZ sistemleri" },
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
      ]
    }
  },
  {
    label: { en: "Space & design", tr: "Mekân ve tasarım" },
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
      ]
    }
  },
  {
    label: { en: "Platforms", tr: "Platformlar" },
    items: {
      en: ["React · Next.js", "Node.js · Vite", "Streamlit", "Docker", "GitHub Actions", "Linux"],
      tr: ["React · Next.js", "Node.js · Vite", "Streamlit", "Docker", "GitHub Actions", "Linux"]
    }
  },
  {
    label: { en: "Scholarship", tr: "Akademik" },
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
      ]
    }
  }
];

window.FOCUS = [
  {
    icon: "city",
    title: { en: "Urban complexity", tr: "Kentsel karmaşıklık" },
    body: {
      en: "Sub-fractal and dual-phase analyses of urban form — measuring how cities scale, adapt and transition between morphological regimes.",
      tr: "Kentsel biçimin alt-fraktal ve iki evreli analizleri — kentlerin nasıl ölçeklendiğini, uyarlandığını ve morfolojik rejimler arasında nasıl geçtiğini ölçmek."
    }
  },
  {
    icon: "grid",
    title: { en: "Spatial intelligence", tr: "Mekânsal zekâ" },
    body: {
      en: "GIS-native analytics and regime-conditioned models that turn spatial data into audit-ready evidence for planning decisions.",
      tr: "Mekânsal veriyi planlama kararları için denetlenebilir kanıta dönüştüren CBS-yerlisi analitik ve rejim koşullu modeller."
    }
  },
  {
    icon: "agent",
    title: { en: "Agentic systems", tr: "Etmen tabanlı sistemler" },
    body: {
      en: "Multi-model AI workbenches — IDEs, retrieval platforms and simulation engines — that operationalise research as usable software.",
      tr: "Çok modelli YZ tezgâhları — IDE'ler, erişim platformları ve simülasyon motorları — araştırmayı kullanılabilir yazılım olarak işletir."
    }
  },
  {
    icon: "heart",
    title: { en: "Health & care", tr: "Sağlık ve bakım" },
    body: {
      en: "Digital-psychiatry simulation, multimodal mood modelling and clinical decision support, each with an explicit evaluation loop.",
      tr: "Dijital psikiyatri simülasyonu, çok kipli ruh hâli modellemesi ve klinik karar desteği; her biri açık bir değerlendirme döngüsüyle."
    }
  }
];

window.RESEARCH = [
  {
    title: {
      en: "Landscape and Urban Planning — manuscript",
      tr: "Landscape and Urban Planning — makale"
    },
    meta: { en: "Manuscript · LUP-D-26-02193", tr: "Makale · LUP-D-26-02193" },
    blurb: {
      en: "Mask-aware urban growth modelling with reaction–diffusion dynamics, calibration and uncertainty quantification for planning practice.",
      tr: "Planlama pratiği için tepkime–difüzyon dinamikleri, kalibrasyon ve belirsizlik nicelendirmesiyle maske duyarlı kentsel büyüme modellemesi."
    },
    link: "https://github.com/mustafaras/LUP-D-26-02193",
    linkLabel: { en: "Manuscript sources", tr: "Makale kaynakları" }
  },
  {
    title: { en: "Belief Emergence", tr: "İnancın Belirişi" },
    meta: { en: "Reproducible study · 2026", tr: "Yeniden üretilebilir çalışma · 2026" },
    blurb: {
      en: "How beliefs aggregate across panel populations: harmonised data, derived metrics and a fully scripted analysis pipeline.",
      tr: "İnançların panel popülasyonları boyunca nasıl toplandığı: uyumlaştırılmış veri, türetilmiş ölçütler ve tamamen betiklenmiş bir analiz hattı."
    },
    link: "https://github.com/mustafaras/belief_emergence",
    linkLabel: { en: "Open the study", tr: "Çalışmayı aç" }
  },
  {
    title: {
      en: "Regime-Conditioned Urban Morphology",
      tr: "Rejim Koşullu Kentsel Morfoloji"
    },
    meta: { en: "Research UI · 2026", tr: "Araştırma arayüzü · 2026" },
    blurb: {
      en: "Diagnostics-first evaluation of urban change forecasts: PR-AUC, MAE, Moran's I and calibration reported alongside reproducible maps.",
      tr: "Kentsel değişim öngörülerinin tanılama öncelikli değerlendirmesi: PR-AUC, MAE, Moran's I ve kalibrasyon, yeniden üretilebilir haritalarla birlikte raporlanır."
    },
    link: "https://github.com/mustafaras/regime_conditioned_urban_morphology",
    linkLabel: { en: "Explore the lab", tr: "Laboratuvarı keşfet" }
  }
];
