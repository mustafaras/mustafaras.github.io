"use strict";

/* Build-time data for the formula sheet. This module is read by
   tools/build_math.js and is never shipped to the browser.
   Every LaTeX string below is copied verbatim from the author's own
   manuscript or formula library; the `source` field names the file and the
   label so a reader can check it. Nothing here is written for the page. */

const LANGS = ["en", "tr", "de"];
const ORIGIN = "https://mustafaras.github.io";

const REPOS = {
  urban: {
    label: "LUP-D-26-02193",
    url: "https://github.com/mustafaras/LUP-D-26-02193",
    access: "private"
  },
  atlas: {
    label: "horizon-quantum-gravity-atlas",
    url: "https://github.com/mustafaras/horizon-quantum-gravity-atlas",
    access: "public"
  }
};

const TEX = {
  class: String.raw`c_i=\begin{cases}\text{decline} & x_i(t_1)-x_i(t_0)<-\delta,\\ \text{stable} & \lvert x_i(t_1)-x_i(t_0)\rvert\le\delta,\\ \text{growth} & x_i(t_1)-x_i(t_0)>\delta,\end{cases}\qquad \delta=0.1,\quad i\in\Omega_b^{\mathrm{land}}`,
  clip: String.raw`u_i(t)=\operatorname{clip}\!\left(\frac{x_i(t)}{x_{\mathrm{scale}}},\,0,\,1\right),\qquad \hat{x}_i(t)=x_{\mathrm{scale}}\,\operatorname{clip}\!\left(\hat{u}_i(t),\,0,\,1\right),\quad i\in\Omega_b^{\mathrm{land}}`,
  formBase: String.raw`\frac{\partial u}{\partial t} \;=\; D\,\nabla^{2} u \;+\; r\,u(1-u)`,
  formA: String.raw`\frac{\partial u}{\partial t} \;=\; D\,\nabla^{2} u \;+\; r\,u(1-u) \;+\; \kappa\,A(x,y)(1-u) \;-\; \lambda\,B(x,y)u`,
  formB: String.raw`\frac{\partial u}{\partial t} \;=\; D\,\nabla^{2} u \;+\; r\,u(1-u) \;-\; \beta\,\nabla\!\cdot\!\left(u\,\nabla A(x,y)\right) \;-\; \lambda\,B(x,y)u`,
  invResidual: String.raw`g_\tau=\frac{u_1-u_0}{n_\tau}-D\,\nabla^{2}u_0-r\,u_0(1-u_0),\qquad c_\tau=\kappa\,(1-u_0)`,
  invRaw: String.raw`A_{\mathrm{raw}}(i)=\min\!\Bigg(1,\ \max\!\Bigg(0,\ \frac{\sum_{\tau\in\mathcal{T}_i}c_\tau(i)\,g_\tau(i)}{\sum_{\tau\in\mathcal{T}_i}c_\tau(i)^{2}+\varepsilon}\Bigg)\Bigg)`,
  tikhonov: String.raw`\min_{A}\ \|A-A_{\mathrm{raw}}\|_2^2+\alpha\,\|\nabla A\|_2^2`,
  jacobi: String.raw`A^{(m+1)}(i)=\min\!\Bigg(1,\ \max\!\Bigg(0,\ \frac{A_{\mathrm{raw}}(i)+\alpha\sum_{j\sim i}\tilde{A}^{(m)}(j)}{1+4\alpha}\Bigg)\Bigg)`,
  forward: String.raw`\hat{u}_1=\mathrm{clip}\big(u_0+n_\tau[D\nabla^{2}u_0+r u_0(1-u_0)+\kappa A(1-u_0)],0,1\big)`,
  balAcc: String.raw`\mathrm{BA}=\frac{1}{\lvert\mathcal{C}\rvert}\sum_{c\in\mathcal{C}}\frac{\mathrm{TP}_c}{\mathrm{TP}_c+\mathrm{FN}_c}`,
  moran: String.raw`I=\frac{n}{S_0}\frac{\sum_i\sum_j w_{ij}\,(x_i-\bar{x})(x_j-\bar{x})}{\sum_i (x_i-\bar{x})^{2}}`,
  einstein: String.raw`G_{\mu\nu} + \Lambda g_{\mu\nu} = \frac{8\pi G}{c^4}T_{\mu\nu}, \qquad G_{\mu\nu} = R_{\mu\nu} - \tfrac{1}{2}R g_{\mu\nu}`,
  geodesic: String.raw`\frac{d^2x^\mu}{d\tau^2} + \Gamma^\mu_{\alpha\beta}\frac{dx^\alpha}{d\tau}\frac{dx^\beta}{d\tau} = 0`,
  ehAction: String.raw`S_{EH} = \frac{c^4}{16\pi G} \int R\, \sqrt{-g}\; d^4x`,
  schwarzschild: String.raw`r_s = \frac{2GM}{c^2}`,
  hawking: String.raw`T_H = \frac{\hbar c^3}{8\pi G M k_B}`,
  bhEntropy: String.raw`S_{BH} = \frac{k_B c^3 A}{4G\hbar} = k_B\frac{A}{4\ell_P^2}`,
  planckLength: String.raw`\ell_P = \sqrt{\frac{\hbar G}{c^{3}}}`,
  ryuTakayanagi: String.raw`S(A) = \frac{\mathrm{Area}(\gamma_A)}{4G_N\hbar}`
};

/* The three governing forms are expanded from macros.tex (\pdt, \lap, \grad,
   \divg) exactly as the manuscript macro bodies define them. */

const EQUATIONS = [
  {
    id: "eq-class",
    group: "urban",
    tex: TEX.class,
    source: { repo: "urban", path: "manuscript/latex/sections/03_problem.tex", label: "eq:class" },
    chip: { en: "classification", tr: "sınıflandırma", de: "Klassifikation" },
    title: {
      en: "Three-class target (δ = 0.1)",
      tr: "Üç sınıflı hedef (δ = 0.1)",
      de: "Dreiklassen-Ziel (δ = 0.1)"
    },
    note: {
      en: "Each land cell is labelled from its own change between the first and last year of a transition: below −δ decline, within ±δ stable, above δ growth.",
      tr: "Her arazi hücresi, bir geçişin ilk ve son yılı arasındaki kendi değişiminden etiketlenir: −δ altında azalma, ±δ içinde durağan, δ üstünde büyüme.",
      de: "Jede Landzelle wird aus ihrer eigenen Änderung zwischen erstem und letztem Jahr eines Übergangs etikettiert: unter −δ Rückgang, innerhalb ±δ stabil, über δ Wachstum."
    }
  },
  {
    id: "eq-clip",
    group: "urban",
    tex: TEX.clip,
    source: { repo: "urban", path: "manuscript/latex/sections/03_problem.tex", label: "eq:xu" },
    chip: { en: "normalisation", tr: "normalizasyon", de: "Normierung" },
    title: {
      en: "Normalisation to the unit interval",
      tr: "Birim aralığa normalizasyon",
      de: "Normierung auf das Einheitsintervall"
    },
    note: {
      en: "The fractal metric x is scaled by x_scale and clipped to [0, 1] before the operator runs; the prediction is mapped back with the same scale.",
      tr: "Fraktal ölçüt x, operatör çalışmadan önce x_scale ile ölçeklenip [0, 1] aralığına kırpılır; kestirim aynı ölçekle geri taşınır.",
      de: "Die fraktale Kennzahl x wird vor dem Lauf durch x_scale skaliert und auf [0, 1] beschnitten; die Vorhersage wird mit demselben Faktor zurückgeführt."
    }
  },
  {
    id: "eq-form-base",
    group: "urban",
    tex: TEX.formBase,
    source: { repo: "urban", path: "manuscript/latex/macros.tex", label: "\\eqFormBase" },
    chip: { en: "reaction–diffusion", tr: "reaksiyon–difüzyon", de: "Reaktion–Diffusion" },
    title: {
      en: "Governing form — no potential fields",
      tr: "Ana form — potansiyel alan yok",
      de: "Grundform — ohne Potenzialfelder"
    },
    note: {
      en: "The plain reaction–diffusion operator: diffusion spreads the intensity while logistic growth pulls it towards full occupancy.",
      tr: "Yalın reaksiyon–difüzyon operatörü: difüzyon yoğunluğu yayarken lojistik büyüme onu tam doluluğa doğru çeker.",
      de: "Der schlichte Reaktion–Diffusions-Operator: Diffusion verteilt die Intensität, logistisches Wachstum zieht sie zur vollen Belegung."
    }
  },
  {
    id: "eq-form-a",
    group: "urban",
    tex: TEX.formA,
    source: { repo: "urban", path: "manuscript/latex/macros.tex", label: "\\eqFormA" },
    chip: { en: "Form A", tr: "Form A", de: "Form A" },
    title: {
      en: "Governing form A — source and saturation",
      tr: "Ana form A — kaynak ve doygunlaşma",
      de: "Grundform A — Quelle und Sättigung"
    },
    note: {
      en: "Form A keeps that core and adds a source term driven by the development-potential field A, plus a decay term driven by B.",
      tr: "Form A bu çekirdeği korur; gelişim potansiyeli alanı A ile sürülen bir kaynak terimi ve B ile sürülen bir sönüm terimi ekler.",
      de: "Form A behält diesen Kern und ergänzt einen Quellterm, getrieben vom Entwicklungspotenzialfeld A, sowie einen Abklingterm, getrieben von B."
    }
  },
  {
    id: "eq-form-b",
    group: "urban",
    tex: TEX.formB,
    source: { repo: "urban", path: "manuscript/latex/macros.tex", label: "\\eqFormB" },
    chip: { en: "Form B", tr: "Form B", de: "Form B" },
    title: {
      en: "Governing form B — drift and advection",
      tr: "Ana form B — sürüklenme ve taşınım",
      de: "Grundform B — Drift und Advektion"
    },
    note: {
      en: "Form B replaces the source term with a drift term — the intensity is advected down the gradient of A — and keeps the same decay term.",
      tr: "Form B kaynak teriminin yerine bir sürüklenme terimi koyar — yoğunluk A'nın gradyanı boyunca taşınır — ve aynı sönüm terimini korur.",
      de: "Form B ersetzt den Quellterm durch einen Driftterm — die Intensität wird entlang des Gradienten von A transportiert — und behält den Abklingterm."
    }
  },
  {
    id: "eq-inv-residual",
    group: "urban",
    tex: TEX.invResidual,
    source: { repo: "urban", path: "manuscript/latex/sections/04_methods.tex", label: "eq:inverse-residual" },
    chip: { en: "inverse step", tr: "ters adım", de: "inverser Schritt" },
    title: {
      en: "Inverse step — residual and regressor",
      tr: "Ters adım — artık ve regresör",
      de: "Inverser Schritt — Residuum und Regressor"
    },
    note: {
      en: "One transition yields one residual g and one regressor c: what the forward operator does not explain, and the coefficient that multiplies the unknown field.",
      tr: "Bir geçiş bir artık g ve bir regresör c verir: ileri operatörün açıklamadığı kısım ve bilinmeyen alanın katsayısı.",
      de: "Ein Übergang liefert ein Residuum g und einen Regressor c: was der Vorwärtsoperator nicht erklärt, und den Koeffizienten des unbekannten Feldes."
    }
  },
  {
    id: "eq-inv-raw",
    group: "urban",
    tex: TEX.invRaw,
    source: { repo: "urban", path: "manuscript/latex/sections/04_methods.tex", label: "eq:inverse-raw" },
    chip: { en: "inverse step", tr: "ters adım", de: "inverser Schritt" },
    title: {
      en: "Raw potential field",
      tr: "Ham potansiyel alanı",
      de: "Rohes Potenzialfeld"
    },
    note: {
      en: "A_raw is the per-cell least-squares fit of the residual on the regressor, clipped to [0, 1], with ε guarding a vanishing denominator.",
      tr: "A_raw, artığın regresör üzerindeki hücre bazlı en küçük kareler çözümüdür; [0, 1] aralığına kırpılır ve ε sıfıra giden paydayı korur.",
      de: "A_raw ist die zellweise Kleinste-Quadrate-Lösung des Residuums auf dem Regressor, auf [0, 1] beschnitten; ε sichert einen verschwindenden Nenner."
    }
  },
  {
    id: "eq-tikhonov",
    group: "urban",
    tex: TEX.tikhonov,
    source: { repo: "urban", path: "manuscript/latex/sections/04_methods.tex", label: "eq:tikhonov" },
    chip: { en: "regularisation", tr: "düzenlileştirme", de: "Regularisierung" },
    title: {
      en: "Regularised objective",
      tr: "Düzenlileştirilmiş amaç işlevi",
      de: "Regularisiertes Zielfunktional"
    },
    note: {
      en: "The objective the field has to minimise: stay close to A_raw and prefer a spatially smooth A, with α setting the trade-off.",
      tr: "Alanın en küçültmesi gereken amaç: A_raw'a yakın kal, A'yı uzamsal olarak düzgün tut; dengeyi α kurar.",
      de: "Das Ziel, das das Feld minimieren muss: nahe an A_raw bleiben und ein räumlich glattes A bevorzugen; α setzt den Kompromiss."
    }
  },
  {
    id: "eq-jacobi",
    group: "urban",
    tex: TEX.jacobi,
    source: { repo: "urban", path: "manuscript/latex/sections/04_methods.tex", label: "eq:inverse-jacobi" },
    chip: { en: "solver", tr: "çözücü", de: "Löser" },
    title: {
      en: "Jacobi sweep",
      tr: "Jacobi taraması",
      de: "Jacobi-Sweep"
    },
    note: {
      en: "The Euler–Lagrange condition of that objective, iterated as a clipped Jacobi sweep over the four-neighbour stencil.",
      tr: "Bu amacın Euler–Lagrange koşulu; dört komşulu şablon üzerinde kırpılmış bir Jacobi taramasıyla yinelenir.",
      de: "Die Euler–Lagrange-Bedingung dieses Ziels, iteriert als beschnittener Jacobi-Sweep über die Vier-Nachbar-Schablone."
    }
  },
  {
    id: "eq-forward",
    group: "urban",
    tex: TEX.forward,
    source: { repo: "urban", path: "manuscript/latex/sections/04_methods.tex", label: "forward evaluation" },
    chip: { en: "forward step", tr: "ileri adım", de: "Vorwärtsschritt" },
    title: {
      en: "Linearised forward evaluation",
      tr: "Doğrusallaştırılmış ileri değerlendirme",
      de: "Linearisierte Vorwärtsauswertung"
    },
    note: {
      en: "The forward evaluation of a learned field, on the same linearisation as the inverse step, used when sweeping α.",
      tr: "Öğrenilmiş bir alanın, ters adımdaki doğrusallaştırmanın aynısıyla yapılan ileri değerlendirmesi; α taramasında kullanılır.",
      de: "Die Vorwärtsauswertung eines gelernten Feldes auf derselben Linearisierung wie der inverse Schritt, verwendet beim Durchlauf über α."
    }
  },
  {
    id: "eq-bal-acc",
    group: "urban",
    tex: TEX.balAcc,
    source: { repo: "urban", path: "manuscript/latex/sections/04_methods.tex", label: "balanced accuracy, §scoring" },
    chip: { en: "scoring", tr: "ölçüt", de: "Bewertung" },
    title: {
      en: "Balanced accuracy",
      tr: "Dengeli doğruluk",
      de: "Balancierte Genauigkeit"
    },
    note: {
      en: "The methods define balanced accuracy as the mean recall over the classes present in a transition; the display is the standard spelling of that sentence.",
      tr: "Yöntemler dengeli doğruluğu bir geçişte bulunan sınıflar üzerinden ortalama duyarlılık olarak tanımlar; buradaki gösterim o cümlenin standart yazımıdır.",
      de: "Die Methoden definieren balancierte Genauigkeit als mittleren Recall über die in einem Übergang vorhandenen Klassen; die Anzeige ist die Standardnotation jenes Satzes."
    }
  },
  {
    id: "eq-moran",
    group: "urban",
    tex: TEX.moran,
    source: { repo: "urban", path: "manuscript/latex/sections/04_methods.tex", label: "residual Moran's I, §evaluation" },
    chip: { en: "diagnostic", tr: "tanı", de: "Diagnose" },
    title: {
      en: "Moran's I",
      tr: "Moran I",
      de: "Morans I"
    },
    note: {
      en: "Moran's I of the residual field x̂ − x: the spatial autocorrelation the fitted operator leaves behind, reported as a diagnostic rather than a fit target.",
      tr: "Artık alanın x̂ − x Moran I değeri: uydurulan operatörün geride bıraktığı uzamsal otokorelasyon; uyum hedefi değil, tanı olarak raporlanır.",
      de: "Morans I des Residuumsfeldes x̂ − x: die räumliche Autokorrelation, die der angepasste Operator hinterlässt – als Diagnose berichtet, nicht als Anpassungsziel."
    }
  },
  {
    id: "eq-einstein",
    group: "atlas",
    tex: TEX.einstein,
    source: { repo: "atlas", path: "js/formula/library/equations-gr.mjs", label: "einsteinFieldEquations" },
    chip: { en: "field equations", tr: "alan denklemleri", de: "Feldgleichungen" },
    title: {
      en: "Einstein field equations",
      tr: "Einstein alan denklemleri",
      de: "Einstein-Feldgleichungen"
    },
    note: {
      en: "The field equations with the Einstein tensor written out from the Ricci tensor and scalar; Λ is carried on the left-hand side.",
      tr: "Alan denklemleri; Einstein tensörü Ricci tensörü ve skalerinden açıkça yazılmış, Λ sol tarafta taşınır.",
      de: "Die Feldgleichungen mit dem aus Ricci-Tensor und -Skalar ausgeschriebenen Einstein-Tensor; Λ steht auf der linken Seite."
    }
  },
  {
    id: "eq-geodesic",
    group: "atlas",
    tex: TEX.geodesic,
    source: { repo: "atlas", path: "js/formula/library/equations-gr.mjs", label: "geodesicEquation" },
    chip: { en: "geodesic", tr: "jeodezik", de: "Geodäte" },
    title: {
      en: "Geodesic equation",
      tr: "Jeodezik denklemi",
      de: "Geodätengleichung"
    },
    note: {
      en: "Free fall: the four-acceleration of a worldline is the connection contracted twice with the four-velocity.",
      tr: "Serbest düşme: bir dünya çizgisinin dört-ivmesi, bağlantının dört-hız ile iki kez daraltılmasıdır.",
      de: "Freier Fall: Die Viererbeschleunigung einer Weltlinie ist der zweifach mit der Vierergeschwindigkeit kontrahierte Zusammenhang."
    }
  },
  {
    id: "eq-eh-action",
    group: "atlas",
    tex: TEX.ehAction,
    source: { repo: "atlas", path: "js/formula/library/equations-gr.mjs", label: "einsteinHilbertAction" },
    chip: { en: "action", tr: "etki", de: "Wirkung" },
    title: {
      en: "Einstein–Hilbert action",
      tr: "Einstein–Hilbert etkisi",
      de: "Einstein–Hilbert-Wirkung"
    },
    note: {
      en: "The action whose variation with respect to the metric yields the field equations.",
      tr: "Metriğe göre varyasyonu alan denklemlerini veren etki.",
      de: "Die Wirkung, deren Variation nach der Metrik die Feldgleichungen ergibt."
    }
  },
  {
    id: "eq-schwarzschild",
    group: "atlas",
    tex: TEX.schwarzschild,
    source: { repo: "atlas", path: "js/formula/library/black-holes.mjs", label: "schwarzschildRadius" },
    chip: { en: "horizon", tr: "ufuk", de: "Horizont" },
    title: {
      en: "Schwarzschild radius",
      tr: "Schwarzschild yarıçapı",
      de: "Schwarzschild-Radius"
    },
    note: {
      en: "In the source library this is an expression tree — div(mul(2,G,M),pow(c,2)) — and the display is its faithful rendering.",
      tr: "Kaynak kütüphanede bu bir ifade ağacıdır — div(mul(2,G,M),pow(c,2)) — ve buradaki gösterim onun aslına uygun çizimidir.",
      de: "In der Quellbibliothek ist dies ein Ausdrucksbaum — div(mul(2,G,M),pow(c,2)) — und die Anzeige ist seine originalgetreue Wiedergabe."
    }
  },
  {
    id: "eq-hawking",
    group: "atlas",
    tex: TEX.hawking,
    source: { repo: "atlas", path: "js/formula/library/equations-gr.mjs", label: "bh-hawking-temperature" },
    chip: { en: "thermodynamics", tr: "termodinamik", de: "Thermodynamik" },
    title: {
      en: "Hawking temperature",
      tr: "Hawking sıcaklığı",
      de: "Hawking-Temperatur"
    },
    note: {
      en: "The temperature of the radiation a black hole of mass M emits.",
      tr: "M kütleli bir kara deliğin yaydığı ışımanın sıcaklığı.",
      de: "Die Temperatur der Strahlung, die ein Schwarzes Loch der Masse M aussendet."
    }
  },
  {
    id: "eq-bh-entropy",
    group: "atlas",
    tex: TEX.bhEntropy,
    source: { repo: "atlas", path: "js/formula/library/equations-gr.mjs", label: "bh-entropy-area-law" },
    chip: { en: "entropy", tr: "entropi", de: "Entropie" },
    title: {
      en: "Bekenstein–Hawking entropy",
      tr: "Bekenstein–Hawking entropisi",
      de: "Bekenstein–Hawking-Entropie"
    },
    note: {
      en: "Entropy proportional to horizon area, written once with G and ħ and once in Planck units.",
      tr: "Ufuk alanıyla orantılı entropi; bir kez G ve ħ ile, bir kez Planck birimlerinde yazılmış.",
      de: "Entropie proportional zur Horizontfläche, einmal mit G und ħ, einmal in Planck-Einheiten geschrieben."
    }
  },
  {
    id: "eq-planck-length",
    group: "atlas",
    tex: TEX.planckLength,
    source: { repo: "atlas", path: "js/formula/library/planck-casimir.mjs", label: "planckLength" },
    chip: { en: "scale", tr: "ölçek", de: "Skala" },
    title: {
      en: "Planck length",
      tr: "Planck uzunluğu",
      de: "Planck-Länge"
    },
    note: {
      en: "Also an expression tree in the source — sqrt(div(mul(hbar,G),pow(c,3))) — rendered here in its display form.",
      tr: "Kaynakta bu da bir ifade ağacıdır — sqrt(div(mul(hbar,G),pow(c,3))) — burada gösterim biçimiyle verilmiştir.",
      de: "Auch dies ein Ausdrucksbaum in der Quelle — sqrt(div(mul(hbar,G),pow(c,3))) — hier in Anzeigeform wiedergegeben."
    }
  },
  {
    id: "eq-ryu-takayanagi",
    group: "atlas",
    tex: TEX.ryuTakayanagi,
    source: { repo: "atlas", path: "js/formula/library/equations-gr.mjs", label: "bh-ryu-takayanagi" },
    chip: { en: "holography", tr: "holografi", de: "Holografie" },
    title: {
      en: "Ryu–Takayanagi formula",
      tr: "Ryu–Takayanagi formülü",
      de: "Ryu–Takayanagi-Formel"
    },
    note: {
      en: "Entanglement entropy of boundary region A as the area of its minimal bulk surface, in Planck units.",
      tr: "A sınır bölgesinin dolanıklık entropisi, Planck birimlerinde en küçük yığın yüzeyinin alanı olarak.",
      de: "Verschränkungsentropie des Randbereichs A als Fläche seiner minimalen Bulk-Fläche, in Planck-Einheiten."
    }
  }
];

const GROUPS = [
  {
    id: "group-urban",
    ordinal: "01",
    key: "urban",
    title: {
      en: "Urban growth forecasting",
      tr: "Kentsel büyüme öngörüsü",
      de: "Urbane Wachstumsprognose"
    },
    scope: {
      en: "Twelve forms from the manuscript: the class target, the normalisation, three governing operators, the inverse fit that recovers the potential fields, its solver, and two scores.",
      tr: "Makaleden on iki biçim: sınıf hedefi, normalizasyon, üç ana operatör, potansiyel alanları geri çıkaran ters uyum, çözücüsü ve iki ölçüt.",
      de: "Zwölf Formen aus dem Manuskript: das Klassenziel, die Normierung, drei Grundoperatoren, die inverse Anpassung, die die Potenzialfelder gewinnt, ihr Löser und zwei Bewertungsmaße."
    },
    repo: REPOS.urban,
    caveat: {
      head: {
        en: "What this model is not",
        tr: "Bu modelin olmadığı şey",
        de: "Was dieses Modell nicht ist"
      },
      body: {
        en: "The manuscript's own wording: the model is <em>a heuristic smoothing-and-growth operator and not an identified physical law</em>; the potential fields are <em>an inspectable latent or heuristic field, not a probability surface</em>; and the inverse diagnostics support <em>interpretability and stability only, not a causal field</em>.",
        tr: "Makalenin kendi ifadesiyle: model <em>buluşsal bir yumuşatma-ve-büyüme operatörüdür, tanımlanmış bir fiziksel yasa değildir</em>; potansiyel alanlar <em>incelenebilir bir örtük ya da buluşsal alandır, olasılık yüzeyi değildir</em>; ters tanılar <em>yalnızca yorumlanabilirliği ve kararlılığı destekler, nedensel bir alanı değil</em>."
        ,
        de: "In den Worten des Manuskripts: Das Modell ist <em>ein heuristischer Glättungs- und Wachstumsoperator und kein identifiziertes physikalisches Gesetz</em>; die Potenzialfelder sind <em>ein inspizierbares latentes oder heuristisches Feld, keine Wahrscheinlichkeitsfläche</em>; und die inversen Diagnosen stützen <em>nur Interpretierbarkeit und Stabilität, nicht ein kausales Feld</em>."
      },
      cite: "04_methods.tex",
      access: {
        en: "The manuscript repository is private. Those provenance links resolve for the author; the file paths and labels are given so the reference stays checkable.",
        tr: "Makale deposu özel. Bu kaynak bağlantıları yalnızca yazar için açılır; dosya yolları ve etiketler, başvurunun denetlenebilir kalması için verilmiştir.",
        de: "Das Manuskript-Repository ist privat. Die Herkunftslinks öffnen sich für den Autor; Dateipfade und Labels sind angegeben, damit die Referenz prüfbar bleibt."
      }
    },
    legend: [
      { tex: String.raw`x`, def: { en: "fractal metric value field (the target)", tr: "fraktal ölçüt değer alanı (hedef)", de: "fraktales Kennzahlenfeld (das Ziel)" } },
      { tex: String.raw`u`, def: { en: "normalised intensity, u ∈ [0, 1]", tr: "normalize edilmiş yoğunluk, u ∈ [0, 1]", de: "normierte Intensität, u ∈ [0, 1]" } },
      { tex: String.raw`D`, def: { en: "diffusion coefficient", tr: "difüzyon katsayısı", de: "Diffusionskoeffizient" } },
      { tex: String.raw`r`, def: { en: "normalised logistic growth rate", tr: "normalize lojistik büyüme hızı", de: "normierte logistische Wachstumsrate" } },
      { tex: String.raw`\kappa`, def: { en: "Form A source-potential strength", tr: "Form A kaynak-potansiyel gücü", de: "Form-A Quellpotenzialstärke" } },
      { tex: String.raw`\beta`, def: { en: "Form B drift strength", tr: "Form B sürüklenme gücü", de: "Form-B Driftstärke" } },
      { tex: String.raw`\lambda`, def: { en: "decay / inhibitory coupling", tr: "sönüm / ketleyici eşleşme", de: "Abkling- / Hemmkopplung" } },
      { tex: String.raw`A(x,y)`, def: { en: "development-potential field", tr: "gelişim potansiyeli alanı", de: "Entwicklungspotenzialfeld" } },
      { tex: String.raw`B(x,y)`, def: { en: "decay / inhibitory field", tr: "sönüm / ketleyici alan", de: "Abkling- / Hemmfeld" } },
      { tex: String.raw`\alpha`, def: { en: "inverse regularisation strength", tr: "ters düzenlileştirme gücü", de: "inverse Regularisierungsstärke" } },
      { tex: String.raw`\nabla^{2}`, def: { en: "mask-aware discrete Laplacian", tr: "maske duyarlı ayrık Laplasyen", de: "maskenbewusster diskreter Laplace-Operator" } },
      { tex: String.raw`\tau`, def: { en: "a transition, start → end year", tr: "bir geçiş, başlangıç → bitiş yılı", de: "ein Übergang, Start- → Endjahr" } },
      { tex: String.raw`n_\tau`, def: { en: "step count of the transition", tr: "geçişin adım sayısı", de: "Schrittzahl des Übergangs" } },
      { tex: String.raw`\varepsilon`, def: { en: "guard constant", tr: "koruma sabiti", de: "Schutzkonstante" } },
      { tex: String.raw`\delta=0.1`, def: { en: "class threshold", tr: "sınıf eşiği", de: "Klassenschwelle" } },
      { tex: String.raw`x_{\mathrm{scale}}`, def: { en: "normalisation scale", tr: "normalizasyon ölçeği", de: "Normierungsskala" } },
      { tex: String.raw`\Omega_b^{\mathrm{land}}`, def: { en: "the land-cell domain", tr: "arazi hücresi tanım kümesi", de: "die Landzellen-Domäne" } }
    ]
  },
  {
    id: "group-atlas",
    ordinal: "02",
    key: "atlas",
    title: {
      en: "Horizon quantum gravity atlas",
      tr: "Horizon kuantum kütleçekim atlası",
      de: "Horizon-Atlas der Quantengravitation"
    },
    scope: {
      en: "Eight forms from the atlas's formula library: the field equations, the geodesic, the action, and four black-hole and holographic quantities.",
      tr: "Atlasın formül kütüphanesinden sekiz biçim: alan denklemleri, jeodezik, etki ve dört kara delik ile holografi niceliği.",
      de: "Acht Formen aus der Formelbibliothek des Atlas: die Feldgleichungen, die Geodäte, die Wirkung und vier Größen zu Schwarzen Löchern und Holografie."
    },
    repo: REPOS.atlas,
    caveat: {
      head: {
        en: "What these equations are",
        tr: "Bu denklemler ne",
        de: "Was diese Gleichungen sind"
      },
      body: {
        en: "Standard statements of the theories the atlas documents, carrying the atlas's own status label — <code>established</code> — and each with its citation in the source repository. Nothing here is presented as a novel result of the author's.",
        tr: "Atlasın belgelediği kuramların standart ifadeleri; atlasın kendi durum etiketini — <code>established</code> — taşır ve her birinin kaynak deposunda bir atıfı vardır. Buradaki hiçbir şey yazarın yeni bir sonucu olarak sunulmamıştır.",
        de: "Standardaussagen der Theorien, die der Atlas dokumentiert, mit dem eigenen Statuslabel des Atlas — <code>established</code> — und jeweils mit einer Referenz im Quellrepository. Nichts hier wird als neues Ergebnis des Autors präsentiert."
      },
      cite: "js/formula/library",
      access: null
    },
    legend: [
      { tex: String.raw`G_{\mu\nu}`, def: { en: "Einstein tensor", tr: "Einstein tensörü", de: "Einstein-Tensor" } },
      { tex: String.raw`\Lambda`, def: { en: "cosmological constant", tr: "kozmoloji sabiti", de: "kosmologische Konstante" } },
      { tex: String.raw`g_{\mu\nu}`, def: { en: "metric", tr: "metrik", de: "Metrik" } },
      { tex: String.raw`T_{\mu\nu}`, def: { en: "energy–momentum", tr: "enerji–momentum", de: "Energie–Impuls" } },
      { tex: String.raw`\Gamma^\mu_{\alpha\beta}`, def: { en: "Christoffel symbols", tr: "Christoffel sembolleri", de: "Christoffel-Symbole" } },
      { tex: String.raw`S_{EH}`, def: { en: "Einstein–Hilbert action", tr: "Einstein–Hilbert etkisi", de: "Einstein–Hilbert-Wirkung" } },
      { tex: String.raw`r_s`, def: { en: "Schwarzschild radius", tr: "Schwarzschild yarıçapı", de: "Schwarzschild-Radius" } },
      { tex: String.raw`T_H`, def: { en: "Hawking temperature", tr: "Hawking sıcaklığı", de: "Hawking-Temperatur" } },
      { tex: String.raw`S_{BH}`, def: { en: "Bekenstein–Hawking entropy", tr: "Bekenstein–Hawking entropisi", de: "Bekenstein–Hawking-Entropie" } },
      { tex: String.raw`\ell_P`, def: { en: "Planck length", tr: "Planck uzunluğu", de: "Planck-Länge" } },
      { tex: String.raw`\gamma_A`, def: { en: "minimal / extremal surface for boundary region A", tr: "A sınır bölgesi için en küçük / ekstremal yüzey", de: "minimale / extremale Fläche zum Randbereich A" } },
      { tex: String.raw`G_N`, def: { en: "bulk Newton constant", tr: "yığın Newton sabiti", de: "Newton-Konstante im Bulk" } }
    ]
  }
];

const PAGE = {
  en: {
    lang: "en",
    dir: "",
    title: "Formula sheet — Mustafa Raşit Şahin",
    description:
      "Every equation on this page is copied from the author's own manuscript or formula library, pre-rendered at build time, and linked to the exact file and label it came from.",
    ogTitle: "Formula sheet — twenty equations, each with provenance",
    ogDescription:
      "Twelve forms from the urban growth forecasting manuscript, eight from the quantum gravity atlas. Pre-rendered, no runtime script.",
    ogAlt: "Mustafa Raşit Şahin — formula sheet",
    index: "Formula sheet",
    h1: 'Every equation, <span class="accent-word">sourced</span>.',
    lead: "Twenty equations, copied as written. Each card carries its symbols, a one-line reading, and a link to the file and label it was taken from.",
    stats: [
      { value: "20", label: "entries" },
      { value: "2", label: "source repositories" },
      { value: "0", label: "written for this page" }
    ],
    railLabel: "Equation index",
    railHead: "Index",
    copy: "Copy LaTeX",
    copied: "Copied",
    copyFailed: "Copy failed",
    copyAnnounce: "LaTeX for {n} copied to the clipboard.",
    copyAnnounceFail: "Could not copy the LaTeX for {n}.",
    legendHead: "Symbols",
    provLead: "Source",
    privateTag: "private",
    live: "LaTeX copied.",
    groupLabel: "Group",
    entries: "entries"
  },
  tr: {
    lang: "tr",
    dir: "../",
    title: "Formül defteri — Mustafa Raşit Şahin",
    description:
      "Bu sayfadaki her denklem yazarın kendi makalesinden veya formül kütüphanesinden alınmış, derleme anında önceden işlenmiş ve alındığı dosya ile etikete bağlanmıştır.",
    ogTitle: "Formül defteri — yirmi denklem, her biri kaynağıyla",
    ogDescription:
      "Kentsel büyüme öngörüsü makalesinden on iki, kuantum kütleçekim atlasından sekiz biçim. Önceden işlenmiş, çalışma anında betik yok.",
    ogAlt: "Mustafa Raşit Şahin — formül defteri",
    index: "Formül defteri",
    h1: 'Her denklem, <span class="accent-word">kaynağıyla</span>.',
    lead: "Yirmi denklem, yazıldığı gibi kopyalandı. Her kartta simgeler, tek satırlık bir okuma ve alındığı dosya ile etiketin bağlantısı var.",
    stats: [
      { value: "20", label: "kayıt" },
      { value: "2", label: "kaynak depo" },
      { value: "0", label: "bu sayfa için yazıldı" }
    ],
    railLabel: "Denklem dizini",
    railHead: "Dizin",
    copy: "LaTeX'i kopyala",
    copied: "Kopyalandı",
    copyFailed: "Kopyalanamadı",
    copyAnnounce: "{n} için LaTeX panoya kopyalandı.",
    copyAnnounceFail: "{n} için LaTeX kopyalanamadı.",
    legendHead: "Simgeler",
    provLead: "Kaynak",
    privateTag: "özel",
    live: "LaTeX kopyalandı.",
    groupLabel: "Grup",
    entries: "kayıt"
  },
  de: {
    lang: "de",
    dir: "../",
    title: "Formelblatt — Mustafa Raşit Şahin",
    description:
      "Jede Gleichung auf dieser Seite stammt aus dem eigenen Manuskript oder der Formelbibliothek des Autors, wird beim Build vorgerendert und ist mit der genauen Datei und dem Label verlinkt.",
    ogTitle: "Formelblatt — zwanzig Gleichungen, jede mit Herkunft",
    ogDescription:
      "Zwölf Formen aus dem Manuskript zur urbanen Wachstumsprognose, acht aus dem Atlas der Quantengravitation. Vorgerendert, kein Skript zur Laufzeit.",
    ogAlt: "Mustafa Raşit Şahin — Formelblatt",
    index: "Formelblatt",
    h1: 'Jede Gleichung, <span class="accent-word">belegt</span>.',
    lead: "Zwanzig Gleichungen, so übernommen, wie sie geschrieben sind. Jede Karte trägt ihre Symbole, eine Zeile zur Lesart und den Link auf Datei und Label.",
    stats: [
      { value: "20", label: "Einträge" },
      { value: "2", label: "Quell-Repositories" },
      { value: "0", label: "für diese Seite geschrieben" }
    ],
    railLabel: "Gleichungsindex",
    railHead: "Index",
    copy: "LaTeX kopieren",
    copied: "Kopiert",
    copyFailed: "Kopieren fehlgeschlagen",
    copyAnnounce: "LaTeX für {n} in die Zwischenablage kopiert.",
    copyAnnounceFail: "LaTeX für {n} konnte nicht kopiert werden.",
    legendHead: "Symbole",
    provLead: "Quelle",
    privateTag: "privat",
    live: "LaTeX kopiert.",
    groupLabel: "Gruppe",
    entries: "Einträge"
  }
};

/* Chrome shared with every hand-written page. The strings are the ones already
   used by work.html, tr/work.html and de/work.html, so the header and footer of
   the formula sheet are byte-identical in wording. */
const CHROME = {
  en: {
    skip: "Skip to content",
    home: "Mustafa Raşit Şahin — home",
    navLabel: "Primary",
    nav: ["Focus", "Work", "Papers", "Stack", "Archive", "Formulas", "Contact"],
    langLabel: "Language",
    search: "Search",
    searchAria: "Search the site",
    themeToLight: "Switch to light theme",
    menu: "Menu",
    footerTop: "Back to top",
    paletteLabel: "Command palette",
    palettePlaceholder: "Jump to a section or project…",
    paletteAria: "Search sections and projects",
    drawerLabel: "Project details",
    drawerKicker: "Project",
    drawerClose: "Close"
  },
  tr: {
    skip: "İçeriğe geç",
    home: "Mustafa Raşit Şahin — ana sayfa",
    navLabel: "Ana menü",
    nav: ["Odak", "İşler", "Yayınlar", "Araçlar", "Arşiv", "Formüller", "İletişim"],
    langLabel: "Dil",
    search: "Ara",
    searchAria: "Sitede ara",
    themeToLight: "Açık temaya geç",
    menu: "Menü",
    footerTop: "Başa dön",
    paletteLabel: "Komut paleti",
    palettePlaceholder: "Bir bölüme ya da projeye git…",
    paletteAria: "Bölümlerde ve projelerde ara",
    drawerLabel: "Proje ayrıntıları",
    drawerKicker: "Proje",
    drawerClose: "Kapat"
  },
  de: {
    skip: "Zum Inhalt springen",
    home: "Mustafa Raşit Şahin — Startseite",
    navLabel: "Hauptnavigation",
    nav: ["Schwerpunkt", "Projekte", "Publikationen", "Werkzeuge", "Archiv", "Formeln", "Kontakt"],
    langLabel: "Sprache",
    search: "Suchen",
    searchAria: "Website durchsuchen",
    themeToLight: "Zum hellen Design wechseln",
    menu: "Menü",
    footerTop: "Nach oben",
    paletteLabel: "Befehlspalette",
    palettePlaceholder: "Zu einem Abschnitt oder Projekt springen…",
    paletteAria: "Abschnitte und Projekte durchsuchen",
    drawerLabel: "Projektdetails",
    drawerKicker: "Projekt",
    drawerClose: "Schließen"
  }
};

/* The five entries the homepage notation strip shows, in order. They replace
   the four hand-written strings that used to live in data.js. */
const STRIP = [
  { id: "eq-form-base", tag: { en: "reaction–diffusion", tr: "reaksiyon–difüzyon", de: "Reaktion–Diffusion" } },
  { id: "eq-form-a", tag: { en: "Form A", tr: "Form A", de: "Form A" } },
  { id: "eq-form-b", tag: { en: "Form B", tr: "Form B", de: "Form B" } },
  { id: "eq-class", tag: { en: "classification", tr: "sınıflandırma", de: "Klassifikation" } },
  { id: "eq-clip", tag: { en: "normalisation", tr: "normalizasyon", de: "Normierung" } }
];

const STRIP_LINK = {
  en: "Full formula sheet →",
  tr: "Tam formül defteri →",
  de: "Vollständiges Formelblatt →"
};

module.exports = {
  LANGS,
  ORIGIN,
  REPOS,
  EQUATIONS,
  GROUPS,
  PAGE,
  CHROME,
  STRIP,
  STRIP_LINK
};
