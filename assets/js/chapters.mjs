import math, { passages } from "./hero-math.mjs";
import { fields } from "./physics.mjs";

const language = ["en", "tr", "de"].indexOf(document.documentElement.lang);
export const t = (en, tr, de) => [en, tr, de][language];
export const terms = [
  t("Diffusion spreads density to neighbours.", "Difüzyon yoğunluğu komşu hücrelere yayar.", "Diffusion verteilt Dichte auf Nachbarzellen."),
  t("Growth raises local density below one.", "Büyüme, birin altındaki yerel yoğunluğu artırır.", "Wachstum erhöht die lokale Dichte unter eins."),
  t("Drift carries density toward higher A.", "Çekim, yoğunluğu A’nın arttığı yöne taşır.", "Drift transportiert Dichte zu höherem A."),
  t("A barrier removes density, not flux.", "Engel yoğunluğu azaltır, akışı kesmez.", "Eine Barriere senkt die Dichte, sperrt aber den Fluss nicht.")
];
export const play = t("Play", "Oynat", "Abspielen");
export const pause = t("Pause", "Duraklat", "Pause");
export const close = t("Close", "Kapat", "Schließen");
export const chapters = [
  ["urban", t("Urban fabric", "Kent dokusu", "Stadtgefüge"),
    t("How does a city take shape?", "Bir kent nasıl şekillenir?", "Wie entsteht eine Stadt?"),
    t("Synthetic terrain · Form B", "Sentetik arazi · Form B", "Synthetisches Gelände · Form B"), "math.html#eq-form-b"],
  ["waves", t("Interference", "Girişim", "Interferenz"),
    t("When do waves cancel?", "Dalgalar ne zaman söner?", "Wann löschen sich Wellen aus?"),
    t("Two sources · then a separate d orbital", "İki kaynak · ardından ayrı bir d orbitali", "Zwei Quellen · danach separates d-Orbital"), "p/horizon-quantum-gravity-atlas/"],
  ["spins", t("Spins", "Spinler", "Spins"),
    t("How does order emerge?", "Düzen nasıl belirir?", "Wie entsteht Ordnung?"),
    t("Schematic domains · not an Ising run", "Şematik bölgeler · Ising simülasyonu değil", "Schematische Domänen · keine Ising-Simulation"), "math.html"],
  ["spacetime", t("Spacetime", "Uzay-zaman", "Raumzeit"),
    t("How do paths separate?", "Yollar nasıl ayrışır?", "Wie trennen sich Wege?"),
    t("Embedding · conceptual paths, not geodesics", "Gömme yüzeyi · temsili yollar, jeodezik değil", "Einbettung · schematische Wege, keine Geodäten"), "math.html#eq-schwarzschild"],
  ["chaos", t("Chaos", "Kaos", "Chaos"),
    t("How long do paths agree?", "İzler ne kadar örtüşür?", "Wie lange stimmen Bahnen überein?"),
    t("Lorenz pair · then Rössler", "Lorenz çifti · ardından Rössler", "Lorenz-Paar · danach Rössler"), "math.html"],
  ["flow", t("Flow", "Akış", "Strömung"),
    t("Can a vortex form a knot?", "Girdap düğümlenebilir mi?", "Kann sich ein Wirbel verknoten?"),
    t("Prescribed flow · not a Navier–Stokes solution", "Tanımlı akış · Navier–Stokes çözümü değil", "Vorgegebene Strömung · keine Navier-Stokes-Lösung"), "math.html"],
  ["minimal", t("Minimal surfaces", "Minimal yüzeyler", "Minimalflächen"),
    t("Can a neck unwind?", "Bir boyun nasıl açılır?", "Wie öffnet sich ein Hals?"),
    t("Catenoid to helicoid", "Katenoitten helikoide", "Vom Katenoid zum Helikoid"),
    "https://mathworld.wolfram.com/Helicoid.html",
    t("C and S are conjugate patches of the catenoid and helicoid. The local metric stays fixed as the neck twists open.",
      "C ve S, katenoit ile helikoidin eşlenik yüzey parçalarıdır. Boyun kıvrılarak açılırken yüzeyin yerel metriği korunur.",
      "C und S sind konjugierte Flächenstücke von Katenoid und Helikoid. Beim Öffnen bleibt die lokale Metrik erhalten.")],
  ["mobius", t("Möbius strip", "Möbius şeridi", "Möbiusband"),
    t("Where is the other side?", "Öteki yüz nerede?", "Wo ist die andere Seite?"),
    t("One half-turn · one boundary", "Yarım burgu · tek sınır", "Halbe Drehung · ein Rand"),
    "https://mathworld.wolfram.com/MoebiusStrip.html",
    t("Follow the copper thread. After one circuit its transverse coordinate reverses. The closed strip has one boundary component b.",
      "Bakır izi takip edin. Bir tur sonunda enine koordinatın işareti değişir. Kapalı şeridin tek sınır bileşeni vardır (b = 1).",
      "Nach einem Umlauf wechselt die Querkoordinate des Kupferfadens ihr Vorzeichen. Das geschlossene Band hat nur eine Randkomponente b.")],
  ["torus", t("Torus", "Torus", "Torus"),
    t("Where does curvature change sign?", "Eğrilik nerede işaret değiştirir?", "Wo wechselt die Krümmung ihr Vorzeichen?"),
    t("Gaussian curvature · inner and outer rims", "Gauss eğriliği · iç ve dış çeper", "Gaußkrümmung · innen und außen"),
    "https://mathworld.wolfram.com/Torus.html",
    t("A circle of radius r revolves about an axis at distance R. Gaussian curvature is positive outside and negative inside.",
      "Yarıçapı r olan çember, R uzaklığındaki eksen etrafında döner. Gauss eğriliği dışta pozitif, içte negatiftir.",
      "Ein Kreis mit Radius r rotiert um eine Achse im Abstand R. Die Gaußkrümmung ist außen positiv und innen negativ.")],
  ["lissajous", "Lissajous",
    t("When does a trace close?", "Bir iz ne zaman kapanır?", "Wann schließt sich eine Spur?"),
    t("Perpendicular oscillations · 3:2", "Dik salınımlar · 3:2", "Senkrechte Schwingungen · 3:2"),
    "https://mathworld.wolfram.com/LissajousCurve.html",
    t("The phase offset changes the crossings. For each fixed phase the rational frequency ratio makes the curve close.",
      "Faz farkı kesişimleri değiştirir. Faz sabitken frekansların rasyonel oranı eğrinin kapanmasını sağlar.",
      "Die Phasenverschiebung verändert die Kreuzungen. Bei fester Phase schließt sich die Kurve durch das rationale Frequenzverhältnis.")],
  ["kepler", t("Kepler orbit", "Kepler yörüngesi", "Keplerbahn"),
    t("Why does the orbit speed up?", "Yörüngede hız neden artar?", "Warum nimmt das Tempo zu?"),
    t("Equal areas in equal times", "Eşit sürede eşit alan", "Gleiche Flächen in gleicher Zeit"),
    "https://openstax.org/books/university-physics-volume-1/pages/13-5-keplers-laws-of-planetary-motion",
    t("The marker advances uniformly in mean anomaly M, not in angle θ. With eccentricity 0.62 it moves fastest near the attracting focus.",
      "İşaretçi θ açısında değil, ortalama anomali M’de eşit adımlarla ilerler. Dışmerkezlik 0,62’dir. Hız, çekim odağına en yakın noktada en yüksektir.",
      "Die mittlere Anomalie M wächst gleichmäßig, nicht der Winkel θ. Bei Exzentrizität 0,62 ist das Tempo im Perizentrum am höchsten.")],
  ["light", t("Polarization", "Kutuplanma", "Polarisation"),
    t("How does light twist?", "Işık nasıl kıvrılır?", "Wie dreht sich Licht?"),
    t("Linear to circular polarization", "Doğrusal kutuplanmadan dairesele", "Von linearer zu zirkularer Polarisation"),
    "https://phys.libretexts.org/Courses/University_of_Massachusetts_Dartmouth/Intro_to_Optics_and_Photonics/06%3A_Module_6_-_Polarization_Optics/6.05%3A_Module_6_-_Summary",
    t("The phase delay between equal transverse components rises from zero to a quarter cycle. The centre line traces the field tip in space.",
      "Eş genlikli iki enine bileşenin faz farkı sıfırdan çeyrek döneme çıkar. Orta çizgi, alan vektörünün uzaydaki uçlarını birleştirir.",
      "Die Phasenverschiebung zweier gleich starker Querkomponenten wächst auf eine Viertelperiode. Die Mittellinie verbindet die Feldspitzen im Raum.")],
  ["string", t("Standing waves", "Duran dalgalar", "Stehende Wellen"),
    t("Which points stay still?", "Hangi noktalar sabit kalır?", "Welche Punkte ruhen?"),
    t("Fixed string · modes 1, 2, 3", "Sabit uçlu tel · 1, 2, 3. modlar", "Feste Enden · Moden 1, 2, 3"),
    "https://openstax.org/books/university-physics-volume-1/pages/16-6-standing-waves-and-resonance",
    t("With both ends fixed, the nth mode contains n half-wavelengths. The blends compare modes; they are not a driven response.",
      "İki ucu sabit telin n’inci modunda n yarım dalga boyu bulunur. Geçişler modları karşılaştırır; dış kuvvet altındaki tepkiyi göstermez.",
      "Bei festen Enden passen n halbe Wellenlängen in die n-te Mode. Die Übergänge vergleichen Moden und sind keine erzwungene Schwingung.")],
  ["drum", t("Circular membrane", "Dairesel zar", "Kreismembran"),
    t("Where do silent rings form?", "Düğüm halkaları nerede oluşur?", "Wo entstehen Knotenringe?"),
    t("Bessel J₀ · three radial modes", "Bessel J₀ · üç radyal mod", "Bessel J₀ · drei Radialmoden"),
    "https://dlmf.nist.gov/10.21",
    t("The rim is fixed. Interior zeros of the radial profile give zero, one and then two stationary circles.",
      "Çeper sabittir. Radyal profilin iç sıfırları ilk modda halka oluşturmaz; ikinci modda bir, üçüncüde iki sabit halka belirir.",
      "Der Rand ist fest. Die inneren Nullstellen des Radialprofils ergeben erst keinen, dann einen und schließlich zwei Knotenringe.")],
  ["soliton", t("Soliton", "Soliton", "Soliton"),
    t("Can a pulse keep its shape?", "Bir atım biçimini koruyabilir mi?", "Kann ein Puls seine Form behalten?"),
    t("Korteweg–de Vries · one pulse", "Korteweg–de Vries · tek atım", "Korteweg–de Vries · ein Puls"),
    "https://lie.math.brocku.ca/~sanco/solitons/kdv_solitons.php",
    t("For this normalization a taller solitary wave travels faster. The profile moves at c = 1.8 without broadening; time zero is at the centre.",
      "Bu ölçeklemede yüksek tekil dalga daha hızlı ilerler. Profil genişlemeden c = 1,8 hızıyla gider; zamanın sıfırı merkezdedir.",
      "In dieser Skalierung laufen höhere Einzelwellen schneller. Das Profil läuft mit c = 1,8 ohne sich zu verbreitern. Bei t = 0 liegt es in der Mitte.")],
  ["heat", t("Heat kernel", "Isı çekirdeği", "Wärmekern"),
    t("How far does heat spread?", "Isı ne kadar uzağa yayılır?", "Wie weit breitet sich Wärme aus?"),
    t("Gaussian diffusion · infinite line", "Gauss yayılımı · sonsuz doğru", "Gaußprofil · unendliche Gerade"),
    "https://ocw.mit.edu/courses/18-152-introduction-to-partial-differential-equations-fall-2011/9acdeff6449529106ac254f7ada967da_MIT18_152F11_lec_05.pdf",
    t("The peak falls while total mass stays one. The copper point follows one standard deviation, growing with the square root of time.",
      "Tepe alçalır, toplam kütle bir kalır. Bakır nokta, zamanın kareköküyle büyüyen bir standart sapma uzaklığını izler.",
      "Der Gipfel sinkt, die Gesamtmasse bleibt eins. Der Kupferpunkt folgt einer Standardabweichung, die mit der Wurzel der Zeit wächst.")]
].map(([id, name, title, note, href, explanation], i) => ({
  id, name, title, note, href, explanation, field: fields[id], math: passages[id] ?? math[i]
}));

export const formB = chapters[0].math.slice(0, 5).join("");
export function expressions(i) {
  const m = chapters[i].math;
  switch (i) {
    case 0: return [formB, ...m.slice(5)];
    case 1: return [m[0] + m[1], m[2] + m[0] + m[3], ...m.slice(4)];
    case 4: return [m.slice(0, 3).join(""), ...m.slice(3)];
    case 5: return [m[0] + m[1], ...m.slice(2)];
    default: return m;
  }
}
