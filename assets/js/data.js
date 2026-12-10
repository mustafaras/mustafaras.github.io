/* ==========================================================================
   Single source of truth for site content.
   Edit this file to update every page — nothing else needs to change.
   ========================================================================== */

window.SITE = {
  name: "Mustafa Raşit Şahin",
  short: "Mustafa Raşit",
  handle: "mustafaras",
  location: "Ankara, Türkiye",
  email: "mustafarasit@gmail.com",
  academicEmail: "rsahin@metu.edu.tr",
  orcid: "0009-0001-4809-3950",
  links: {
    github: "https://github.com/mustafaras",
    linkedin: "https://www.linkedin.com/in/mustafarasit/",
    orcid: "https://orcid.org/0009-0001-4809-3950"
  },
  roles: [
    "Urban morphology",
    "Spatial complexity",
    "Agentic AI",
    "Scientific visualisation"
  ],
  keywords: [
    "sub-fractal scaling",
    "urban morphology",
    "space syntax",
    "statistical mechanics",
    "dual-phase modelling",
    "adaptive capacity",
    "RAG",
    "agentic AI"
  ]
};

window.PROJECTS = [
  {
    id: "regime-conditioned-urban-morphology",
    title: "Regime-Conditioned Urban Morphology Lab",
    category: "Urban AI",
    lang: "HTML",
    year: "2026",
    blurb:
      "An interactive research interface for mask-aware urban change forecasting, pairing manuscript artefacts with diagnostics such as PR-AUC, MAE, Moran's I and calibration.",
    detail:
      "The lab exists so a forecast can be audited rather than admired. Every map is shown next to the numbers that qualify it — precision-recall, error surfaces, spatial autocorrelation and calibration curves — and each figure is regenerated from the same pipeline that produced the manuscript.",
    tags: ["Urban change", "Forecasting", "Diagnostics", "Research UI"],
    repo: "https://github.com/mustafaras/regime_conditioned_urban_morphology",
    demo: "https://mustafaras.github.io/regime_conditioned_urban_morphology/",
    featured: true,
    accent: "violet"
  },
  {
    id: "urban-growth-forecasting",
    title: "Urban Growth Forecasting",
    category: "Urban AI",
    lang: "Python",
    year: "2026",
    blurb:
      "A scientific platform for mask-aware reaction–diffusion urban growth that unifies simulation, calibration, validation and uncertainty quantification in one interface.",
    detail:
      "Reaction–diffusion dynamics are fitted to observed land-use transitions, then propagated forward under explicit constraints. Calibration, validation and uncertainty quantification share one workspace, so the gap between a model and its claim stays visible.",
    tags: ["Reaction–diffusion", "Calibration", "Uncertainty", "Visual analytics"],
    repo: "https://github.com/mustafaras/urban_growth_forcasting",
    demo: "https://mustafaras.github.io/urban_growth_forcasting/",
    featured: true,
    accent: "ember"
  },
  {
    id: "belief-emergence",
    title: "Belief Emergence",
    category: "Research",
    lang: "TypeScript",
    year: "2026",
    blurb:
      "A fully reproducible study: data ingestion and harmonisation, panel construction, analysis, derived metrics, figures and the LaTeX manuscript sources.",
    detail:
      "The repository is the paper. Ingestion, harmonisation, panel construction, metric derivation, figures and the LaTeX sources live together, so a reader can rerun the argument instead of trusting its conclusion.",
    tags: ["Reproducibility", "Panel data", "LaTeX", "Vite"],
    repo: "https://github.com/mustafaras/belief_emergence",
    demo: "https://mustafaras.github.io/belief_emergence/",
    featured: true,
    accent: "cyan"
  },
  {
    id: "synapse-ide",
    title: "Synapse IDE",
    category: "Agentic",
    lang: "TypeScript",
    year: "2025",
    blurb:
      "A browser-based IDE on React and Monaco with a streaming assistant across OpenAI, Anthropic, Gemini and local Ollama, plus a safe apply-plan edit pipeline.",
    detail:
      "Models propose; the runtime disposes. Edits arrive as explicit plans that are validated and applied step by step, and every tool call is traced — which is what makes a multi-model assistant usable on real code.",
    tags: ["Monaco", "Streaming LLM", "Apply-plan", "Tracing"],
    repo: "https://github.com/mustafaras/Synapse_IDE",
    demo: "",
    cite: "https://doi.org/10.5281/zenodo.17164863",
    featured: true,
    accent: "violet"
  },
  {
    id: "horizon-quantum-gravity-atlas",
    title: "Horizon — Quantum Gravity Atlas",
    category: "Scientific Viz",
    lang: "JavaScript",
    year: "2026",
    blurb:
      "An interactive atlas of quantum gravity with WebGL black-hole thermodynamics, QFT scattering, spacetime curvature, holography and experimental constraints.",
    detail:
      "Black-hole thermodynamics, scattering amplitudes, curvature and holographic bounds, rendered as instruments rather than illustrations: drag a parameter and watch the constraint surface respond.",
    tags: ["WebGL", "Shaders", "Physics", "Data viz"],
    repo: "https://github.com/mustafaras/horizon-quantum-gravity-atlas",
    demo: "https://mustafaras.github.io/horizon-quantum-gravity-atlas/",
    featured: true,
    accent: "cyan"
  },
  {
    id: "moodforge",
    title: "MoodForge Advanced",
    category: "Health AI",
    lang: "Python",
    year: "2025",
    blurb:
      "A multimodal simulation engine for digital psychiatry: synthetic patients, daily psychological profiles, and evaluation through NLP, emotion and psychometrics.",
    detail:
      "Synthetic cohorts are generated day by day, then judged by the same instruments a clinician would use — language, affect and psychometric scores — so a simulation can fail honestly.",
    tags: ["Synthetic patients", "Multimodal", "Psychometrics", "Simulation"],
    repo: "https://github.com/mustafaras/moodforge_advanced_psychiatry_psychology",
    demo: "",
    cite: "https://doi.org/10.5281/zenodo.17164900",
    featured: true,
    accent: "ember"
  },
  {
    id: "periodic-intelligence-lab",
    title: "Periodic Intelligence Lab",
    category: "Scientific Viz",
    lang: "JavaScript",
    year: "2026",
    blurb:
      "An interactive atlas of matter with 3D atoms, orbital clouds, periodic trends, spectra, compounds and cosmic origin.",
    detail:
      "Each element is a small instrument: orbital geometry, trends across groups, spectra and nucleosynthesis origin, all in one navigable 3D scene.",
    tags: ["3D", "Chemistry", "Interactive"],
    repo: "https://github.com/mustafaras/periodic-intelligence-lab",
    demo: "https://mustafaras.github.io/periodic-intelligence-lab/"
  },
  {
    id: "cytoatlas-pro-3d",
    title: "CytoAtlas Pro 3D",
    category: "Scientific Viz",
    lang: "JavaScript",
    year: "2026",
    blurb: "GPU-accelerated interactive cell biology that runs entirely in the browser.",
    detail:
      "Organelles, membranes and transport machinery rendered on the GPU with no server round trip — the whole atlas ships as static files.",
    tags: ["GPU", "Cell biology", "WebGL"],
    repo: "https://github.com/mustafaras/cytoatlas-pro-3d",
    demo: "https://mustafaras.github.io/cytoatlas-pro-3d/"
  },
  {
    id: "solar",
    title: "Solar — 3D Observatory",
    category: "Scientific Viz",
    lang: "JavaScript",
    year: "2025",
    blurb: "A static 3D WebGL observatory of the solar system.",
    detail:
      "A single static page that orbits, tilts and scales the solar system, built to test how far WebGL can go without a build step.",
    tags: ["WebGL", "Astronomy", "Static site"],
    repo: "https://github.com/mustafaras/solar",
    demo: "https://mustafaras.github.io/solar/"
  },
  {
    id: "synapse-ide-psychiatry",
    title: "Synapse IDE — Psychiatry",
    category: "Health AI",
    lang: "TypeScript",
    year: "2025",
    blurb:
      "A programmable digital psychiatry workbench for modelling, simulation and analysis of clinical scenarios.",
    detail:
      "Clinical scenarios become executable notebooks: define a patient model, run it, and inspect the psychometric output alongside the code that produced it.",
    tags: ["Workbench", "Modelling", "Simulation"],
    repo: "https://github.com/mustafaras/Synapse_IDE_PSYCHIATRY",
    demo: "",
    cite: "https://doi.org/10.5281/zenodo.17929634"
  },
  {
    id: "flux2-studio",
    title: "FLUX.2 Architectural & Urban Studio",
    category: "Urban AI",
    lang: "Python",
    year: "2026",
    blurb:
      "A Streamlit environment for architectural and urban design generation with FLUX.2.",
    detail:
      "Prompt scaffolds, control images and evaluation presets for architectural massing studies — generative design treated as a design instrument, not a slot machine.",
    tags: ["Generative design", "Streamlit", "Diffusion"],
    repo: "https://github.com/mustafaras/flux2_architectural_urban_studio",
    demo: "",
    cite: "https://doi.org/10.5281/zenodo.22109212"
  },
  {
    id: "echoforge",
    title: "EchoForge Whisper",
    category: "Tooling",
    lang: "Python",
    year: "2025",
    blurb:
      "A multilingual audio transcription platform on Whisper with YouTube ingestion, GPT-4 analysis and an over-engineered-for-fun UI.",
    detail:
      "Whisper transcription, YouTube ingestion and LLM analysis behind a deliberately excessive interface — a testbed for long-audio pipelines.",
    tags: ["Whisper", "Transcription", "Multilingual"],
    repo: "https://github.com/mustafaras/echoforge_whisper",
    demo: "",
    cite: "https://doi.org/10.5281/zenodo.17164879"
  },
  {
    id: "medigenius",
    title: "MediGenius AI",
    category: "Health AI",
    lang: "Python",
    year: "2025",
    blurb:
      "A medical AI platform with retrieval-augmented generation over 125K+ sources and multi-model support for clinical decision support.",
    detail:
      "Retrieval over a large clinical corpus with model-agnostic orchestration, built around the idea that a clinical answer must show its sources.",
    tags: ["RAG", "Clinical support", "Multi-model"],
    repo: "https://github.com/mustafaras/MEDIGENIUSAI",
    demo: "",
    cite: "https://doi.org/10.5281/zenodo.17164802"
  },
  {
    id: "neuro-clarity",
    title: "Neuro-Clarity",
    category: "Health AI",
    lang: "Python",
    year: "2025",
    blurb:
      "An AI dashboard for psychiatry that analyses mood, voice, text, video and health data with psychometric tests and patient reports.",
    detail:
      "Multimodal signals — mood, voice, text, video, wearable data — reconciled into one longitudinal view with validated psychometric instruments.",
    tags: ["Dashboard", "Mood tracking", "Multimodal"],
    repo: "https://github.com/mustafaras/Neuro-Clarity_Psychiatric_Psychologic_moodtracking",
    demo: "",
    cite: "https://doi.org/10.5281/zenodo.17164815"
  },
  {
    id: "aura",
    title: "AURA — Local Voice Agent",
    category: "Agentic",
    lang: "Swift",
    year: "2026",
    blurb:
      "A privacy-first local voice and computer-use agent for macOS, with a premium interaction pack.",
    detail:
      "Speech, screen understanding and tool use all run on-device; nothing leaves the machine. The interaction pack is where latency and turn-taking get tuned.",
    tags: ["Voice", "Computer use", "On-device", "macOS"],
    repo: "https://github.com/mustafaras/AURA-Local-Voice-Agent-Premium-Pack",
    demo: ""
  },
  {
    id: "bilim-kutuphanesi",
    title: "Bilim Kütüphanesi",
    category: "Tooling",
    lang: "Python",
    year: "2025",
    blurb:
      "A multilingual book selection and Nobel archive catalogue, with personal documents kept on Google Drive.",
    detail:
      "A catalogue that treats a reading list as a research dataset: multilingual metadata, Nobel archive cross-references and a browsable interface.",
    tags: ["Catalogue", "Archive", "Multilingual"],
    repo: "https://github.com/mustafaras/bilim-kutuphanesi",
    demo: "https://mustafaras.github.io/bilim-kutuphanesi/"
  }
];

window.PUBLICATIONS = [
  {
    year: "2026",
    title:
      "İzmir'in Erken Cumhuriyet Dönemi Planlama Deneyimi (1923–1965): Aru Planı Üzerinden Yol Ağı Morfolojisi ve Fraktal Analiz",
    venue: "Zenodo · conference paper",
    type: "Paper",
    doi: "https://doi.org/10.5281/zenodo.22109212"
  },
  {
    year: "2026",
    title:
      "Urban complexity: Izmir's adaptive capacity through sub-fractal difference analysis",
    venue: "Environment and Planning B: Urban Analytics and City Science",
    type: "Journal",
    doi: "https://doi.org/10.1177/23998083251379282"
  },
  {
    year: "2026",
    title: "From Awareness to Engagement: Shifting Perceptions of AI Among Planning Students",
    venue: "Manuscript · in review",
    type: "Paper"
  },
  {
    year: "2025",
    title:
      "Assessing Urban Morphological Complexity Through Fractal Geometry: Evidence From Turkish Cities",
    venue: "Architecture — IAU Journal",
    type: "Journal",
    doi: "https://doi.org/10.17932/IAU.ARCH.2015.017/arch_v011i2005"
  },
  {
    year: "2025",
    title:
      "How Can Urban Planners in Türkiye Foster Stronger Connections with the Agricultural/Food Sector While Transitioning from Closed Plans to Open Plans?",
    venue: "Journal of Planning (Planlama)",
    type: "Journal",
    doi: "https://doi.org/10.14744/planlama.2024.52386"
  },
  {
    year: "2025",
    title:
      "Advanced Quantification of Urban Complexity and Adaptive Capacity: Sub-Fractal Analysis and Spatial Statistics in Izmir",
    venue: "AESOP 2025 · Istanbul",
    type: "Talk"
  },
  {
    year: "2025",
    title:
      "Exploring Regionalization and Centralization in Izmir: A Dual-Phase Analysis of Urban Morphology Using Sub-Fractal and Space Syntax Methods",
    venue: "AESOP 2025 · Istanbul",
    type: "Poster"
  },
  {
    year: "2024",
    title:
      "Dijitalleşen Araçlarda Kentsel Karmaşıklığın Ölçülmesi ve Alt-Fraktal Analizlerin Mekansal İstatistiği",
    venue: "47th World Town Planning Day Colloquium",
    type: "Talk"
  },
  {
    year: "2024",
    title: "Transition from Traditional Urban Models to Complex System Models",
    venue: "Journal of Planning (Planlama)",
    type: "Journal",
    doi: "https://doi.org/10.14744/planlama.2024.38243"
  },
  {
    year: "2023",
    title: 'Conceptualizations of Urban, Rural and Region in "Urban Age"',
    venue: "Architectural Sciences · book chapter",
    type: "Chapter"
  },
  {
    year: "2023",
    title:
      "İzmir Bölgesinin Merkezileşme Eğilimlerinin Alt-fraktal Analiz Yöntemiyle İrdelenmesi",
    venue: "23rd National Regional Science and Planning Congress",
    type: "Paper"
  }
];

window.TOOLBOX = [
  {
    label: "Modelling",
    items: [
      "Fractal & sub-fractal analysis",
      "Spatial statistics",
      "Hotspot & cluster analysis",
      "Statistical mechanics",
      "Regression & GLM",
      "Monte Carlo",
      "Agent-based simulation"
    ]
  },
  {
    label: "Code & data",
    items: [
      "Python",
      "TypeScript",
      "JavaScript",
      "PyTorch",
      "Pandas · NumPy",
      "PostgreSQL · SQLite",
      "FastAPI"
    ]
  },
  {
    label: "AI systems",
    items: [
      "LLM integration",
      "Retrieval-augmented generation",
      "Multi-model orchestration",
      "Multimodal pipelines",
      "Whisper transcription",
      "Evaluation & benchmarking"
    ]
  },
  {
    label: "Space & design",
    items: [
      "GIS · QGIS",
      "Urban design & planning",
      "Map & dashboard design",
      "3D modelling",
      "CGI & visualisation"
    ]
  },
  {
    label: "Platforms",
    items: ["React · Next.js", "Node.js · Vite", "Streamlit", "Docker", "GitHub Actions", "Linux"]
  },
  {
    label: "Scholarship",
    items: [
      "Academic writing",
      "Peer review — Heliyon, Land Use Policy",
      "Conference presentations",
      "Studio & course instruction"
    ]
  }
];

window.FOCUS = [
  {
    icon: "city",
    title: "Urban complexity",
    body:
      "Sub-fractal and dual-phase analyses of urban form — measuring how cities scale, adapt and transition between morphological regimes."
  },
  {
    icon: "grid",
    title: "Spatial intelligence",
    body:
      "GIS-native analytics and regime-conditioned models that turn spatial data into audit-ready evidence for planning decisions."
  },
  {
    icon: "agent",
    title: "Agentic systems",
    body:
      "Multi-model AI workbenches — IDEs, retrieval platforms and simulation engines — that operationalise research as usable software."
  },
  {
    icon: "heart",
    title: "Health & care",
    body:
      "Digital-psychiatry simulation, multimodal mood modelling and clinical decision support, each with an explicit evaluation loop."
  }
];

window.RESEARCH = [
  {
    title: "Landscape and Urban Planning — manuscript",
    meta: "Manuscript · LUP-D-26-02193",
    blurb:
      "Mask-aware urban growth modelling with reaction–diffusion dynamics, calibration and uncertainty quantification for planning practice.",
    link: "https://github.com/mustafaras/LUP-D-26-02193",
    linkLabel: "Manuscript sources"
  },
  {
    title: "Belief Emergence",
    meta: "Reproducible study · 2026",
    blurb:
      "How beliefs aggregate across panel populations: harmonised data, derived metrics and a fully scripted analysis pipeline.",
    link: "https://github.com/mustafaras/belief_emergence",
    linkLabel: "Open the study"
  },
  {
    title: "Regime-Conditioned Urban Morphology",
    meta: "Research UI · 2026",
    blurb:
      "Diagnostics-first evaluation of urban change forecasts: PR-AUC, MAE, Moran's I and calibration reported alongside reproducible maps.",
    link: "https://github.com/mustafaras/regime_conditioned_urban_morphology",
    linkLabel: "Explore the lab"
  }
];
