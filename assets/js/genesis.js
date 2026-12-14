/* genesis.js — the opening film for mustafaras.github.io.
   A modal <dialog> over the untouched homepage. The film runs through the
   author's own formula corpus (horizon atlas → urban manuscript → fractal
   papers) and hands over to the live hero: the name condenses onto the
   real h1, Form B lands on the hero's own Form B, the spark lands on the
   brand dot, and the frame turns over in tiles onto the page. Nothing in the page's DOM or
   styles is written; positions are only read.
   Honesty: every equation is the formula sheet's own LaTeX; every number on
   screen is a physical constant, a model parameter, or computed from the
   frame it describes. Synthetic inputs are labelled as synthetic. */
(() => {
"use strict";
const html = document.documentElement;
const PROTO = false;
const TEX = {"planckLength":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi mathvariant=\"normal\">ℓ</mi><mi>P</mi></msub><mo>=</mo><msqrt><mfrac><mrow><mi mathvariant=\"normal\">ℏ</mi><mi>G</mi></mrow><msup><mi>c</mi><mn>3</mn></msup></mfrac></msqrt></mrow><annotation encoding=\"application/x-tex\">\\ell_P = \\sqrt{\\frac{\\hbar G}{c^{3}}}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.8444em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord\">ℓ</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.13889em;\">P</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.44em;vertical-align:-0.7662em;\"></span><span class=\"mord sqrt\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.6738em;\"><span class=\"svg-align\" style=\"top:-4.4em;\"><span class=\"pstrut\" style=\"height:4.4em;\"></span><span class=\"mord\" style=\"padding-left:1em;\"><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3659em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7401em;\"><span style=\"top:-2.989em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">3</span></span></span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">ℏ</span><span class=\"mord mathnormal\">G</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span><span style=\"top:-3.6338em;\"><span class=\"pstrut\" style=\"height:4.4em;\"></span><span class=\"hide-tail\" style=\"min-width:1.02em;height:2.48em;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width='400em' height='2.48em' viewBox='0 0 400000 2592' preserveAspectRatio='xMinYMin slice'><path d='M424,2478\nc-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514\nc0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20\ns-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121\ns209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081\nl0 -0c4,-6.7,10,-10,18,-10 H400000\nv40H1014.6\ns-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185\nc-2,6,-10,9,-24,9\nc-8,0,-12,-0.7,-12,-2z M1001 80\nh400000v40h-400000z'/></svg></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7662em;\"><span></span></span></span></span></span></span></span></span></span>","bhEntropy":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>S</mi><mrow><mi>B</mi><mi>H</mi></mrow></msub><mo>=</mo><mfrac><mrow><msub><mi>k</mi><mi>B</mi></msub><msup><mi>c</mi><mn>3</mn></msup><mi>A</mi></mrow><mrow><mn>4</mn><mi>G</mi><mi mathvariant=\"normal\">ℏ</mi></mrow></mfrac><mo>=</mo><msub><mi>k</mi><mi>B</mi></msub><mfrac><mi>A</mi><mrow><mn>4</mn><msubsup><mi mathvariant=\"normal\">ℓ</mi><mi>P</mi><mn>2</mn></msubsup></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">S_{BH} = \\frac{k_B c^3 A}{4G\\hbar} = k_B\\frac{A}{4\\ell_P^2}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.8333em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">S</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:-0.0576em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05017em;\">B</span><span class=\"mord mathnormal mtight\" style=\"margin-right:0.08125em;\">H</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.1771em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.4911em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">4</span><span class=\"mord mathnormal\">G</span><span class=\"mord\">ℏ</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05017em;\">B</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8141em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">3</span></span></span></span></span></span></span></span><span class=\"mord mathnormal\">A</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.3399em;vertical-align:-0.9795em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05017em;\">B</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3603em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">4</span><span class=\"mord\"><span class=\"mord\">ℓ</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7959em;\"><span style=\"top:-2.4065em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.13889em;\">P</span></span></span><span style=\"top:-3.0448em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2935em;\"><span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">A</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.9795em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","hawking":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>T</mi><mi>H</mi></msub><mo>=</mo><mfrac><mrow><mi mathvariant=\"normal\">ℏ</mi><msup><mi>c</mi><mn>3</mn></msup></mrow><mrow><mn>8</mn><mi>π</mi><mi>G</mi><mi>M</mi><msub><mi>k</mi><mi>B</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">T_H = \\frac{\\hbar c^3}{8\\pi G M k_B}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.8333em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.13889em;\">T</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:-0.1389em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.08125em;\">H</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.3271em;vertical-align:-0.836em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.4911em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">8</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">π</span><span class=\"mord mathnormal\" style=\"margin-right:0.10903em;\">GM</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05017em;\">B</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">ℏ</span><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8141em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">3</span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.836em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","einstein":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>G</mi><mrow><mi>μ</mi><mi>ν</mi></mrow></msub><mo>+</mo><mi mathvariant=\"normal\">Λ</mi><msub><mi>g</mi><mrow><mi>μ</mi><mi>ν</mi></mrow></msub><mo>=</mo><mfrac><mrow><mn>8</mn><mi>π</mi><mi>G</mi></mrow><msup><mi>c</mi><mn>4</mn></msup></mfrac><msub><mi>T</mi><mrow><mi>μ</mi><mi>ν</mi></mrow></msub><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msub><mi>G</mi><mrow><mi>μ</mi><mi>ν</mi></mrow></msub><mo>=</mo><msub><mi>R</mi><mrow><mi>μ</mi><mi>ν</mi></mrow></msub><mo>−</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mi>R</mi><msub><mi>g</mi><mrow><mi>μ</mi><mi>ν</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">G_{\\mu\\nu} + \\Lambda g_{\\mu\\nu} = \\frac{8\\pi G}{c^4}T_{\\mu\\nu}, \\qquad G_{\\mu\\nu} = R_{\\mu\\nu} - \\tfrac{1}{2}R g_{\\mu\\nu}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">G</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.06366em;\">μν</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mord\">Λ</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">g</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.06366em;\">μν</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.0463em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3603em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7401em;\"><span style=\"top:-2.989em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">4</span></span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">8</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">π</span><span class=\"mord mathnormal\">G</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.13889em;\">T</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.1389em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.06366em;\">μν</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">G</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.06366em;\">μν</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0077em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.06366em;\">μν</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.1901em;vertical-align:-0.345em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8451em;\"><span style=\"top:-2.655em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.394em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">1</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.345em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">g</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.06366em;\">μν</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span></span></span></span></span>","geodesic":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mfrac><mrow><msup><mi>d</mi><mn>2</mn></msup><msup><mi>x</mi><mi>μ</mi></msup></mrow><mrow><mi>d</mi><msup><mi>τ</mi><mn>2</mn></msup></mrow></mfrac><mo>+</mo><msubsup><mi mathvariant=\"normal\">Γ</mi><mrow><mi>α</mi><mi>β</mi></mrow><mi>μ</mi></msubsup><mfrac><mrow><mi>d</mi><msup><mi>x</mi><mi>α</mi></msup></mrow><mrow><mi>d</mi><mi>τ</mi></mrow></mfrac><mfrac><mrow><mi>d</mi><msup><mi>x</mi><mi>β</mi></msup></mrow><mrow><mi>d</mi><mi>τ</mi></mrow></mfrac><mo>=</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">\\frac{d^2x^\\mu}{d\\tau^2} + \\Gamma^\\mu_{\\alpha\\beta}\\frac{dx^\\alpha}{d\\tau}\\frac{dx^\\beta}{d\\tau} = 0</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:2.1771em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.4911em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.1132em;\">τ</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7401em;\"><span style=\"top:-2.989em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8141em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.6644em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">μ</span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.2121em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mord\">Γ</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7823em;\"><span style=\"top:-2.3987em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.0037em;\">α</span><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05278em;\">β</span></span></span></span><span style=\"top:-3.1809em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">μ</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.4374em;\"><span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"mord mathnormal\" style=\"margin-right:0.1132em;\">τ</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.6644em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.0037em;\">α</span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.5261em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"mord mathnormal\" style=\"margin-right:0.1132em;\">τ</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8491em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05278em;\">β</span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">0</span></span></span></span></span>","ryuTakayanagi":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>S</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">a</mi></mrow><mo stretchy=\"false\">(</mo><msub><mi>γ</mi><mi>A</mi></msub><mo stretchy=\"false\">)</mo></mrow><mrow><mn>4</mn><msub><mi>G</mi><mi>N</mi></msub><mi mathvariant=\"normal\">ℏ</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">S(A) = \\frac{\\mathrm{Area}(\\gamma_A)}{4G_N\\hbar}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">S</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">A</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.263em;vertical-align:-0.836em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.427em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">4</span><span class=\"mord\"><span class=\"mord mathnormal\">G</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.10903em;\">N</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord\">ℏ</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathrm\">Area</span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05556em;\">γ</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:-0.0556em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">A</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.836em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","formBase":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><mi>u</mi></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>t</mi></mrow></mfrac><mtext>  </mtext><mo>=</mo><mtext>  </mtext><mi>D</mi><mtext> </mtext><msup><mi mathvariant=\"normal\">∇</mi><mn>2</mn></msup><mi>u</mi><mtext>  </mtext><mo>+</mo><mtext>  </mtext><mi>r</mi><mtext> </mtext><mi>u</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mi>u</mi><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">\\frac{\\partial u}{\\partial t} \\;=\\; D\\,\\nabla^{2} u \\;+\\; r\\,u(1-u)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:2.0574em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">t</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">u</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.9474em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">D</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord\">∇</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span><span class=\"mord mathnormal\">u</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mopen\">(</span><span class=\"mord\">1</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mclose\">)</span></span></span></span></span>","invRaw":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>A</mi><mrow><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">w</mi></mrow></msub><mo stretchy=\"false\">(</mo><mi>i</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>min</mi><mo>⁡</mo><mtext> ⁣</mtext><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">(</mo><mn>1</mn><mo separator=\"true\">,</mo><mtext> </mtext><mi>max</mi><mo>⁡</mo><mtext> ⁣</mtext><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">(</mo><mn>0</mn><mo separator=\"true\">,</mo><mtext> </mtext><mfrac><mrow><munder><mo>∑</mo><mrow><mi>τ</mi><mo>∈</mo><msub><mi mathvariant=\"script\">T</mi><mi>i</mi></msub></mrow></munder><msub><mi>c</mi><mi>τ</mi></msub><mo stretchy=\"false\">(</mo><mi>i</mi><mo stretchy=\"false\">)</mo><mtext> </mtext><msub><mi>g</mi><mi>τ</mi></msub><mo stretchy=\"false\">(</mo><mi>i</mi><mo stretchy=\"false\">)</mo></mrow><mrow><munder><mo>∑</mo><mrow><mi>τ</mi><mo>∈</mo><msub><mi mathvariant=\"script\">T</mi><mi>i</mi></msub></mrow></munder><msub><mi>c</mi><mi>τ</mi></msub><mo stretchy=\"false\">(</mo><mi>i</mi><msup><mo stretchy=\"false\">)</mo><mn>2</mn></msup><mo>+</mo><mi>ε</mi></mrow></mfrac><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">)</mo><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">)</mo></mrow><annotation encoding=\"application/x-tex\">A_{\\mathrm{raw}}(i)=\\min\\!\\Bigg(1,\\ \\max\\!\\Bigg(0,\\ \\frac{\\sum_{\\tau\\in\\mathcal{T}_i}c_\\tau(i)\\,g_\\tau(i)}{\\sum_{\\tau\\in\\mathcal{T}_i}c_\\tau(i)^{2}+\\varepsilon}\\Bigg)\\Bigg)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">A</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\"><span class=\"mord mathrm mtight\" style=\"margin-right:0.01389em;\">raw</span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">i</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:3em;vertical-align:-1.25em;\"></span><span class=\"mop\">min</span><span class=\"mspace\" style=\"margin-right:-0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"delimsizing size4\">(</span></span><span class=\"mord\">1</span><span class=\"mpunct\">,</span><span class=\"mspace\"> </span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">max</span><span class=\"mspace\" style=\"margin-right:-0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"delimsizing size4\">(</span></span><span class=\"mord\">0</span><span class=\"mpunct\">,</span><span class=\"mspace\"> </span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.5398em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\"><span class=\"mop op-symbol small-op\" style=\"position:relative;top:0em;\">∑</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1786em;\"><span style=\"top:-2.4003em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.1132em;\">τ</span><span class=\"mrel mtight\">∈</span><span class=\"mord mtight\"><span class=\"mord mathcal mtight\" style=\"margin-right:0.25417em;\">T</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3281em;\"><span style=\"top:-2.357em;margin-left:-0.2542em;margin-right:0.0714em;\"><span class=\"pstrut\" style=\"height:2.5em;\"></span><span class=\"sizing reset-size3 size1 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.143em;\"><span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3998em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.1132em;\">τ</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">i</span><span class=\"mclose\"><span class=\"mclose\">)</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7401em;\"><span style=\"top:-2.989em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord mathnormal\">ε</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.7898em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\"><span class=\"mop op-symbol small-op\" style=\"position:relative;top:0em;\">∑</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1786em;\"><span style=\"top:-2.4003em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.1132em;\">τ</span><span class=\"mrel mtight\">∈</span><span class=\"mord mtight\"><span class=\"mord mathcal mtight\" style=\"margin-right:0.25417em;\">T</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3281em;\"><span style=\"top:-2.357em;margin-left:-0.2542em;margin-right:0.0714em;\"><span class=\"pstrut\" style=\"height:2.5em;\"></span><span class=\"sizing reset-size3 size1 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.143em;\"><span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3998em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.1132em;\">τ</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">i</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">g</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.1132em;\">τ</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">i</span><span class=\"mclose\">)</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.0858em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mord\"><span class=\"delimsizing size4\">)</span></span><span class=\"mord\"><span class=\"delimsizing size4\">)</span></span></span></span></span></span>","jacobi":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msup><mi>A</mi><mrow><mo stretchy=\"false\">(</mo><mi>m</mi><mo>+</mo><mn>1</mn><mo stretchy=\"false\">)</mo></mrow></msup><mo stretchy=\"false\">(</mo><mi>i</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>min</mi><mo>⁡</mo><mtext> ⁣</mtext><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">(</mo><mn>1</mn><mo separator=\"true\">,</mo><mtext> </mtext><mi>max</mi><mo>⁡</mo><mtext> ⁣</mtext><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">(</mo><mn>0</mn><mo separator=\"true\">,</mo><mtext> </mtext><mfrac><mrow><msub><mi>A</mi><mrow><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">w</mi></mrow></msub><mo stretchy=\"false\">(</mo><mi>i</mi><mo stretchy=\"false\">)</mo><mo>+</mo><mi>α</mi><munder><mo>∑</mo><mrow><mi>j</mi><mo>∼</mo><mi>i</mi></mrow></munder><msup><mover accent=\"true\"><mi>A</mi><mo>~</mo></mover><mrow><mo stretchy=\"false\">(</mo><mi>m</mi><mo stretchy=\"false\">)</mo></mrow></msup><mo stretchy=\"false\">(</mo><mi>j</mi><mo stretchy=\"false\">)</mo></mrow><mrow><mn>1</mn><mo>+</mo><mn>4</mn><mi>α</mi></mrow></mfrac><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">)</mo><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">)</mo></mrow><annotation encoding=\"application/x-tex\">A^{(m+1)}(i)=\\min\\!\\Bigg(1,\\ \\max\\!\\Bigg(0,\\ \\frac{A_{\\mathrm{raw}}(i)+\\alpha\\sum_{j\\sim i}\\tilde{A}^{(m)}(j)}{1+4\\alpha}\\Bigg)\\Bigg)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1.188em;vertical-align:-0.25em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">A</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.938em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mopen mtight\">(</span><span class=\"mord mathnormal mtight\">m</span><span class=\"mbin mtight\">+</span><span class=\"mord mtight\">1</span><span class=\"mclose mtight\">)</span></span></span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">i</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:3em;vertical-align:-1.25em;\"></span><span class=\"mop\">min</span><span class=\"mspace\" style=\"margin-right:-0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"delimsizing size4\">(</span></span><span class=\"mord\">1</span><span class=\"mpunct\">,</span><span class=\"mspace\"> </span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">max</span><span class=\"mspace\" style=\"margin-right:-0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"delimsizing size4\">(</span></span><span class=\"mord\">0</span><span class=\"mpunct\">,</span><span class=\"mspace\"> </span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.746em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">1</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\">4</span><span class=\"mord mathnormal\" style=\"margin-right:0.0037em;\">α</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.8258em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">A</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\"><span class=\"mord mathrm mtight\" style=\"margin-right:0.01389em;\">raw</span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">i</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.0037em;\">α</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\"><span class=\"mop op-symbol small-op\" style=\"position:relative;top:0em;\">∑</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.162em;\"><span style=\"top:-2.4003em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span><span class=\"mrel mtight\">∼</span><span class=\"mord mathnormal mtight\">i</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.4358em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord accent\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.9202em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\">A</span></span><span style=\"top:-3.6023em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.1111em;\"><span class=\"mord\">~</span></span></span></span></span></span></span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.888em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mopen mtight\">(</span><span class=\"mord mathnormal mtight\">m</span><span class=\"mclose mtight\">)</span></span></span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.05724em;\">j</span><span class=\"mclose\">)</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7693em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mord\"><span class=\"delimsizing size4\">)</span></span><span class=\"mord\"><span class=\"delimsizing size4\">)</span></span></span></span></span></span>","formA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><mi>u</mi></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>t</mi></mrow></mfrac><mtext>  </mtext><mo>=</mo><mtext>  </mtext><mi>D</mi><mtext> </mtext><msup><mi mathvariant=\"normal\">∇</mi><mn>2</mn></msup><mi>u</mi><mtext>  </mtext><mo>+</mo><mtext>  </mtext><mi>r</mi><mtext> </mtext><mi>u</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mi>u</mi><mo stretchy=\"false\">)</mo><mtext>  </mtext><mo>+</mo><mtext>  </mtext><mi>κ</mi><mtext> </mtext><mi>A</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo separator=\"true\">,</mo><mi>y</mi><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mi>u</mi><mo stretchy=\"false\">)</mo><mtext>  </mtext><mo>−</mo><mtext>  </mtext><mi>λ</mi><mtext> </mtext><mi>B</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo separator=\"true\">,</mo><mi>y</mi><mo stretchy=\"false\">)</mo><mi>u</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\partial u}{\\partial t} \\;=\\; D\\,\\nabla^{2} u \\;+\\; r\\,u(1-u) \\;+\\; \\kappa\\,A(x,y)(1-u) \\;-\\; \\lambda\\,B(x,y)u</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:2.0574em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">t</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">u</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.9474em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">D</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord\">∇</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span><span class=\"mord mathnormal\">u</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mopen\">(</span><span class=\"mord\">1</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">κ</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">A</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">x</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span><span class=\"mclose\">)</span><span class=\"mopen\">(</span><span class=\"mord\">1</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">λ</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.05017em;\">B</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">x</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span><span class=\"mclose\">)</span><span class=\"mord mathnormal\">u</span></span></span></span></span>","class":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>c</mi><mi>i</mi></msub><mo>=</mo><mrow><mo fence=\"true\">{</mo><mtable rowspacing=\"0.36em\" columnalign=\"left left\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mtext>decline</mtext></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"false\">(</mo><msub><mi>t</mi><mn>1</mn></msub><mo stretchy=\"false\">)</mo><mo>−</mo><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"false\">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy=\"false\">)</mo><mo>&lt;</mo><mo>−</mo><mi>δ</mi><mo separator=\"true\">,</mo></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mtext>stable</mtext></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo stretchy=\"false\">∣</mo><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"false\">(</mo><msub><mi>t</mi><mn>1</mn></msub><mo stretchy=\"false\">)</mo><mo>−</mo><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"false\">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">∣</mo><mo>≤</mo><mi>δ</mi><mo separator=\"true\">,</mo></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mtext>growth</mtext></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"false\">(</mo><msub><mi>t</mi><mn>1</mn></msub><mo stretchy=\"false\">)</mo><mo>−</mo><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"false\">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy=\"false\">)</mo><mo>&gt;</mo><mi>δ</mi><mo separator=\"true\">,</mo></mrow></mstyle></mtd></mtr></mtable></mrow><mspace width=\"2em\"/><mi>δ</mi><mo>=</mo><mn>0.1</mn><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>i</mi><mo>∈</mo><msubsup><mi mathvariant=\"normal\">Ω</mi><mi>b</mi><mrow><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">d</mi></mrow></msubsup></mrow><annotation encoding=\"application/x-tex\">c_i=\\begin{cases}\\text{decline} &amp; x_i(t_1)-x_i(t_0)&lt;-\\delta,\\\\ \\text{stable} &amp; \\lvert x_i(t_1)-x_i(t_0)\\rvert\\le\\delta,\\\\ \\text{growth} &amp; x_i(t_1)-x_i(t_0)&gt;\\delta,\\end{cases}\\qquad \\delta=0.1,\\quad i\\in\\Omega_b^{\\mathrm{land}}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.5806em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:4.32em;vertical-align:-1.91em;\"></span><span class=\"minner\"><span class=\"mopen\"><span class=\"delimsizing mult\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:2.35em;\"><span style=\"top:-2.2em;\"><span class=\"pstrut\" style=\"height:3.15em;\"></span><span class=\"delimsizinginner delim-size4\"><span>⎩</span></span></span><span style=\"top:-2.192em;\"><span class=\"pstrut\" style=\"height:3.15em;\"></span><span style=\"height:0.316em;width:0.8889em;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width='0.8889em' height='0.316em' style='width:0.8889em' viewBox='0 0 888.89 316' preserveAspectRatio='xMinYMin'><path d='M384 0 H504 V316 H384z M384 0 H504 V316 H384z'/></svg></span></span><span style=\"top:-3.15em;\"><span class=\"pstrut\" style=\"height:3.15em;\"></span><span class=\"delimsizinginner delim-size4\"><span>⎨</span></span></span><span style=\"top:-4.292em;\"><span class=\"pstrut\" style=\"height:3.15em;\"></span><span style=\"height:0.316em;width:0.8889em;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width='0.8889em' height='0.316em' style='width:0.8889em' viewBox='0 0 888.89 316' preserveAspectRatio='xMinYMin'><path d='M384 0 H504 V316 H384z M384 0 H504 V316 H384z'/></svg></span></span><span style=\"top:-4.6em;\"><span class=\"pstrut\" style=\"height:3.15em;\"></span><span class=\"delimsizinginner delim-size4\"><span>⎧</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.85em;\"><span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mtable\"><span class=\"col-align-l\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:2.41em;\"><span style=\"top:-4.41em;\"><span class=\"pstrut\" style=\"height:3.008em;\"></span><span class=\"mord\"><span class=\"mord text\"><span class=\"mord\">decline</span></span></span></span><span style=\"top:-2.97em;\"><span class=\"pstrut\" style=\"height:3.008em;\"></span><span class=\"mord\"><span class=\"mord text\"><span class=\"mord\">stable</span></span></span></span><span style=\"top:-1.53em;\"><span class=\"pstrut\" style=\"height:3.008em;\"></span><span class=\"mord\"><span class=\"mord text\"><span class=\"mord\">growth</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.91em;\"><span></span></span></span></span></span><span class=\"arraycolsep\" style=\"width:1em;\"></span><span class=\"col-align-l\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:2.41em;\"><span style=\"top:-4.41em;\"><span class=\"pstrut\" style=\"height:3.008em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">t</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">t</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">&lt;</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mord\">−</span><span class=\"mord mathnormal\" style=\"margin-right:0.03785em;\">δ</span><span class=\"mpunct\">,</span></span></span><span style=\"top:-2.97em;\"><span class=\"pstrut\" style=\"height:3.008em;\"></span><span class=\"mord\"><span class=\"mopen\">∣</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">t</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">t</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)∣</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≤</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03785em;\">δ</span><span class=\"mpunct\">,</span></span></span><span style=\"top:-1.53em;\"><span class=\"pstrut\" style=\"height:3.008em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">t</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">t</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">&gt;</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03785em;\">δ</span><span class=\"mpunct\">,</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.91em;\"><span></span></span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03785em;\">δ</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.854em;vertical-align:-0.1944em;\"></span><span class=\"mord\">0.1</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:1em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">i</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">∈</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.1461em;vertical-align:-0.247em;\"></span><span class=\"mord\"><span class=\"mord\">Ω</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8991em;\"><span style=\"top:-2.453em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">b</span></span></span><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\"><span class=\"mord mathrm mtight\">land</span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.247em;\"><span></span></span></span></span></span></span></span></span></span></span>","moran":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>I</mi><mo>=</mo><mfrac><mi>n</mi><msub><mi>S</mi><mn>0</mn></msub></mfrac><mfrac><mrow><munder><mo>∑</mo><mi>i</mi></munder><munder><mo>∑</mo><mi>j</mi></munder><msub><mi>w</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mtext> </mtext><mo stretchy=\"false\">(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><mover accent=\"true\"><mi>x</mi><mo>ˉ</mo></mover><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><msub><mi>x</mi><mi>j</mi></msub><mo>−</mo><mover accent=\"true\"><mi>x</mi><mo>ˉ</mo></mover><mo stretchy=\"false\">)</mo></mrow><mrow><munder><mo>∑</mo><mi>i</mi></munder><mo stretchy=\"false\">(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><mover accent=\"true\"><mi>x</mi><mo>ˉ</mo></mover><msup><mo stretchy=\"false\">)</mo><mn>2</mn></msup></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">I=\\frac{n}{S_0}\\frac{\\sum_i\\sum_j w_{ij}\\,(x_i-\\bar{x})(x_j-\\bar{x})}{\\sum_i (x_i-\\bar{x})^{2}}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07847em;\">I</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.5615em;vertical-align:-0.9857em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.1076em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">S</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0576em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">n</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.836em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.5758em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\"><span class=\"mop op-symbol small-op\" style=\"position:relative;top:0em;\">∑</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.162em;\"><span style=\"top:-2.4003em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2997em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord accent\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.5678em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\">x</span></span><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.2222em;\"><span class=\"mord\">ˉ</span></span></span></span></span></span></span><span class=\"mclose\"><span class=\"mclose\">)</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7401em;\"><span style=\"top:-2.989em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.8258em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\"><span class=\"mop op-symbol small-op\" style=\"position:relative;top:0em;\">∑</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.162em;\"><span style=\"top:-2.4003em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2997em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\"><span class=\"mop op-symbol small-op\" style=\"position:relative;top:0em;\">∑</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.162em;\"><span style=\"top:-2.4003em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.4358em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02691em;\">w</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.0269em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">ij</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord accent\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.5678em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\">x</span></span><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.2222em;\"><span class=\"mord\">ˉ</span></span></span></span></span></span></span><span class=\"mclose\">)</span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord accent\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.5678em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\">x</span></span><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.2222em;\"><span class=\"mord\">ˉ</span></span></span></span></span></span></span><span class=\"mclose\">)</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.9857em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","box":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>D</mi><mn>0</mn></msub><mo>=</mo><munder><mrow><mi>lim</mi><mo>⁡</mo></mrow><mrow><mi>ε</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><mi>log</mi><mo>⁡</mo><mi>N</mi><mo stretchy=\"false\">(</mo><mi>ε</mi><mo stretchy=\"false\">)</mo></mrow><mrow><mi>log</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mi mathvariant=\"normal\">/</mi><mi>ε</mi><mo stretchy=\"false\">)</mo></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">D_0=\\lim_{\\varepsilon\\to 0}\\frac{\\log N(\\varepsilon)}{\\log(1/\\varepsilon)}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.8333em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">D</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.363em;vertical-align:-0.936em;\"></span><span class=\"mop op-limits\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.6944em;\"><span style=\"top:-2.3829em;margin-left:0em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\">ε</span><span class=\"mrel mtight\">→</span><span class=\"mord mtight\">0</span></span></span></span><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span><span class=\"mop\">lim</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7171em;\"><span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.427em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\">lo<span style=\"margin-right:0.01389em;\">g</span></span><span class=\"mopen\">(</span><span class=\"mord\">1/</span><span class=\"mord mathnormal\">ε</span><span class=\"mclose\">)</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\">lo<span style=\"margin-right:0.01389em;\">g</span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.10903em;\">N</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">ε</span><span class=\"mclose\">)</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.936em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","formB2":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><mi>u</mi></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>t</mi></mrow></mfrac><mtext>  </mtext><mo>=</mo><mtext>  </mtext><mi>D</mi><mtext> </mtext><msup><mi mathvariant=\"normal\">∇</mi><mn>2</mn></msup><mi>u</mi><mtext>  </mtext><mo>+</mo><mtext>  </mtext><mi>r</mi><mtext> </mtext><mi>u</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mi>u</mi><mo stretchy=\"false\">)</mo><mtext>  </mtext><mo>−</mo><mtext>  </mtext><mi>β</mi><mtext> </mtext><mi mathvariant=\"normal\">∇</mi><mtext> ⁣</mtext><mo>⋅</mo><mtext> ⁣</mtext><mrow><mo fence=\"true\">(</mo><mi>u</mi><mtext> </mtext><mi mathvariant=\"normal\">∇</mi><mi>A</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo separator=\"true\">,</mo><mi>y</mi><mo stretchy=\"false\">)</mo><mo fence=\"true\">)</mo></mrow><mtext>  </mtext><mo>−</mo><mtext>  </mtext><mi>λ</mi><mtext> </mtext><mi>B</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo separator=\"true\">,</mo><mi>y</mi><mo stretchy=\"false\">)</mo><mi>u</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\partial u}{\\partial t} \\;=\\; D\\,\\nabla^{2} u \\;+\\; r\\,u(1-u) \\;-\\; \\beta\\,\\nabla\\!\\cdot\\!\\left(u\\,\\nabla A(x,y)\\right) \\;-\\; \\lambda\\,B(x,y)u</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:2.0574em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">t</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">u</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.9474em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">D</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord\">∇</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span><span class=\"mord mathnormal\">u</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mopen\">(</span><span class=\"mord\">1</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8889em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.05278em;\">β</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\">∇</span><span class=\"mspace\" style=\"margin-right:-0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">⋅</span><span class=\"mspace\" style=\"margin-right:-0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"minner\"><span class=\"mopen delimcenter\" style=\"top:0em;\">(</span><span class=\"mord mathnormal\">u</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\">∇</span><span class=\"mord mathnormal\">A</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">x</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span><span class=\"mclose\">)</span><span class=\"mclose delimcenter\" style=\"top:0em;\">)</span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">λ</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.05017em;\">B</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">x</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span><span class=\"mclose\">)</span><span class=\"mord mathnormal\">u</span></span></span></span></span>","drumA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msup><mi>r</mi><mn>2</mn></msup><msup><mi>R</mi><mrow><mo mathvariant=\"normal\">′</mo><mo mathvariant=\"normal\">′</mo></mrow></msup><mo>+</mo><mi>r</mi><msup><mi>R</mi><mo mathvariant=\"normal\" lspace=\"0em\" rspace=\"0em\">′</mo></msup><mo>+</mo><msup><mi>k</mi><mn>2</mn></msup><msup><mi>r</mi><mn>2</mn></msup><mi>R</mi><mo>=</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">r^2R&#x27;&#x27;+rR&#x27;+k^2r^2R=0</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.9474em;vertical-align:-0.0833em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8019em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">′′</span></span></span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8852em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8019em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">′</span></span></span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8641em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">0</span></span></span></span></span>","drumB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>w</mi><mi>n</mi></msub><mo>=</mo><mi>A</mi><msub><mi>J</mi><mn>0</mn></msub><mo stretchy=\"false\">(</mo><msub><mi>k</mi><mi>n</mi></msub><mi>r</mi><mo stretchy=\"false\">)</mo><mi>cos</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><msub><mi>ω</mi><mi>n</mi></msub><mi>t</mi><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">w_n=AJ_0(k_nr)\\cos(\\omega_nt)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.5806em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02691em;\">w</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0269em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">n</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">A</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.09618em;\">J</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0962em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">n</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">ω</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">n</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord mathnormal\">t</span><span class=\"mclose\">)</span></span></span></span></span>","drumC":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>J</mi><mn>0</mn></msub><mo stretchy=\"false\">(</mo><msub><mi>k</mi><mi>n</mi></msub><mi>a</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0</mn><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msub><mi>j</mi><mrow><mn>0</mn><mo separator=\"true\">,</mo><mn>1</mn></mrow></msub><mo>≈</mo><mn>2.405</mn></mrow><annotation encoding=\"application/x-tex\">J_0(k_na)=0,\\qquad j_{0,1}\\approx2.405</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.09618em;\">J</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0962em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">n</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord mathnormal\">a</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.9456em;vertical-align:-0.2861em;\"></span><span class=\"mord\">0</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05724em;\">j</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0572em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">0</span><span class=\"mpunct mtight\">,</span><span class=\"mord mtight\">1</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≈</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">2.405</span></span></span></span></span>","mobA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>ρ</mi><mo>=</mo><mi>R</mi><mo>+</mo><mi>v</mi><mi>cos</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mi>u</mi><mi mathvariant=\"normal\">/</mi><mn>2</mn><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">\\rho=R+v\\cos(u/2)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.625em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\">ρ</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.7667em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">u</span><span class=\"mord\">/2</span><span class=\"mclose\">)</span></span></span></span></span>","mobB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>x</mi><mo>=</mo><mi>ρ</mi><mi>cos</mi><mo>⁡</mo><mi>u</mi><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>y</mi><mo>=</mo><mi>ρ</mi><mi>sin</mi><mo>⁡</mo><mi>u</mi><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>z</mi><mo>=</mo><mi>v</mi><mi>sin</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mi>u</mi><mi mathvariant=\"normal\">/</mi><mn>2</mn><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">x=\\rho\\cos u,\\quad y=\\rho\\sin u,\\quad z=v\\sin(u/2)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.4306em;\"></span><span class=\"mord mathnormal\">x</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.625em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\">ρ</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:1em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8623em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\">ρ</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">sin</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:1em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.04398em;\">z</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">sin</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">u</span><span class=\"mord\">/2</span><span class=\"mclose\">)</span></span></span></span></span>","mobC":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>X</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mi>π</mi><mo separator=\"true\">,</mo><mi>v</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>X</mi><mo stretchy=\"false\">(</mo><mn>0</mn><mo separator=\"true\">,</mo><mo>−</mo><mi>v</mi><mo stretchy=\"false\">)</mo><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>χ</mi><mo>=</mo><mn>0</mn><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>b</mi><mo>=</mo><mn>1</mn></mrow><annotation encoding=\"application/x-tex\">X(2\\pi,v)=X(0,-v),\\qquad \\chi=0,\\quad b=1</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07847em;\">X</span><span class=\"mopen\">(</span><span class=\"mord\">2</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">π</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07847em;\">X</span><span class=\"mopen\">(</span><span class=\"mord\">0</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\">−</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mclose\">)</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">χ</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8889em;vertical-align:-0.1944em;\"></span><span class=\"mord\">0</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:1em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">b</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">1</span></span></span></span></span>","torA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>ρ</mi><mo>=</mo><mi>R</mi><mo>+</mo><mi>r</mi><mi>cos</mi><mo>⁡</mo><mi>v</mi><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>z</mi><mo>=</mo><mi>r</mi><mi>sin</mi><mo>⁡</mo><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\rho=R+r\\cos v,\\qquad z=r\\sin v</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.625em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\">ρ</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.7667em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.625em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.04398em;\">z</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6679em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">sin</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span></span></span></span></span>","torB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>K</mi><mo>=</mo><mfrac><mrow><mi>cos</mi><mo>⁡</mo><mi>v</mi></mrow><mrow><mi>r</mi><mo stretchy=\"false\">(</mo><mi>R</mi><mo>+</mo><mi>r</mi><mi>cos</mi><mo>⁡</mo><mi>v</mi><mo stretchy=\"false\">)</mo></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">K=\\frac{\\cos v}{r(R+r\\cos v)}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">K</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.0436em;vertical-align:-0.936em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.1076em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mclose\">)</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\">cos</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.936em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","torC":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>A</mi><mo>=</mo><mn>4</mn><msup><mi>π</mi><mn>2</mn></msup><mi>R</mi><mi>r</mi><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>V</mi><mo>=</mo><mn>2</mn><msup><mi>π</mi><mn>2</mn></msup><mi>R</mi><msup><mi>r</mi><mn>2</mn></msup></mrow><annotation encoding=\"application/x-tex\">A=4\\pi^2Rr,\\qquad V=2\\pi^2Rr^2</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord mathnormal\">A</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.0585em;vertical-align:-0.1944em;\"></span><span class=\"mord\">4</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">π</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.22222em;\">V</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8641em;\"></span><span class=\"mord\">2</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">π</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span></span></span></span>","jacA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>F</mi><mo>:</mo><msup><mi>R</mi><mi>n</mi></msup><mo>→</mo><msup><mi>R</mi><mi>m</mi></msup><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msub><mi>J</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><msub><mi>F</mi><mi>i</mi></msub></mrow><mrow><mi mathvariant=\"normal\">∂</mi><msub><mi>x</mi><mi>j</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">F:R^n\\to R^m,\\qquad J_{ij}=\\frac{\\partial F_i}{\\partial x_j}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.13889em;\">F</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">:</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.7144em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7144em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">n</span></span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">→</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.0005em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7144em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">m</span></span></span></span></span></span></span></span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.09618em;\">J</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.0962em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">ij</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.3435em;vertical-align:-0.9721em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.13889em;\">F</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.1389em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.9721em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","jacB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>det</mi><mo>⁡</mo><mi>J</mi><mtext>  </mtext><mo>≈</mo><mtext>  </mtext><mfrac><msup><mi>A</mi><mo mathvariant=\"normal\" lspace=\"0em\" rspace=\"0em\">′</mo></msup><mi>A</mi></mfrac></mrow><annotation encoding=\"application/x-tex\">\\det J\\;\\approx\\;\\frac{A&#x27;}{A}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6944em;\"></span><span class=\"mop\">det</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.09618em;\">J</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≈</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.1149em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.4289em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">A</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">A</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7519em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">′</span></span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","hesA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>H</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mfrac><mrow><msup><mi mathvariant=\"normal\">∂</mi><mn>2</mn></msup><mi>f</mi></mrow><mrow><mi mathvariant=\"normal\">∂</mi><msub><mi>x</mi><mi>i</mi></msub><mtext> </mtext><mi mathvariant=\"normal\">∂</mi><msub><mi>x</mi><mi>j</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">H_{ij}=\\frac{\\partial^2 f}{\\partial x_i\\,\\partial x_j}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.08125em;\">H</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.0813em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">ij</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.4632em;vertical-align:-0.9721em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.4911em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8141em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord mathnormal\" style=\"margin-right:0.10764em;\">f</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.9721em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","hesB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>H</mi><mi>f</mi></msub><mo>=</mo><msub><mi>J</mi><mrow><mi mathvariant=\"normal\">∇</mi><mi>f</mi></mrow></msub><mspace width=\"2em\"/><mo stretchy=\"false\">(</mo><mi>f</mi><mo>∈</mo><msup><mi>C</mi><mn>2</mn></msup><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">H_f=J_{\\nabla f}\\qquad(f\\in C^2)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.08125em;\">H</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3361em;\"><span style=\"top:-2.55em;margin-left:-0.0813em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.10764em;\">f</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.0361em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.09618em;\">J</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3361em;\"><span style=\"top:-2.55em;margin-left:-0.0962em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">∇</span><span class=\"mord mathnormal mtight\" style=\"margin-right:0.10764em;\">f</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.10764em;\">f</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">∈</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.1141em;vertical-align:-0.25em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">C</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mclose\">)</span></span></span></span></span>","minA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>H</mi><mo>=</mo><mfrac><mrow><msub><mi>k</mi><mn>1</mn></msub><mo>+</mo><msub><mi>k</mi><mn>2</mn></msub></mrow><mn>2</mn></mfrac><mo>=</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">H=\\frac{k_1+k_2}{2}=0</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.08125em;\">H</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.0574em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">2</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">0</span></span></span></span></span>","minB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>X</mi><mi>α</mi></msub><mo>=</mo><mi>C</mi><mi>cos</mi><mo>⁡</mo><mi>α</mi><mo>+</mo><mi>S</mi><mi>sin</mi><mo>⁡</mo><mi>α</mi><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mn>0</mn><mo>≤</mo><mi>α</mi><mo>≤</mo><mi>π</mi><mi mathvariant=\"normal\">/</mi><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">X_\\alpha=C\\cos\\alpha+S\\sin\\alpha,\\qquad 0\\le\\alpha\\le\\pi/2</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.8333em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.07847em;\">X</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0785em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.0037em;\">α</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.7667em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">C</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.0037em;\">α</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8778em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">S</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">sin</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.0037em;\">α</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\">0</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≤</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.7719em;vertical-align:-0.136em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.0037em;\">α</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≤</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">π</span><span class=\"mord\">/2</span></span></span></span></span>","minC":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>K</mi><mo>=</mo><msub><mi>k</mi><mn>1</mn></msub><msub><mi>k</mi><mn>2</mn></msub><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>K</mi><mo>≤</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">K=k_1k_2,\\qquad K\\le0</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">K</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8889em;vertical-align:-0.1944em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">K</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≤</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">0</span></span></span></span></span>"};
const META = {"eq-class":{"title":["Three-class target (δ = 0.1)","Üç sınıflı hedef (δ = 0.1)","Dreiklassen-Ziel (δ = 0.1)"],"src":"LUP-D-26-02193 · eq:class"},"eq-clip":{"title":["Normalisation to the unit interval","Birim aralığa normalizasyon","Normierung auf das Einheitsintervall"],"src":"LUP-D-26-02193 · eq:xu"},"eq-form-base":{"title":["Governing form — no potential fields","Ana form — potansiyel alan yok","Grundform — ohne Potenzialfelder"],"src":"LUP-D-26-02193 · \\eqFormBase"},"eq-form-a":{"title":["Governing form A — source and saturation","Ana form A — kaynak ve doygunlaşma","Grundform A — Quelle und Sättigung"],"src":"LUP-D-26-02193 · \\eqFormA"},"eq-form-b":{"title":["Governing form B — drift and advection","Ana form B — sürüklenme ve taşınım","Grundform B — Drift und Advektion"],"src":"LUP-D-26-02193 · \\eqFormB"},"eq-inv-residual":{"title":["Inverse step — residual and regressor","Ters adım — artık ve regresör","Inverser Schritt — Residuum und Regressor"],"src":"LUP-D-26-02193 · eq:inverse-residual"},"eq-inv-raw":{"title":["Raw potential field","Ham potansiyel alanı","Rohes Potenzialfeld"],"src":"LUP-D-26-02193 · eq:inverse-raw"},"eq-tikhonov":{"title":["Regularised objective","Düzenlileştirilmiş amaç işlevi","Regularisiertes Zielfunktional"],"src":"LUP-D-26-02193 · eq:tikhonov"},"eq-jacobi":{"title":["Jacobi sweep","Jacobi taraması","Jacobi-Sweep"],"src":"LUP-D-26-02193 · eq:inverse-jacobi"},"eq-forward":{"title":["Linearised forward evaluation","Doğrusallaştırılmış ileri değerlendirme","Linearisierte Vorwärtsauswertung"],"src":"LUP-D-26-02193 · forward evaluation"},"eq-bal-acc":{"title":["Balanced accuracy","Dengeli doğruluk","Balancierte Genauigkeit"],"src":"LUP-D-26-02193 · balanced accuracy, §scoring"},"eq-moran":{"title":["Moran's I","Moran I","Morans I"],"src":"LUP-D-26-02193 · residual Moran's I, §evaluation"},"eq-einstein":{"title":["Einstein field equations","Einstein alan denklemleri","Einstein-Feldgleichungen"],"src":"horizon-quantum-gravity-atlas · einsteinFieldEquations"},"eq-geodesic":{"title":["Geodesic equation","Jeodezik denklemi","Geodätengleichung"],"src":"horizon-quantum-gravity-atlas · geodesicEquation"},"eq-eh-action":{"title":["Einstein–Hilbert action","Einstein–Hilbert etkisi","Einstein–Hilbert-Wirkung"],"src":"horizon-quantum-gravity-atlas · einsteinHilbertAction"},"eq-schwarzschild":{"title":["Schwarzschild radius","Schwarzschild yarıçapı","Schwarzschild-Radius"],"src":"horizon-quantum-gravity-atlas · schwarzschildRadius"},"eq-hawking":{"title":["Hawking temperature","Hawking sıcaklığı","Hawking-Temperatur"],"src":"horizon-quantum-gravity-atlas · bh-hawking-temperature"},"eq-bh-entropy":{"title":["Bekenstein–Hawking entropy","Bekenstein–Hawking entropisi","Bekenstein–Hawking-Entropie"],"src":"horizon-quantum-gravity-atlas · bh-entropy-area-law"},"eq-planck-length":{"title":["Planck length","Planck uzunluğu","Planck-Länge"],"src":"horizon-quantum-gravity-atlas · planckLength"},"eq-ryu-takayanagi":{"title":["Ryu–Takayanagi formula","Ryu–Takayanagi formülü","Ryu–Takayanagi-Formel"],"src":"horizon-quantum-gravity-atlas · bh-ryu-takayanagi"}};
const done = () => html.classList.add("genesis-done");

const LANG = Math.max(0, ["en", "tr", "de"].indexOf(html.lang));
const L3 = (en, tr, de) => [en, tr, de][LANG];
const probe = document.createElement("canvas").getContext("webgl2");
const capable = !!(probe && probe.getExtension("EXT_color_buffer_float")) && !!window.HTMLDialogElement;

/* ---------------- the magic replay button ----------------
   Lives in the header next to the theme toggle on the three front pages.
   A press casts a burst of sparks and a wave of the current ground across
   the page, then the page reopens with the film in whatever theme is on. */
function replay(btn) {
  if (document.getElementById("genesis") || html.classList.contains("genesis-casting")) return;
  html.classList.add("genesis-casting");
  try { sessionStorage.removeItem("genesis-seen"); } catch (e) {}
  const r = btn ? btn.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
  const x = r.left + r.width / 2, y = r.top + r.height / 2, d = 2.1 * Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const warp = document.createElement("div"); warp.className = "genesis-warp";
  warp.style.cssText = `left:${x}px;top:${y}px;--d:${d}px`;
  const burst = document.createElement("div"); burst.className = "genesis-burst";
  burst.innerHTML = Array.from({ length: 14 }, (_, i) => `<i style="left:${x}px;top:${y}px;--a:${(i / 14 * 360 + Math.random() * 18).toFixed(1)}deg;--r:${(46 + Math.random() * 46).toFixed(0)}px;--s:${(.6 + Math.random() * .9).toFixed(2)}"></i>`).join("");
  document.body.append(warp, burst);
  if (btn) btn.classList.add("is-casting");
  requestAnimationFrame(() => requestAnimationFrame(() => warp.classList.add("go")));
  const url = new URL(location.href); url.hash = ""; url.searchParams.delete("genesis");
  const q = url.search ? url.search + "&genesis" : "?genesis";
  setTimeout(() => location.assign(url.pathname + q), still ? 40 : 760);
}
function mountMagic() {
  const host = document.querySelector(".nav-actions");
  if (!host || !capable || host.querySelector(".genesis-magic")) return;
  const label = L3("Replay the opening film", "Açılış filmini yeniden oynat", "Eröffnungsfilm erneut abspielen");
  const b = document.createElement("button");
  b.type = "button"; b.className = "icon-btn genesis-magic"; b.setAttribute("aria-label", label); b.title = label;
  b.innerHTML = `<span class="gm-halo" aria-hidden="true"></span><span class="gm-ring" aria-hidden="true"></span><i class="gm-orbit" aria-hidden="true"><b></b></i>
<svg viewBox="0 0 24 24" aria-hidden="true"><path class="gm-star" d="M12 3l1.85 5.65L19.5 10.5l-5.65 1.85L12 18l-1.85-5.65L4.5 10.5l5.65-1.85z"/><path class="gm-mini" d="M18.6 15.2l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6z"/><path class="gm-mini b" d="M5.4 15.6l.45 1.3 1.3.45-1.3.45-.45 1.3-.45-1.3-1.3-.45 1.3-.45z"/></svg>`;
  b.addEventListener("click", () => replay(b));
  host.insertBefore(b, host.querySelector(".theme-toggle"));
}
mountMagic();
/* #genesis typed into the address bar on the same page casts the same spell */
addEventListener("hashchange", () => { if (location.hash === "#genesis") replay(document.querySelector(".genesis-magic")); });

let seen = false;
try { seen = sessionStorage.getItem("genesis-seen") === "1"; } catch (e) {}
const force = PROTO || /[?&#]genesis\b/.test(location.href);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
/* autoplay respects reduced motion; a replay the reader asked for does not need to */
if ((seen && !force) || (reduced && !force) || !capable) { done(); return; }
if (force) {
  html.classList.add("genesis-force");
  try { const u = new URL(location.href); u.searchParams.delete("genesis"); if (u.hash === "#genesis") u.hash = ""; history.replaceState(history.state, "", u.pathname + u.search + u.hash); } catch (e) {}
}

const qs = new URLSearchParams(location.search);
const AT = parseFloat(qs.get("gxat"));

/* ---------------- timeline (s) ---------------- */
const T = {
  planck: 0, horizon: 2.2, einstein: 5.4, rt: 8.8, base: 11.8, drum: 14.8, minimal: 18.1, mobius: 19.9, torus: 21.7, jac: 23.6, hes: 26.9, cls: 30.6,
  fractal: 35.2, m0: 37.4, m1: 38.4, formb: 38.9, r1: 40.3, c0: 40.6, fly: 40.9, flip0: 41.9, spk0: 42.25, spk1: 42.95,
  sweep0: 43.15, sweep1: 43.95, end: 44.3
};

/* ---------------- easing & helpers ---------------- */
function bezier(x1, y1, x2, y2) {
  return x => {
    if (x <= 0) return 0; if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const it = 1 - t, cx = 3*x1*t*it*it + 3*x2*t*t*it + t*t*t - x;
      if (Math.abs(cx) < 1e-5) break;
      const dx = 3*x1*it*it + 6*(x2 - x1)*t*it + 3*(1 - x2)*t*t;
      t = Math.min(1, Math.max(0, t - cx / (dx || 1e-6)));
    }
    const it = 1 - t;
    return 3*y1*t*it*it + 3*y2*t*t*it + t*t*t;
  };
}
const sci = bezier(.16, 1, .3, 1), inout = bezier(.65, 0, .35, 1), meas = bezier(.33, 1, .68, 1), flight = bezier(.7, 0, .18, 1);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const span = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const up = (t, a, d) => inout(span(t, a, a + d)), down = (t, a, d) => 1 - inout(span(t, a, a + d));
function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rand = rng(1955);
const SUP = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
const sciFmt = (x, d = 2) => { if (!isFinite(x) || x === 0) return "0"; const e = Math.floor(Math.log10(Math.abs(x))); const m = x / 10 ** e; return `${m.toFixed(d)} × 10${String(e).split("").map(c => SUP[c]).join("")}`; };

/* ---------------- physical constants (CODATA 2018) ---------------- */
const HB = 1.054571817e-34, G = 6.6743e-11, C = 2.99792458e8, KB = 1.380649e-23, MSUN = 1.98847e30;
const LP = Math.sqrt(HB * G / C ** 3);
const TH = M => HB * C ** 3 / (8 * Math.PI * G * M * KB);
const RSm = M => 2 * G * M / C ** 2;
const SBH = M => 4 * Math.PI * RSm(M) ** 2 / (4 * LP * LP);
const massAt = t => 10 ** (1.3 * inout(span(t, T.horizon + .3, T.einstein - .2)));     /* 1 → 20 M☉ */

/* ---------------- DOM ---------------- */
const dlg = document.createElement("dialog");
dlg.id = "genesis";
dlg.setAttribute("aria-label", L3("Opening sequence", "Açılış sekansı", "Eröffnungssequenz"));
dlg.innerHTML = `
<div class="gx-stage">
  <canvas class="gx-gl"></canvas><canvas class="gx-fx"></canvas>
  <div class="gx-hud" aria-hidden="true">
    <i class="gx-mk a"></i><i class="gx-mk b"></i><i class="gx-mk c"></i><i class="gx-mk d"></i>
    <i class="gx-cross x"></i><i class="gx-cross y"></i>
    <div class="gx-tl"><b>MRS · Instrument 01</b><span class="gx-phase"></span></div>
    <div class="gx-tr"><span class="gx-clock"></span><span class="gx-scale"></span><span class="gx-honest"></span></div>
    <div class="gx-params"></div>
    <div class="gx-bl"></div>
    <div class="gx-coord"><span class="gx-lat"></span> · <span class="gx-lon"></span><small class="gx-coord-note"></small></div>
  </div>
</div>
<div class="gx-eq" aria-live="off"></div>
<canvas class="gx-top"></canvas>
<div class="gx-spark"></div>
<div class="gx-ctl">
  <div class="gx-theme" role="group" aria-label="${L3("Theme", "Tema", "Farbschema")}">${["light", "dark", "forge"].map(k => `<button type="button" data-t="${k}">${{ light: L3("Light", "Açık", "Hell"), dark: L3("Dark", "Koyu", "Dunkel"), forge: L3("Doomsday", "Doomsday", "Doomsday") }[k]}</button>`).join("")}</div>
  <button class="gx-skip" type="button">${L3("Skip intro", "Girişi geç", "Intro überspringen")}<kbd>esc</kbd></button>
</div>`;
const $ = s => dlg.querySelector(s);
const stage = $(".gx-stage"), cv = $(".gx-gl"), fx = $(".gx-fx"), top = $(".gx-top"), hud = $(".gx-hud"), eqbox = $(".gx-eq"), spark = $(".gx-spark"), skipBtn = $(".gx-skip");

/* ---------------- palette, read live from the site's own tokens ---------------- */
const pc = document.createElement("canvas").getContext("2d");
const rgbOf = s => { pc.fillStyle = "#000"; pc.fillStyle = s.trim() || "#000"; const v = pc.fillStyle; if (v[0] === "#") return [1, 3, 5].map(i => parseInt(v.slice(i, i + 2), 16)); return v.match(/[\d.]+/g).slice(0, 3).map(Number); };
let PAL;
function readPalette() {
  const cs = getComputedStyle(html), g = n => cs.getPropertyValue(n);
  const bg = rgbOf(g("--bg")), lum = (bg[0] * .2126 + bg[1] * .7152 + bg[2] * .0722) / 255;
  const paper = lum > .5 ? 1 : 0;
  const ink = rgbOf(g("--ink")), sig = rgbOf(g("--signal")), cyan = rgbOf(g("--cyan") || "#5fd8d4");
  const copper = rgbOf(g("--copper") || g("--signal"));
  PAL = {
    bg, ink, ink3: rgbOf(g("--ink-3")), a: sig, b: paper ? copper.map(v => v * .7) : copper.map((v, i) => lerp(v, [255, 205, 150][i], .5)),
    hot: paper ? ink : ink.map((v, i) => lerp(v, [255, 244, 226][i], .5)), cool: cyan, paper, glow: paper ? 0 : .8,
    css: { sig: g("--signal").trim(), ink: g("--ink").trim(), ink3: g("--ink-3").trim(), rule: g("--rule-strong").trim(), bg: g("--bg").trim(), cool: g("--cyan").trim() }
  };
}
readPalette();
new MutationObserver(readPalette).observe(html, { attributes: true, attributeFilter: ["data-theme", "class", "style"] });
const n3 = c => c.map(v => v / 255);
const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

/* ---------------- theme: switchable while the film plays ---------------- */
const THEMES = ["light", "dark", "forge"];
function setTheme(th) {
  const btn = document.querySelector(".theme-toggle");
  for (let i = 0; i < 3 && btn && html.getAttribute("data-theme") !== th; i++) btn.click();
  if (html.getAttribute("data-theme") !== th) {   /* fallback, same effect as the site's applyTheme */
    html.setAttribute("data-theme", th);
    try { localStorage.setItem("mrs-theme", th); } catch (e) {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", { light: "#f6f4ef", dark: "#07070a", forge: "#0b1f16" }[th]);
  }
}
function markTheme() { const cur = html.getAttribute("data-theme") || "dark"; dlg.querySelectorAll(".gx-theme [data-t]").forEach(b => { b.classList.toggle("cur", b.dataset.t === cur); b.setAttribute("aria-pressed", String(b.dataset.t === cur)); }); }
dlg.querySelectorAll(".gx-theme [data-t]").forEach(b => b.addEventListener("click", e => { e.stopPropagation(); setTheme(b.dataset.t); }));
dlg.addEventListener("keydown", e => { if ((e.key === "t" || e.key === "T") && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); e.stopPropagation(); const cur = html.getAttribute("data-theme") || "dark"; setTheme(THEMES[(THEMES.indexOf(cur) + 1) % 3]); } });
new MutationObserver(markTheme).observe(html, { attributes: true, attributeFilter: ["data-theme"] });
markTheme();

/* ---------------- open ---------------- */
document.body.appendChild(dlg);
dlg.addEventListener("cancel", e => { e.preventDefault(); skip(); });
skipBtn.addEventListener("click", skip);
dlg.addEventListener("wheel", skip, { passive: true });
dlg.addEventListener("touchmove", skip, { passive: true });
dlg.tabIndex = -1;
dlg.showModal();
dlg.focus();
html.classList.add("genesis-on");
$(".gx-honest").textContent = L3("equations verbatim from the formula sheet, the homepage chapters and standard definitions · synthetic fields labelled", "denklemler formül sayfasından, ana sayfa bölümlerinden ve standart tanımlardan aynen · sentetik alanlar belirtilmiştir", "Gleichungen wörtlich aus Formelblatt, Startseiten-Kapiteln und Standarddefinitionen · synthetische Felder gekennzeichnet");
done();

const VW = innerWidth, VH = innerHeight, ASPECT = VW / VH;
addEventListener("resize", () => { if (Math.abs(innerWidth - VW) > 40 || Math.abs(innerHeight - VH) > 40) skip(); });
const DPR = Math.min(devicePixelRatio || 1, 1.5), FDPR = Math.min(devicePixelRatio || 1, 2);
cv.width = Math.round(VW * DPR); cv.height = Math.round(VH * DPR);
for (const c of [fx, top]) { c.width = Math.round(VW * FDPR); c.height = Math.round(VH * FDPR); }
const g = fx.getContext("2d"); g.scale(FDPR, FDPR);
const gt = top.getContext("2d"); gt.scale(FDPR, FDPR);

/* ---------------- WebGL2 ---------------- */
const gl = cv.getContext("webgl2", { antialias: false, alpha: true, premultipliedAlpha: true });
gl.getExtension("EXT_color_buffer_float");
const FLIN = !!gl.getExtension("OES_texture_float_linear");
const EXT = 1.3;
const SH = 460, SW = Math.min(980, Math.round(SH * ASPECT)), SA = SW / SH;
const UH = 160, UW = Math.round(UH * SA);
const AH = 80, AW = Math.round(AH * SA);

function shader(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
function prog(vs, fs) {
  const p = gl.createProgram();
  gl.attachShader(p, shader(gl.VERTEX_SHADER, vs)); gl.attachShader(p, shader(gl.FRAGMENT_SHADER, fs));
  gl.bindAttribLocation(p, 0, "p"); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name.replace("[0]", "")] = gl.getUniformLocation(p, a.name); }
  return { p, u };
}
const J0GLSL = `float J0(float x){ float s = 0.; for (int i = 0; i < 16; i++) s += cos(x*sin((float(i) + .5)*.19634954)); return s/16.; }`;
const QUAD_VS = `#version 300 es
in vec2 p; out vec2 uv; void main(){ uv = p*.5+.5; gl_Position = vec4(p,0.,1.); }`;
/* Jacobian: F(P) = P + k G(P, t);  Hessian: f = flat min + sharp max + sharp min (a saddle between) */
const JHGLSL = `
vec2 Gm(vec2 P, float t){ return vec2(.17*sin(2.3*P.y + .6*t)*cos(1.5*P.x), .17*sin(2.0*P.x - .5*t)*cos(1.3*P.y)); }
mat2 dG(vec2 P, float t){
  float a = 2.3*P.y + .6*t, b = 2.0*P.x - .5*t;
  return mat2(-.17*1.5*sin(a)*sin(1.5*P.x), .17*2.0*cos(b)*cos(1.3*P.y),     /* column 0: ∂/∂x */
              .17*2.3*cos(a)*cos(1.5*P.x), -.17*1.3*sin(b)*sin(1.3*P.y));    /* column 1: ∂/∂y */
}
float detJ(vec2 P, float k, float t){ mat2 J = mat2(1.) + k*dG(P, t); return J[0][0]*J[1][1] - J[1][0]*J[0][1]; }
const vec3 HC1 = vec3(-.62, -.28, .25), HC2 = vec3(.48, -.22, .05), HC3 = vec3(.18, .42, .04);
const vec3 HA = vec3(-.35, .75, -.7);
float gss(vec2 P, vec3 c){ vec2 d = P - c.xy; return exp(-dot(d, d)/c.z); }
float fH(vec2 P){ return HA.x*gss(P, HC1) + HA.y*gss(P, HC2) + HA.z*gss(P, HC3); }
vec3 hessH(vec2 P){   /* (fxx, fxy, fyy) */
  vec3 H = vec3(0.);
  for (int i = 0; i < 3; i++) {
    vec3 c = i == 0 ? HC1 : (i == 1 ? HC2 : HC3); float A = i == 0 ? HA.x : (i == 1 ? HA.y : HA.z);
    vec2 d = P - c.xy; float g = A*exp(-dot(d, d)/c.z), s = c.z;
    H += g*vec3(4.*d.x*d.x/(s*s) - 2./s, 4.*d.x*d.y/(s*s), 4.*d.y*d.y/(s*s) - 2./s);
  }
  return H;
}`;
const COMMON = `
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
/* barrier field B(x,y): a river-like band east of the centre (synthetic) */
float Bf(vec2 uv, float sa){ vec2 q = (uv-.5)*vec2(sa,1.); float d = q.x - (.2 + .28*q.y); return exp(-d*d/.0009) * smoothstep(.46, .3, abs(q.y)); }`;

/* the urban manuscript's governing equation, explicit Euler on the unit square:
   ∂u/∂t = D∇²u + r u(1−u) + κ A(1−u) − β ∇·(u∇A) − λ B u */
const FORM_FS = `#version 300 es
precision highp float;
uniform sampler2D s, aT; uniform vec2 px; uniform float sa, D, R, kap, beta, lam; uniform vec4 seed;
in vec2 uv; out vec4 o;
${COMMON}
void main(){
  float u = texture(s, uv).x;
  float ue = texture(s, uv+vec2(px.x,0.)).x, uw = texture(s, uv-vec2(px.x,0.)).x, un = texture(s, uv+vec2(0.,px.y)).x, us = texture(s, uv-vec2(0.,px.y)).x;
  float A = texture(aT, uv).x;
  float ae = texture(aT, uv+vec2(px.x,0.)).x, aw = texture(aT, uv-vec2(px.x,0.)).x, an = texture(aT, uv+vec2(0.,px.y)).x, as_ = texture(aT, uv-vec2(0.,px.y)).x;
  float div = .25*((ue-uw)*(ae-aw) + (un-us)*(an-as_)) + u*(ae+aw+an+as_-4.*A);
  float As = A > .06 ? A : 0.;   /* synthetic A has compact support */
  float du = D*(ue+uw+un+us-4.*u) + R*u*(1.-u) + kap*As*(1.-u) - beta*div - lam*Bf(uv, sa)*u;
  u = clamp(u + du, 0., 1.);
  u = u < .002 ? 0. : u;          /* numerical floor */
  if (seed.w > 0. && length((uv-seed.xy)*vec2(sa,1.)) < seed.z) u = max(u, .95);
  o = vec4(u, 0., 0., 1.);
}`;

/* Gray–Scott street fabric, confined to the urbanised area u > ½ */
const GS_FS = `#version 300 es
precision highp float;
uniform sampler2D s; uniform vec2 px; uniform float sa; uniform vec3 wave; uniform float lanes[5];
in vec2 uv; out vec4 o;
${COMMON}
void main(){
  vec2 c = texture(s, uv).xy;
  vec2 l = -c
    + .2 *(texture(s,uv+vec2(px.x,0.)).xy + texture(s,uv-vec2(px.x,0.)).xy + texture(s,uv+vec2(0.,px.y)).xy + texture(s,uv-vec2(0.,px.y)).xy)
    + .05*(texture(s,uv+px).xy + texture(s,uv-px).xy + texture(s,uv+vec2(px.x,-px.y)).xy + texture(s,uv+vec2(-px.x,px.y)).xy);
  vec2 qd = (uv-.5)*vec2(sa,1.);
  float rr = length(qd), ang = atan(qd.y, qd.x), corr = 0., lane = 0.;
  for (int i = 0; i < 5; i++) {
    float d = abs(mod(ang - lanes[i] + 3.14159265, 6.2831853) - 3.14159265) * rr;
    corr = max(corr, exp(-d*d/.00025));
    lane = max(lane, exp(-d*d/.0011));
  }
  /* a dense coral core thins into replicating spots at the fringe */
  float k = smoothstep(.10, .42, rr);
  float F = mix(.0545, .0367, k), K = mix(.0620, .0649, k);
  float u = c.x, v = c.y, q = u*v*v;
  u += .78*l.x - q + F*(1.-u);
  v += .39*l.y + q - (F+K)*v;
  /* urban envelope: irregular core, five corridors, satellite towns; the countryside decays */
  float lobe = .27 + .05*sin(3.*ang + 1.3) + .035*sin(5.*ang + 4.1) + .02*sin(9.*ang + 2.);
  vec2 sc = qd*13.; vec2 si = floor(sc);
  float town = step(.86, hash(si + 19.)) * step(length(fract(sc) - .5 + (vec2(hash(si+1.), hash(si+2.)) - .5)*.3), .17 + .12*hash(si+5.));
  float inside = max(max(step(rr, lobe), step(.2, lane)*step(.12, rr)), town);
  v *= 1. - .05*(1. - inside);
  if (wave.z > 0. && rr < wave.x && rr > wave.x - wave.y) {
    vec2 cell = floor(uv/px), blk = floor(cell/8.);
    float dens = .1 + .9*exp(-rr*rr/.03) + .8*corr + .5*town;
    vec2 c0 = blk*8. + 4. + (vec2(hash(blk+3.1), hash(blk+7.7)) - .5)*4.;
    if (hash(blk) < dens && length(cell - c0) < 1.7) { u = .5; v = .5; }
  }
  o = vec4(clamp(u,0.,1.), clamp(v,0.,1.), 0., 1.);
}`;

const MESH_VS = `#version 300 es
precision highp float; precision highp sampler2D;
in vec2 p; uniform sampler2D s, uT, aT, kT; uniform mat4 mvp; uniform float sa, ext, hgt, wS, wUh, wT, wB, wK, wC, rs, TX, TY;
uniform float wD, DX, DY, Da, dtime, a1, a2, a3, a4, wJ, wH2, jk, jt, ht, JX, JY, HX, HY;
out vec2 uv; out vec3 wp; out float depth; out float vw; out float vin;
${JHGLSL}
${J0GLSL}
${COMMON}
float funnel(float r){ return (2.*sqrt(rs*max(r-rs,0.)) - .62)*.85; }
void main(){
  uv = p;
  vec2 P = vec2((p.x*2.-1.)*ext*sa, (p.y*2.-1.)*ext);
  float h = funnel(length(P))*wS + texture(uT, p).x*.16*wUh + texture(aT, p).x*.34*wT - Bf(p, sa)*.13*wB
          + smoothstep(.08,.38,texture(s, p).y)*hgt*wC;
  if (wK > 0.) {
    vec2 g1 = p*vec2(TX, TY), ci = floor(g1);
    bool split = hash(ci + 11.) > .55;
    vec2 gs = split ? g1*2. : g1, cell = floor(gs), f = fract(gs);
    vec4 k = texture(kT, (cell + .5)/(split ? vec2(TX, TY)*2. : vec2(TX, TY)));
    float hc = hash(cell + (split ? 71. : 13.));
    float lot = step(.1, f.x)*step(f.x, .9)*step(.1, f.y)*step(f.y, .9);
    float H = k.w*(.04 + .34*pow(hc, 2.6));                         /* u(t₁) with seeded variation */
    float tier = step(.32, f.x)*step(f.x, .68)*step(.32, f.y)*step(f.y, .68)*step(.55, hc);
    H += tier*H*.55;
    H = k.x < .25 ? -.045 : H;
    h += H*lot*k.y*wK;
  }
  vw = 0.; vin = 0.;
  if (wD > 0.) {
    vec2 tc = (floor(p*vec2(DX, DY)) + .5)/vec2(DX, DY);
    vec2 Pc = vec2((tc.x*2.-1.)*ext*sa, (tc.y*2.-1.)*ext);
    float r = length(Pc)/Da;
    if (r < 1.) {
      vin = 1.;
      vw = (a1*J0(2.4048*r)*cos(2.4048*.9*dtime) + a2*J0(5.5201*r)*cos(5.5201*.9*dtime + 1.3) + a3*J0(8.6537*r)*cos(8.6537*.9*dtime + 2.6) + a4*J0(11.7915*r)*cos(11.7915*.9*dtime + 3.9)) / max(.6*(a1 + a2 + a3 + a4), 1.);
      h += vw*.3*wD + .02*wD;
    }
  }
  vec2 Pm = P;
  if (wJ > 0.) {
    /* the grid is carried by F; each tile also rides a small travelling ripple */
    vec2 tc = (floor(p*vec2(JX, JY)) + .5)/vec2(JX, JY), Pc = vec2((tc.x*2.-1.)*ext*sa, (tc.y*2.-1.)*ext);
    Pm = P + wJ*jk*Gm(P, jt);
    h += wJ*(.035*sin(length(Pc)*9. - jt*2.4) + .02)*smoothstep(0., .3, jk);
  }
  if (wH2 > 0.) {
    /* the Hessian landscape rises tile by tile in a wave from the centre */
    vec2 tc = (floor(p*vec2(HX, HY)) + .5)/vec2(HX, HY), Pc = vec2((tc.x*2.-1.)*ext*sa, (tc.y*2.-1.)*ext);
    float rise = clamp((ht - length(Pc)*1.1)/.7, 0., 1.); rise = rise*rise*(3. - 2.*rise);
    h += (fH(Pc)*.42 + .015)*wH2*rise;
  }
  wp = vec3(Pm.x, h, Pm.y);
  gl_Position = mvp*vec4(wp, 1.);
  depth = gl_Position.w;
}`;

const MESH_FS = `#version 300 es
precision highp float; precision highp sampler2D;
uniform sampler2D s, uT, aT, kT; uniform float sa, tilt, grid, gridN, paper, time, hgt;
uniform float wP, wS, wR, wU, wT, wB, wK, wC, pr, rs, Rd, TX, TY, sweep, wD, DX, DY, Da, wJ, wH2, jk, jt, JX, JY, HX, HY, ext;
uniform vec3 bg, ink, ca, cb, hot, cool;
in vec2 uv; in vec3 wp; in float depth; in float vw; in float vin; out vec4 o;
${COMMON}
${JHGLSL}
float iso(float v, float L, float w){ return 1. - smoothstep(0., w, abs(v - L) / max(fwidth(v), 1e-4)); }
float bands(float f, float w){ return 1. - smoothstep(0., w, abs(fract(f) - .5) / max(fwidth(f), 1e-4)); }
float atanh_(float x){ return .5*log((1.+x)/(1.-x)); }
void main(){
  vec3 Ld = normalize(vec3(-.55,.62,-.55));
  vec3 n = normalize(cross(dFdx(wp), dFdy(wp))); if (n.y < 0.) n = -n;
  float lam = clamp(dot(n, Ld), 0., 1.);
  float shade = mix(1., .3 + 1.*lam, tilt);
  vec2 P = wp.xz; float r = length(P);
  vec3 em = vec3(0.); float inkA = 0.;
  /* Planck lattice: a foam of cells around the seed */
  if (wP > 0.) {
    float f = sin(P.x*95. + time*.6)*sin(P.y*95. - time*.5);
    float env = exp(-r*r/(pr*pr));
    float l = bands(f*1.4 + 2., .9)*env;
    em += mix(ca, hot, env)*l*.75*wP + ca*.05*env*wP; inkA += l*.7*wP;
  }
  /* potential well on the Schwarzschild sheet */
  if (wS > 0.) {
    float sS = rs/(r + .03), I = min(sS, 1.)*.6, l = bands(sS*6., .9), gA = .3 + .7*min(I*1.5, 1.);
    em += (ca*.09*I + mix(ca, hot, I)*l*gA)*wS*shade; inkA += (.08*I + .75*l*gA)*wS;
  }
  /* Poincaré disk: rings of equal hyperbolic distance and radial geodesics */
  if (wR > 0.) {
    float q = r/Rd;
    if (q < 1.) {
      float rho = 2.*atanh_(min(q, .995));
      float l = bands(rho*2.2 + .5, .9)*(1. - smoothstep(.97, 1., q));
      float sp = bands(atan(P.y, P.x)*12./6.2831853 + .5, .9)*.55*smoothstep(.05, .25, q);
      em += (ca*(.012 + .025*q) + mix(ca, hot, .3)*(l*.5 + sp*.28))*wR; inkA += (l*.6 + sp*.3)*wR;
    }
    float edge = 1. - smoothstep(0., 1.6, abs(r - Rd)/max(fwidth(r), 1e-4));
    em += hot*edge*.6*wR; inkA += edge*wR;
  }
  /* the development potential A: a lit landscape drawn in ridge-lines; the Jacobi sweep crosses it */
  if (wT > 0.) {
    float A = texture(aT, uv).x;
    float rl = bands(P.y*30. + .5, .8);
    float hyp = smoothstep(.04, 1., A);
    vec3 land = mix(cb*.6, hot, hyp);
    float sw = sweep >= 0. ? exp(-pow((uv.x - sweep)*36., 2.)) : 0.;
    em += (ca*.03*shade + land*rl*(.14 + .8*hyp)*(.45 + .75*lam) + mix(ca, hot, .5)*sw*.6*(.35 + lam))*wT;
    inkA += (.04 + .7*rl*(.25 + .75*hyp) + .5*sw)*wT;
  }
  /* the density u of the governing form: engraved alone, glowing settlements on the landscape */
  if (wU > 0.) {
    float u = texture(uT, uv).x;
    float l = bands(u*6., .9)*step(.015, u), front = iso(u, .5, 1.3);
    em += (ca*(.045 + .2*wT)*u*shade + mix(ca, hot, u)*l*.75*(1. - .55*wT) + hot*front*.95*wT)*wU;
    inkA += (.08*u + .7*l*(1. - .5*wT) + .7*front*wT)*wU;
  }
  /* the barrier B, carved into the landscape as a valley */
  if (wB > 0.) {
    float B = Bf(uv, sa);
    em += cool*(B*.18*(.35 + lam) + bands(B*4., .9)*step(.06, B)*.28)*wB; inkA += B*.35*wB;
  }
  /* the circular membrane: hundreds of columns carrying w = Σ Aₙ J₀(kₙr) cos(ωₙt) */
  if (wD > 0.) {
    vec2 g2 = uv*vec2(DX, DY), f = fract(g2);
    float tile = smoothstep(0., .14, f.x)*smoothstep(1., .86, f.x)*smoothstep(0., .14, f.y)*smoothstep(1., .86, f.y);
    float a = abs(vw), node = 1. - smoothstep(.02, .09, a);
    vec3 cc = vw > 0. ? mix(ca, hot, smoothstep(.25, .9, a)) : mix(cool*.7, cool, smoothstep(.25, .9, a));
    float lit = .3 + .95*lam;
    em += (cc*(.1 + .6*a)*lit*tile*(1. - .85*node) + ink*.05*node*tile + cc*.06*(1. - tile)*a)*vin*wD;
    inkA += ((.12 + .6*a)*tile*(1. - .7*node) + .1)*vin*wD;
    float rim = 1. - smoothstep(0., 1.6, abs(length(P) - Da)/max(fwidth(length(P)), 1e-4));
    em += hot*rim*.5*wD; inkA += rim*.6*wD;
  }
  /* the Jacobian: tiles of the source grid, carried by F, coloured by det J (stretch ember, squeeze cool) */
  if (wJ > 0.) {
    vec2 g2 = uv*vec2(JX, JY), f = fract(g2), tc = (floor(g2) + .5)/vec2(JX, JY);
    vec2 Pc = vec2((tc.x*2.-1.)*ext*sa, (tc.y*2.-1.)*ext);
    float tile = smoothstep(0., .1, f.x)*smoothstep(1., .9, f.x)*smoothstep(0., .1, f.y)*smoothstep(1., .9, f.y);
    float e = clamp((detJ(Pc, jk, jt) - 1.)*2.4, -1., 1.);
    vec3 cc = e > 0. ? mix(ink*.45, ca, e) : mix(ink*.45, cool, -e);
    em += (cc*(.05 + .3*abs(e))*(.4 + .75*lam)*tile + mix(ca, hot, .55)*(1. - tile)*(.2 + .25*abs(e)))*wJ;
    inkA += ((.18 + .45*abs(e))*tile + .5*(1. - tile))*wJ;
  }
  /* the Hessian: a landscape of tiles; colour is the curvature class (bowl cool, cap ember, saddle white-hot) */
  if (wH2 > 0.) {
    vec2 g2 = uv*vec2(HX, HY), f = fract(g2), tc = (floor(g2) + .5)/vec2(HX, HY);
    vec2 Pc = vec2((tc.x*2.-1.)*ext*sa, (tc.y*2.-1.)*ext);
    float tile = smoothstep(0., .1, f.x)*smoothstep(1., .9, f.x)*smoothstep(0., .1, f.y)*smoothstep(1., .9, f.y);
    vec3 H = hessH(Pc); float tr = H.x + H.z, dt = H.x*H.z - H.y*H.y;
    float disc = sqrt(max(tr*tr*.25 - dt, 0.)), l1 = tr*.5 - disc, l2 = tr*.5 + disc;
    float mag = clamp(sqrt(max(abs(l1), abs(l2)))/5.5, 0., 1.);
    vec3 cc = dt < 0. ? mix(ink*.3, hot, .35 + .65*mag) : (tr > 0. ? mix(ink*.25, cool, .3 + .7*mag) : mix(ink*.25, ca, .3 + .7*mag));
    float cont = bands(fH(wp.xz)*16. + .5, .9)*smoothstep(.01, .08, abs(fH(wp.xz)));
    float lit = smoothstep(.03, .35, mag);
    em += (cc*(.025 + .55*mag*lit)*(.35 + .9*lam)*tile + mix(ca, hot, .5)*(1. - tile)*.05 + hot*cont*.24)*wH2;
    inkA += ((.12 + .55*mag*lit)*tile + .3*cont + .12*(1. - tile))*wH2;
  }
  /* three classes of change, built as a city: roofs carry the class, windows burn in its colour */
  if (wK > 0.) {
    vec2 g1 = uv*vec2(TX, TY), ci = floor(g1);
    bool split = hash(ci + 11.) > .55;
    vec2 gs = split ? g1*2. : g1, cell = floor(gs);
    vec4 kq = texture(kT, (cell + .5)/(split ? vec2(TX, TY)*2. : vec2(TX, TY)));
    vec3 cq = kq.x < .25 ? cool : (kq.x > .75 ? mix(ca, hot, .25) : mix(cb, ink, .3)*.75);
    float wall = 1. - smoothstep(.35, .6, n.y), roof = smoothstep(.75, .95, n.y)*step(.004, wp.y);
    float along = abs(n.x) > abs(n.z) ? P.y : P.x;
    vec2 wg = vec2(along*95., wp.y*85.), wf = fract(wg);
    float win = step(.3, wf.x)*step(wf.x, .7)*step(.32, wf.y)*step(wf.y, .72)*step(.68, hash(floor(wg) + cell*7.13));
    em += (cq*win*wall*.55 + cq*roof*(.16 + .45*lam) + cq*wall*(.03 + .05*lam))*kq.y*wK;
    inkA += (win*wall*.7 + roof*.45 + .1)*kq.y*wK;
  }
  if (false) {
    vec2 g2 = uv*vec2(TX, TY), f = fract(g2);
    vec4 k = texture(kT, (floor(g2) + .5)/vec2(TX, TY));
    float tile = smoothstep(0., .12, f.x)*smoothstep(1., .88, f.x)*smoothstep(0., .12, f.y)*smoothstep(1., .88, f.y);
    bool act = k.x < .25 || k.x > .75;
    vec3 cc = k.x < .25 ? cool : (k.x > .75 ? mix(ca, hot, .25) : ink*.5);
    float a_ = act ? 1. : .16;
    em += cc*(a_*.4*(.25 + .95*lam)*tile + .08*a_*(1. - tile))*k.y*wK;
    inkA += (a_*.65*tile + .15)*k.y*wK;
  }
  /* street fabric */
  if (wC > 0.) {
    float v = texture(s, uv).y, Ic = smoothstep(.08, .36, v);
    float l1 = iso(v, .10, .9), l2 = iso(v, .18, .9), l3 = iso(v, .26, 1.), core = smoothstep(.31, .37, v);
    vec3 emC = ca*.05*Ic*shade + ca*.42*l1 + mix(ca, cb, .5)*.6*l2 + hot*.7*l3 + hot*.28*core*shade;
    em += emC*mix(1., .7 + .5*lam, tilt)*wC; inkA += clamp(.10*Ic + .35*l1 + .6*l2 + .9*l3 + .5*core, 0., 1.)*wC;
  }
  float mx = max(max(em.r, em.g), max(em.b, 1e-3));
  vec3 inkCol = mix(ink, em/mx*.55, .6);
  vec3 c = mix(bg + em, mix(bg, inkCol, clamp(inkA*1.7, 0., .95)), paper);
  vec2 gg = abs(fract(wp.xz*gridN - .5) - .5) / fwidth(wp.xz*gridN);
  float grl = (1. - min(min(gg.x, gg.y), 1.))*grid*(1. + 1.6*wS*exp(-r*r/.06));
  c = mix(c, mix(bg + ink*.55, ink, paper), grl);
  float fog = smoothstep(3., 5.6, depth)*tilt;
  vec2 e = smoothstep(0., .07, uv)*smoothstep(1., .93, uv);
  o = vec4(mix(bg, c, e.x*e.y*(1. - fog*.92)), 1.);
}`;

/* the minimal-surface lattice: X_α = C cos α + S sin α, catenoid (α = π/2) → helicoid (α = 0) */
const SURF_VS = `#version 300 es
precision highp float;
in vec2 p; uniform mat4 mvp; uniform float alpha, m1, m2, spin, lift, grow;
out vec2 par; out vec3 wp; out float csgn; out float edge; out float depth;
vec3 rotX(vec3 w, float a){ float c = cos(a), s = sin(a); return vec3(w.x, c*w.y - s*w.z, s*w.y + c*w.z); }
void main(){
  /* minimal: X_α = C cos α + S sin α */
  float u0 = (p.x*2. - 1.)*3.14159265, v0 = (p.y*2. - 1.)*1.45, ca_ = cos(alpha), sa_ = sin(alpha);
  vec3 Xm = vec3(ca_*sinh(v0)*sin(u0) + sa_*cosh(v0)*cos(u0), -ca_*sinh(v0)*cos(u0) + sa_*cosh(v0)*sin(u0), u0*ca_ + v0*sa_);
  vec3 Pm = vec3(Xm.x, Xm.z, Xm.y)*.19;
  float cm = 2.*pow(1./pow(cosh(v0), 4.), .55) - 1.;
  /* Möbius: ρ = R + v cos(u/2), z = v sin(u/2), R = 1, w = .45 */
  float u = p.x*6.2831853, v = (p.y*2. - 1.)*.45, rho = 1. + v*cos(u*.5);
  vec3 Pb = rotX(vec3(rho*cos(u), v*sin(u*.5), rho*sin(u))*.52, .35);
  float cb_ = clamp(sin(u*.5)*v/.45*1.4, -1., 1.);
  /* torus: ρ = R + r cos v, z = r sin v, R = 1, r = .42 */
  float vt = (p.y*2. - 1.)*3.14159265, rt = 1. + .42*cos(vt);
  vec3 Pt = rotX(vec3(rt*cos(u), .42*sin(vt), rt*sin(u))*.46, .62);
  float Kt = cos(vt)/(.42*(1. + .42*cos(vt)));
  float ct = Kt > 0. ? clamp(Kt/1.677, 0., 1.) : -clamp(-Kt/4.105, 0., 1.);
  vec3 w = mix(mix(Pm, Pb, m1), Pt, m2)*grow;
  float c = cos(spin), s = sin(spin); w.xz = vec2(c*w.x - s*w.z, s*w.x + c*w.z);
  w.y += lift;
  csgn = mix(mix(cm, cb_, m1), ct, m2);
  edge = smoothstep(.94, 1., abs(p.y*2. - 1.))*(1. - m2);
  par = p; wp = w;
  gl_Position = mvp*vec4(w, 1.); depth = gl_Position.w;
}`;
const SURF_FS = `#version 300 es
precision highp float;
uniform vec3 bg, ink, ca, hot, cool; uniform float paper, fade;
in vec2 par; in vec3 wp; in float csgn; in float edge; in float depth; out vec4 o;
void main(){
  vec2 f = fract(vec2(par.x*64., par.y*24.));
  if (edge < .5 && (f.x < .1 || f.x > .9 || f.y < .13 || f.y > .87)) discard;
  vec3 n = normalize(cross(dFdx(wp), dFdy(wp)));
  float lam = abs(dot(n, normalize(vec3(-.5, .75, -.4)))), spec = pow(lam, 18.);
  float zero = 1. - smoothstep(.0, .12, abs(csgn));
  vec3 col = csgn > 0. ? mix(ca*.8, ca, csgn) : mix(cool*.7, cool, -csgn);
  col = mix(col, hot, zero*.45);
  vec3 lit = col*(.14 + .7*lam) + hot*spec*.45 + hot*edge*.8;
  vec3 c = mix(bg + lit*fade, mix(bg, mix(ink, ca, max(csgn, 0.)*.75), (.3 + .6*lam)*fade), paper);
  o = vec4(c, 1.);
}`;
/* the hand-off: the frame breaks into tiles that turn over in a wave from the city's centre */
const TILE_VS = `#version 300 es
precision highp float;
in vec2 p; uniform vec2 grid, view, origin; uniform float prog, dur, spread;
out vec2 uv; out float face; out float glint; out float alpha;
void main(){
  int id = gl_InstanceID; float cx = float(id % int(grid.x)), cy = float(id / int(grid.x));
  vec2 size = view/grid, c = (vec2(cx, cy) + .5)*size;
  float d = length(c - origin)/length(view);
  float k = clamp((prog - d*spread)/dur, 0., 1.), e = k*k*(3. - 2.*k);
  float ang = e*3.14159265;
  vec2 lp = (p*.5)*size*mix(1., .94, smoothstep(0., .15, e));
  vec2 dir = normalize(c - origin + vec2(1e-3, 0.)), ax = vec2(-dir.y, dir.x);
  float a = dot(lp, ax), b = dot(lp, dir);
  vec3 q = vec3(ax*a + dir*b*cos(ang), b*sin(ang));
  float sc = 1100./(1100. - q.z);
  vec2 sp = c + q.xy*sc*(1. - .12*e);
  uv = (c + p*.5*size)/view; uv.y = 1. - uv.y;
  face = cos(ang); glint = pow(1. - abs(cos(ang)), 5.); alpha = 1. - smoothstep(.5, 1., e);
  gl_Position = vec4(sp.x/view.x*2. - 1., 1. - sp.y/view.y*2., 0., 1.);
}`;
const TILE_FS = `#version 300 es
precision highp float;
uniform sampler2D s; uniform vec3 sig, bg;
in vec2 uv; in float face; in float glint; in float alpha; out vec4 o;
void main(){
  vec3 c = face > 0. ? texture(s, uv).rgb : mix(bg, sig, .22);
  c += sig*glint*1.1;
  float a = alpha*(face > 0. ? 1. : .55);
  o = vec4(c*a, a);
}`;

const DOWN_FS = `#version 300 es
precision highp float; uniform sampler2D s; uniform vec3 bg; in vec2 uv; out vec4 o;
void main(){ o = vec4(max(texture(s, uv).rgb - bg, 0.), 1.); }`;
const BLUR_FS = `#version 300 es
precision highp float; uniform sampler2D s; uniform vec2 dir; in vec2 uv; out vec4 o;
void main(){ vec3 c = texture(s, uv).rgb*.227 + (texture(s, uv+dir*1.385).rgb + texture(s, uv-dir*1.385).rgb)*.316 + (texture(s, uv+dir*3.231).rgb + texture(s, uv-dir*3.231).rgb)*.07; o = vec4(c, 1.); }`;
const COMP_FS = `#version 300 es
precision highp float;
uniform sampler2D s, b1, b2; uniform vec3 bg; uniform float glow, time, paper;
in vec2 uv; out vec4 o;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + time)*43758.5453); }
void main(){
  vec3 c = texture(s, uv).rgb + (texture(b1, uv).rgb*.9 + texture(b2, uv).rgb*1.1)*glow;
  vec2 q = uv - .5;
  c = mix(c, bg, smoothstep(.3, .95, length(q*vec2(1.,.8)))*(1. - paper)*.7);
  c += (h(gl_FragCoord.xy) - .5)*mix(.028, .02, paper);
  o = vec4(c, 1.);
}`;

const PR = { form: prog(QUAD_VS, FORM_FS), gs: prog(QUAD_VS, GS_FS), mesh: prog(MESH_VS, MESH_FS), surf: prog(SURF_VS, SURF_FS), tile: prog(TILE_VS, TILE_FS), down: prog(QUAD_VS, DOWN_FS), blur: prog(QUAD_VS, BLUR_FS), comp: prog(QUAD_VS, COMP_FS) };

const quad = gl.createVertexArray(); gl.bindVertexArray(quad);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
const mesh = gl.createVertexArray(); gl.bindVertexArray(mesh);
const verts = new Float32Array(SW * SH * 2);
for (let j = 0, k = 0; j < SH; j++) for (let i = 0; i < SW; i++) { verts[k++] = i / (SW - 1); verts[k++] = j / (SH - 1); }
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
const idx = new Uint32Array((SW - 1) * (SH - 1) * 6);
for (let j = 0, k = 0; j < SH - 1; j++) for (let i = 0; i < SW - 1; i++) { const a = j * SW + i, b = a + 1, c = a + SW, d = c + 1; idx[k++] = a; idx[k++] = c; idx[k++] = b; idx[k++] = b; idx[k++] = c; idx[k++] = d; }
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
const SU = 260, SV = 96;
const surf = gl.createVertexArray(); gl.bindVertexArray(surf);
const sv = new Float32Array(SU * SV * 2); for (let j = 0, k = 0; j < SV; j++) for (let i = 0; i < SU; i++) { sv[k++] = i / (SU - 1); sv[k++] = j / (SV - 1); }
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, sv, gl.STATIC_DRAW);
gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
const sidx = new Uint32Array((SU - 1) * (SV - 1) * 6);
for (let j = 0, k = 0; j < SV - 1; j++) for (let i = 0; i < SU - 1; i++) { const a = j * SU + i, b = a + 1, c = a + SU, d = c + 1; sidx[k++] = a; sidx[k++] = c; sidx[k++] = b; sidx[k++] = b; sidx[k++] = c; sidx[k++] = d; }
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, sidx, gl.STATIC_DRAW);
gl.bindVertexArray(null);

function tex(w, h, internal, format, type, data, filter) {
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, format, type, data || null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
}
function target(w, h, internal, format, type, data, filter = gl.LINEAR) {
  const t = tex(w, h, internal, format, type, data, filter);
  const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
  return { tex: t, fb, w, h };
}
const FF = FLIN ? gl.LINEAR : gl.NEAREST;
const gsInit = new Float32Array(SW * SH * 4); for (let i = 0; i < SW * SH; i++) { gsInit[i * 4] = 1; gsInit[i * 4 + 3] = 1; }
let gs = [target(SW, SH, gl.RGBA32F, gl.RGBA, gl.FLOAT, gsInit, FF), target(SW, SH, gl.RGBA32F, gl.RGBA, gl.FLOAT, gsInit, FF)];
let us = [target(UW, UH, gl.RGBA32F, gl.RGBA, gl.FLOAT, null, FF), target(UW, UH, gl.RGBA32F, gl.RGBA, gl.FLOAT, null, FF)];
const aTex = tex(AW, AH, gl.R16F, gl.RED, gl.FLOAT, new Float32Array(AW * AH), gl.LINEAR);
const kTex = tex(UW, UH, gl.RGBA16F, gl.RGBA, gl.FLOAT, new Float32Array(UW * UH * 4), gl.LINEAR);
const TX = 44, TY = Math.round(44 / SA);
const LANES = Array.from({ length: 5 }, (_, i) => i * 1.2566 + (rand() - .5) * .7);
let SWEEP = -1;
const JXN = 66, JYN = Math.round(66 / SA), HXN = 72, HYN = Math.round(72 / SA);
const jacK = t => .9 * inout(span(t, T.jac + .3, T.jac + 1.7));
const Gm = (x, y, t) => [.17 * Math.sin(2.3 * y + .6 * t) * Math.cos(1.5 * x), .17 * Math.sin(2.0 * x - .5 * t) * Math.cos(1.3 * y)];
const Fmap = (x, y, k, t) => { const g = Gm(x, y, t); return [x + k * g[0], y + k * g[1]]; };
const Jm = (x, y, k, t) => { const a = 2.3 * y + .6 * t, b = 2.0 * x - .5 * t;
  return [1 - k * .17 * 1.5 * Math.sin(a) * Math.sin(1.5 * x), k * .17 * 2.3 * Math.cos(a) * Math.cos(1.5 * x),
          k * .17 * 2.0 * Math.cos(b) * Math.cos(1.3 * y), 1 - k * .17 * 1.3 * Math.sin(b) * Math.sin(1.3 * y)]; };   /* [J11, J12, J21, J22] */
const HCJ = [[-.62, -.28, .25, -.35], [.48, -.22, .05, .75], [.18, .42, .04, -.7]];
const fHj = (x, y) => HCJ.reduce((v, [cx, cy, w, A]) => v + A * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / w), 0);
const gradH = (x, y) => HCJ.reduce((g, [cx, cy, w, A]) => { const e = A * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / w); return [g[0] - 2 * (x - cx) / w * e, g[1] - 2 * (y - cy) / w * e]; }, [0, 0]);
const hessHj = (x, y) => HCJ.reduce((H, [cx, cy, w, A]) => { const dx = x - cx, dy = y - cy, e = A * Math.exp(-(dx * dx + dy * dy) / w); return [H[0] + e * (4 * dx * dx / (w * w) - 2 / w), H[1] + e * 4 * dx * dy / (w * w), H[2] + e * (4 * dy * dy / (w * w) - 2 / w)]; }, [0, 0, 0]);
function eig2([a, b, c]) {
  const tr = a + c, d = Math.sqrt(Math.max(tr * tr / 4 - (a * c - b * b), 0)), l1 = tr / 2 - d, l2 = tr / 2 + d;
  const vec = l => { const v = Math.abs(b) > 1e-9 ? [l - c, b] : (Math.abs(a - l) < Math.abs(c - l) ? [1, 0] : [0, 1]); const n = Math.hypot(v[0], v[1]) || 1; return [v[0] / n, v[1] / n]; };
  return [l1, l2, vec(l1), vec(l2)];
}
/* the Jacobian probe: a small cell at p0, its exact image under F and its linear image J·cell */
const JP = [-.3, .14], JS = .09;
function jacProbe(t) {
  const k = jacK(t), tt = t - T.jac, edge = [];
  for (let side = 0; side < 4; side++) for (let i = 0; i < 12; i++) {
    const u = i / 12, d = [[-1 + 2 * u, -1], [1, -1 + 2 * u], [1 - 2 * u, 1], [-1, 1 - 2 * u]][side];
    edge.push(Fmap(JP[0] + d[0] * JS / 2, JP[1] + d[1] * JS / 2, k, tt));
  }
  let area = 0; for (let i = 0; i < edge.length; i++) { const a = edge[i], b = edge[(i + 1) % edge.length]; area += a[0] * b[1] - b[0] * a[1]; }
  const J = Jm(JP[0], JP[1], k, tt);
  return { edge, J, det: J[0] * J[3] - J[1] * J[2], ratio: Math.abs(area / 2) / (JS * JS), c: Fmap(JP[0], JP[1], k, tt) };
}
/* the Hessian probe walks from the flat minimum over the saddle towards the sharp maximum */
const HPATH = [[-.58, -.22], [-.12, .02], [.3, .12], [.44, -.08]];
function hesProbe(t) {
  const q = inout(span(t, T.hes + 1.1, T.cls - .5)) * (HPATH.length - 1), i = Math.min(HPATH.length - 2, Math.floor(q)), f = q - i;
  const x = lerp(HPATH[i][0], HPATH[i + 1][0], f), y = lerp(HPATH[i][1], HPATH[i + 1][1], f);
  const H = hessHj(x, y), h = 1e-4, gxp = gradH(x + h, y), gxm = gradH(x - h, y), gyp = gradH(x, y + h), gym = gradH(x, y - h);
  const JG = [(gxp[0] - gxm[0]) / (2 * h), (gyp[0] - gym[0]) / (2 * h), (gxp[1] - gxm[1]) / (2 * h), (gyp[1] - gym[1]) / (2 * h)];
  const diff = Math.max(Math.abs(H[0] - JG[0]), Math.abs(H[1] - JG[1]), Math.abs(H[1] - JG[2]), Math.abs(H[2] - JG[3]));
  return { x, y, H, JG, diff, e: eig2(H) };
}
const hesRise = (t, x, y) => { const r = clamp(((t - T.hes) * 1.15 - Math.hypot(x, y) * 1.1) / .7); return r * r * (3 - 2 * r); };
const hesY = (t, x, y) => (fHj(x, y) * .42 + .015) * W.H * hesRise(t, x, y);
const DXN = 92, DYN = Math.round(92 / SA);
const TGX = Math.ceil(VW / 46), TGY = Math.ceil(VH / 46);
let flipAt = null, flipOrigin = [VW / 2, VH / 2], flipRate = 1;
const flipProg = t => flipAt === null ? 0 : (t - flipAt) * flipRate;
const FLIP_TOTAL = .85 + 1.15 * 1.02;
const surfAlpha = t => Math.PI / 2 * (1 - inout(span(t, T.minimal + .4, T.mobius - .3)));
const scene = target(cv.width, cv.height, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE);
const finalT = target(cv.width, cv.height, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE);
const depthRB = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, depthRB);
gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, cv.width, cv.height);
gl.bindFramebuffer(gl.FRAMEBUFFER, scene.fb); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depthRB);
const bw = Math.max(2, cv.width >> 2), bh = Math.max(2, cv.height >> 2), cw = Math.max(2, cv.width >> 3), ch = Math.max(2, cv.height >> 3);
const bA = target(bw, bh, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE), bB = target(bw, bh, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE);
const cA = target(cw, ch, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE), cB = target(cw, ch, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE);

/* ---------------- simulations ---------------- */
let steps = 0, ufSteps = 0;
const FP = { D: .08, R: .025, kap: 0, beta: 0, lam: 0 };
function stepForm(seed) {
  const [src, dst] = us, u = PR.form.u;
  gl.useProgram(PR.form.p); gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fb); gl.viewport(0, 0, UW, UH);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, src.tex); gl.uniform1i(u.s, 0);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, aTex); gl.uniform1i(u.aT, 1);
  gl.uniform2f(u.px, 1 / UW, 1 / UH); gl.uniform1f(u.sa, SA);
  gl.uniform1f(u.D, FP.D); gl.uniform1f(u.R, FP.R); gl.uniform1f(u.kap, FP.kap); gl.uniform1f(u.beta, FP.beta); gl.uniform1f(u.lam, FP.lam);
  gl.uniform4fv(u.seed, seed || [0, 0, 0, 0]);
  gl.bindVertexArray(quad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.activeTexture(gl.TEXTURE0);
  us = [dst, src]; ufSteps++;
}
function stepGS(wave) {
  const [src, dst] = gs, u = PR.gs.u;
  gl.useProgram(PR.gs.p); gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fb); gl.viewport(0, 0, SW, SH);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, src.tex); gl.uniform1i(u.s, 0);
  gl.uniform2f(u.px, 1 / SW, 1 / SH); gl.uniform1f(u.sa, SA); gl.uniform3fv(u.wave, wave || [0, 0, 0]); gl.uniform1fv(u.lanes, LANES);
  gl.bindVertexArray(quad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.activeTexture(gl.TEXTURE0);
  gs = [dst, src]; steps++;
}
function readU() { const d = new Float32Array(UW * UH * 4); gl.bindFramebuffer(gl.FRAMEBUFFER, us[0].fb); gl.readPixels(0, 0, UW, UH, gl.RGBA, gl.FLOAT, d); const o = new Float32Array(UW * UH); for (let i = 0; i < o.length; i++) o[i] = d[i * 4]; return o; }

/* seeds of the governing form: the origin and four settlements (synthetic) */
const SEEDS = [{ t: T.base + .05, x: .5, y: .5, r: 5 / UH }];
for (let i = 0; i < 4; i++) { const a = rand() * 6.283, d = .16 + rand() * .14; SEEDS.push({ t: T.base + .45 + i * .22, x: .5 + Math.cos(a) * d / SA, y: .5 + Math.sin(a) * d, r: 3 / UH }); }

/* A: synthetic development potential (three poles), its noisy raw estimate,
   and the manuscript's Jacobi sweep, run for real on an AW×AH grid */
const A_TRUE = new Float32Array(AW * AH), A_RAW = new Float32Array(AW * AH);
let A_CUR = new Float32Array(AW * AH), jac = { m: 0, norms: [] };
const POLES = [[-.36, -.1, 1, .2], [.3, .2, .85, .15], [.02, -.3, .6, .12]];
for (let j = 0; j < AH; j++) for (let i = 0; i < AW; i++) {
  const x = ((i + .5) / AW - .5) * SA, y = (j + .5) / AH - .5;
  let a = 0; for (const [px, py, h, s] of POLES) a += h * Math.exp(-((x - px) ** 2 + (y - py) ** 2) / (2 * s * s));
  const k = j * AW + i; A_TRUE[k] = clamp(a); A_RAW[k] = clamp(a + (rand() - .5) * .5);
}
const ALPHA = 12;
function jacobiSweep() {
  const nxt = new Float32Array(AW * AH); let d2 = 0;
  for (let j = 0; j < AH; j++) for (let i = 0; i < AW; i++) {
    const k = j * AW + i, at = (ii, jj) => A_CUR[clamp(jj, 0, AH - 1) * AW + clamp(ii, 0, AW - 1)];
    const v = clamp((A_RAW[k] + ALPHA * (at(i + 1, j) + at(i - 1, j) + at(i, j + 1) + at(i, j - 1))) / (1 + 4 * ALPHA));
    d2 += (v - A_CUR[k]) ** 2; nxt[k] = v;
  }
  A_CUR = nxt; jac.m++; jac.norms.push(Math.sqrt(d2 / (AW * AH)));
}
function uploadA() { gl.bindTexture(gl.TEXTURE_2D, aTex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, AW, AH, gl.RED, gl.FLOAT, A_CUR); }

/* change classes (δ = 0.1) and residual-style Moran's I on Δu, computed from two snapshots */
let U0 = null, CL = null;
function classify() {
  const U1 = readU(), K = new Float32Array(UW * UH * 4);
  let nd = 0, ns = 0, ng = 0;
  const dlt = new Float32Array(UW * UH);
  for (let i = 0; i < UW * UH; i++) {
    const d = U1[i] - U0[i]; dlt[i] = d;
    const settled = U0[i] > .02 || U1[i] > .02;
    const c = d < -.1 ? 0 : d > .1 ? 1 : .5;
    K[i * 4] = c; K[i * 4 + 1] = settled ? 1 : 0; K[i * 4 + 2] = d; K[i * 4 + 3] = U1[i];
    if (settled) { if (c === 0) nd++; else if (c === 1) ng++; else ns++; }
  }
  gl.bindTexture(gl.TEXTURE_2D, kTex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, UW, UH, gl.RGBA, gl.FLOAT, K);
  /* Moran's I with rook contiguity on a 2× decimated grid */
  const w = UW >> 1, h = UH >> 1, x = new Float32Array(w * h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) x[j * w + i] = dlt[(j * 2) * UW + i * 2];
  const n = w * h; let mean = 0; for (const v of x) mean += v; mean /= n;
  let num = 0, den = 0, S0 = 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const a = x[j * w + i] - mean; den += a * a;
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= w || jj >= h) continue; num += a * (x[jj * w + ii] - mean); S0++; }
  }
  const tot = nd + ns + ng || 1;
  CL = { I: n / S0 * num / (den || 1), d: nd / tot, s: ns / tot, g: ng / tot, n: tot };
}

/* box counting on the street fabric of this frame */
let M = null;
const cellWorld = (i, j) => [((i + .5) / SW * 2 - 1) * EXT * SA, ((j + .5) / SH * 2 - 1) * EXT];
function measure() {
  const data = new Float32Array(SW * SH * 4);
  gl.bindFramebuffer(gl.FRAMEBUFFER, gs[0].fb); gl.readPixels(0, 0, SW, SH, gl.RGBA, gl.FLOAT, data);
  const i0 = Math.floor(SW / 2 * (1 - 1 / EXT)), i1 = Math.ceil(SW / 2 * (1 + 1 / EXT)), j0 = Math.floor(SH / 2 * (1 - 1 / EXT)), j1 = Math.ceil(SH / 2 * (1 + 1 / EXT));
  const occ = new Uint8Array(SW * SH), cells = [];
  for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) { const v = data[(j * SW + i) * 4 + 1]; if (v > .2) { occ[j * SW + i] = 1; cells.push(i, j, v); } }
  const levels = [];
  for (const s of [64, 32, 16, 8, 4]) {
    const boxes = []; let N = 0;
    for (let by = j0; by < j1; by += s) for (let bx = i0; bx < i1; bx += s) {
      let hit = 0;
      for (let y = by; y < Math.min(by + s, j1) && !hit; y++) for (let x = bx; x < Math.min(bx + s, i1); x++) if (occ[y * SW + x]) { hit = 1; break; }
      if (hit) { N++; boxes.push(bx, by); }
    }
    levels.push({ s, N, boxes });
  }
  const xs = levels.map(l => Math.log2(1 / l.s)), ys = levels.map(l => Math.log2(Math.max(1, l.N)));
  const n = xs.length, mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n;
  let sxy = 0, sxx = 0, syy = 0;
  for (let i = 0; i < n; i++) { sxy += (xs[i] - mx) * (ys[i] - my); sxx += (xs[i] - mx) ** 2; syy += (ys[i] - my) ** 2; }
  M = { levels, D: sxy / sxx, r2: sxy * sxy / (sxx * syy || 1), b0: my - sxy / sxx * mx, xs, ys, cells, i0, i1, j0, j1 };
}

/* ---------------- camera ---------------- */
const sub3 = (a, b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]], cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
const dot3 = (a, b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2], norm = a => { const l = Math.hypot(...a) || 1; return [a[0]/l, a[1]/l, a[2]/l]; };
const persp = (fy, a, n, f) => { const t = 1 / Math.tan(fy / 2), nf = 1 / (n - f); return [t/a,0,0,0, 0,t,0,0, 0,0,(f+n)*nf,-1, 0,0,2*f*n*nf,0]; };
function lookAt(e, c, u) { const z = norm(sub3(e, c)), x = norm(cross(u, z)), y = cross(z, x); return [x[0],y[0],z[0],0, x[1],y[1],z[1],0, x[2],y[2],z[2],0, -dot3(x,e),-dot3(y,e),-dot3(z,e),1]; }
function mul(a, b) { const o = new Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k*4+j] * b[i*4+k]; o[i*4+j] = s; } return o; }
function project(m, x, y, z) { const cx = m[0]*x + m[4]*y + m[8]*z + m[12], cy = m[1]*x + m[5]*y + m[9]*z + m[13], w = m[3]*x + m[7]*y + m[11]*z + m[15]; return [(cx / w * .5 + .5) * VW, (1 - (cy / w * .5 + .5)) * VH, w]; }
const FOV = 32 * Math.PI / 180, D0 = 1 / Math.tan(FOV / 2), PROJ = persp(FOV, ASPECT, .1, 40);
const KEYS = [   /* t, elevation°, azimuth, distance, look-at z */
  [0, 89.9, 0, 1, 0], [T.horizon + 1.5, 89.9, 0, 1, 0], [T.einstein + 2.2, 57, -.5, .95, .05], [T.rt, 58, -.7, .95, .05],
  [T.rt + 1.1, 89.9, 0, 1, 0], [T.base + .2, 89.9, 0, 1, 0], [T.base + 1.7, 56, .35, .95, .05],
  [T.drum + 1.1, 42, .65, 1.0, .04, 0, .16], [T.minimal - .3, 50, 1.2, 1.04, .03, 0, .18], [T.minimal + 1.0, 16, 1.5, 1.12, 0, .34, .2], [T.mobius + .9, 34, 2.5, 1.12, 0, .3, .2], [T.torus + .9, 42, 3.3, 1.3, 0, .28, .2],
  [T.jac - .1, 62, 3.6, 1.22, .02, .04, .12], [T.jac + 1.4, 70, 3.9, 1.16, .02, 0, .15], [T.hes - .2, 64, 4.1, 1.06, .03, 0, .15], [T.hes + 1.6, 36, 4.6, 1.0, .05, .05, .16], [T.cls - .2, 44, 5.0, 1.08, .04, 0, .1],
  [T.cls + 1.0, 36, 5.4, 1.02, .04, 0, .14], [T.cls + 2.5, 26, 5.85, .9, .1, .02, .14], [T.cls + 3.9, 50, 6.1, 1.08, .04, 0, .1],
  [T.fractal + .9, 89.9, 6.2832, 1, 0], [T.formb, 89.9, 6.2832, 1, 0], [T.r1, 54, 5.86, .9, .12], [T.end + 4, 51, 5.66, .92, .1]
];
let MVP, EYE, TILT = 0, HGT = 0;
function camera(t) {
  let i = 0; while (i < KEYS.length - 2 && t >= KEYS[i + 1][0]) i++;
  const A = KEYS[i], B = KEYS[i + 1], k = inout(span(t, A[0], B[0]));
  const elD = lerp(A[1], B[1], k), el = elD * Math.PI / 180, az = lerp(A[2], B[2], k), d = D0 * lerp(A[3], B[3], k), tz = lerp(A[4], B[4], k), ty = lerp(A[5] || 0, B[5] || 0, k);
  EYE = [d * Math.cos(el) * Math.sin(az), d * Math.sin(el) + ty, d * Math.cos(el) * Math.cos(az) + tz];
  MVP = mul(PROJ, lookAt(EYE, [0, ty, tz], [0, 1, 0]));
  const sx = lerp(A[6] || 0, B[6] || 0, k); if (sx) for (let c = 0; c < 4; c++) MVP[c * 4] += sx * MVP[c * 4 + 3];   /* lens shift */
  TILT = clamp((89.9 - elD) / 35);
  HGT = .11 * inout(span(t, T.formb, T.r1));
}

/* ---------------- scene weights ---------------- */
const RS = .07, RD = .6;
const funnel = r => (2 * Math.sqrt(RS * Math.max(r - RS, 0)) - .62) * .85;
function weights(t) {
    return {
    P: up(t, .2, .6) * down(t, T.horizon + .2, .9),
    Hz: up(t, T.horizon, .6) * down(t, T.einstein + .5, 1.3),
    S: up(t, T.einstein, 1) * down(t, T.rt + .2, 1),
    R: up(t, T.rt + .3, .9) * down(t, T.base, 1),
    U: up(t, T.base, .4) * down(t, T.drum, .7),
    Uh: up(t, T.base, .4) * down(t, T.drum, .7),
    A: 0, B: 0,
    D: up(t, T.drum, .9) * down(t, T.minimal, .9),
    Mn: up(t, T.minimal - .1, 1) * down(t, T.jac, .9),
    J: up(t, T.jac, .8) * down(t, T.hes, .9),
    H: up(t, T.hes, .7) * down(t, T.cls, .9),
    K: up(t, T.cls, .6) * down(t, T.fractal + .2, .8),
    C: up(t, T.fractal, .5)
  };
}
let W = weights(0);

/* ---------------- render ---------------- */
function blurPass(src, dst, dx, dy) {
  gl.useProgram(PR.blur.p); gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fb); gl.viewport(0, 0, dst.w, dst.h);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, src.tex); gl.uniform1i(PR.blur.u.s, 0);
  gl.uniform2f(PR.blur.u.dir, dx / dst.w, dy / dst.h); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}
function render(t) {
  W = weights(t); camera(t);
  const Cc = { bg: n3(PAL.bg), ink: n3(PAL.ink), a: n3(PAL.a), b: n3(PAL.b), hot: n3(PAL.hot), cool: n3(PAL.cool) };
  gl.bindFramebuffer(gl.FRAMEBUFFER, scene.fb); gl.viewport(0, 0, scene.w, scene.h);
  gl.clearColor(Cc.bg[0], Cc.bg[1], Cc.bg[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST);
  const u = PR.mesh.u; gl.useProgram(PR.mesh.p);
  const bind = (unit, t_, name) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t_); gl.uniform1i(u[name], unit); };
  bind(0, gs[0].tex, "s"); bind(1, us[0].tex, "uT"); bind(2, aTex, "aT"); bind(3, kTex, "kT");
  gl.uniformMatrix4fv(u.mvp, false, MVP);
  const f1 = (n, v) => gl.uniform1f(u[n], v);
  f1("sa", SA); f1("ext", EXT); f1("hgt", HGT); f1("tilt", TILT); f1("paper", PAL.paper); f1("time", t);
  f1("grid", Math.max(.07 * clamp(TILT * 2) * W.C * (1 - span(t, T.c0, T.c0 + .8)), .26 * W.S, .12 * W.Mn));
  f1("gridN", W.S > .02 ? 10 : 4);
  f1("wP", W.P); f1("wS", W.S); f1("wR", W.R); f1("wU", W.U); f1("wUh", W.Uh); f1("wT", W.A); f1("wB", W.B); f1("wK", W.K); f1("wC", W.C);
  f1("TX", TX); f1("TY", TY); f1("sweep", SWEEP);
  f1("wJ", W.J); f1("wH2", W.H); f1("jk", jacK(t)); f1("jt", t - T.jac); f1("ht", (t - T.hes) * 1.15); f1("ext", EXT);
  f1("JX", JXN); f1("JY", JYN); f1("HX", HXN); f1("HY", HYN);
  f1("wD", W.D); f1("DX", DXN); f1("DY", DYN); f1("Da", .8); f1("dtime", t - T.drum);
  f1("a1", 1); f1("a2", up(t, T.drum + .7, .7)); f1("a3", up(t, T.drum + 1.4, .7)); f1("a4", up(t, T.drum + 2.1, .7));
  f1("pr", .05 + .25 * sci(span(t, .2, T.horizon))); f1("rs", RS); f1("Rd", RD);
  for (const k of ["bg", "ink", "a", "b", "hot", "cool"]) gl.uniform3fv(u[{ a: "ca", b: "cb" }[k] || k], Cc[k]);
  gl.bindVertexArray(mesh); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_INT, 0);
  if (W.Mn > .002) {
    const su = PR.surf.u; gl.useProgram(PR.surf.p); gl.uniformMatrix4fv(su.mvp, false, MVP);
    gl.uniform1f(su.paper, PAL.paper);
    for (const k of ["bg", "ink", "hot", "cool"]) gl.uniform3fv(su[k], Cc[k]); gl.uniform3fv(su.ca, Cc.a);
    gl.uniform1f(su.alpha, surfAlpha(t)); gl.uniform1f(su.m1, inout(span(t, T.mobius - .45, T.mobius + .75))); gl.uniform1f(su.m2, inout(span(t, T.torus - .45, T.torus + .75)));
    gl.uniform1f(su.spin, t * .38); gl.uniform1f(su.lift, .38); gl.uniform1f(su.grow, sci(W.Mn) * lerp(1.35, 1.05, inout(span(t, T.torus - .45, T.torus + .75)))); gl.uniform1f(su.fade, W.Mn);
    gl.bindVertexArray(surf); gl.drawElements(gl.TRIANGLES, sidx.length, gl.UNSIGNED_INT, 0);
  }
  gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(quad); gl.activeTexture(gl.TEXTURE0);
  if (PAL.glow > 0) {
    gl.useProgram(PR.down.p); gl.bindFramebuffer(gl.FRAMEBUFFER, bA.fb); gl.viewport(0, 0, bw, bh);
    gl.bindTexture(gl.TEXTURE_2D, scene.tex); gl.uniform1i(PR.down.u.s, 0); gl.uniform3fv(PR.down.u.bg, Cc.bg);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    blurPass(bA, bB, 1, 0); blurPass(bB, bA, 0, 1); blurPass(bA, cA, 1, 0); blurPass(cA, cB, 0, 1); blurPass(cB, cA, 1.6, 0); blurPass(cA, cB, 0, 1.6);
  }
  const flipping = flipAt !== null;
  gl.bindFramebuffer(gl.FRAMEBUFFER, flipping ? finalT.fb : null); gl.viewport(0, 0, cv.width, cv.height);
  const cu = PR.comp.u; gl.useProgram(PR.comp.p);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, scene.tex); gl.uniform1i(cu.s, 0);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, bA.tex); gl.uniform1i(cu.b1, 1);
  gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, cB.tex); gl.uniform1i(cu.b2, 2);
  gl.uniform3fv(cu.bg, Cc.bg); gl.uniform1f(cu.glow, PAL.glow); gl.uniform1f(cu.time, t % 7); gl.uniform1f(cu.paper, PAL.paper);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.activeTexture(gl.TEXTURE0);
  if (flipping) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const tu = PR.tile.u; gl.useProgram(PR.tile.p);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, finalT.tex); gl.uniform1i(tu.s, 0);
    gl.uniform2f(tu.grid, TGX, TGY); gl.uniform2f(tu.view, VW, VH); gl.uniform2f(tu.origin, flipOrigin[0], flipOrigin[1]);
    gl.uniform1f(tu.prog, flipProg(t)); gl.uniform1f(tu.dur, .85); gl.uniform1f(tu.spread, 1.15);
    gl.uniform3fv(tu.sig, Cc.a); gl.uniform3fv(tu.bg, Cc.bg);
    gl.bindVertexArray(quad); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, TGX * TGY);
    gl.disable(gl.BLEND);
  }
}

/* ---------------- overlays ---------------- */
const ADD = () => PAL.paper ? "source-over" : "lighter";
const hot = () => PAL.paper ? PAL.a : PAL.hot;
function line(ctx, pts, col, a, wd = 1.2) { if (pts.length < 2) return; ctx.strokeStyle = rgba(col, a); ctx.lineWidth = wd; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }

/* the horizon: a sphere tiled in Planck-area cells, bits flickering */
function drawHorizon(t) {
  if (W.Hz <= .002) return;
  const M = massAt(t), R = (.15 + .011 * M) * down(t, T.einstein + .3, 1.2), rot = t * .55, tiltA = .42;
  if (R < .004) return;
  const ct = Math.cos(tiltA), st = Math.sin(tiltA), cr = Math.cos(rot), sr = Math.sin(rot);
  const P = (la, lo) => { let x = Math.cos(la) * Math.cos(lo), y = Math.sin(la), z = Math.cos(la) * Math.sin(lo); [x, z] = [x * cr - z * sr, x * sr + z * cr]; [y, z] = [y * ct - z * st, y * st + z * ct]; return [x, y, z]; };
  const Cn = [0, R * (1 - W.S) + funnel(0) * W.S * .5, 0];
  const scr = n => project(MVP, Cn[0] + n[0] * R, Cn[1] + n[1] * R, Cn[2] + n[2] * R);
  const vis = n => dot3(n, sub3(EYE, [Cn[0] + n[0] * R, Cn[1] + n[1] * R, Cn[2] + n[2] * R])) > 0;
  g.save(); g.globalCompositeOperation = ADD();
  const NL = 14, NO = 28;
  for (let i = 0; i < NL; i++) for (let j = 0; j < NO; j++) {
    const la0 = -Math.PI / 2 + Math.PI * i / NL, la1 = la0 + Math.PI / NL, lo0 = 2 * Math.PI * j / NO, lo1 = lo0 + 2 * Math.PI / NO;
    const c = P((la0 + la1) / 2, (lo0 + lo1) / 2); if (!vis(c)) continue;
    const q = [P(la0, lo0), P(la0, lo1), P(la1, lo1), P(la1, lo0)].map(scr);
    const bit = Math.sin(i * 12.9898 + j * 78.233 + Math.floor(t * 5) * 3.17) * 43758.5453 % 1;
    g.beginPath(); q.forEach((p, k) => k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath();
    if (Math.abs(bit) > .55) { g.fillStyle = rgba(PAL.a, .32 * W.Hz); g.fill(); }
    g.strokeStyle = rgba(hot(), .35 * W.Hz); g.lineWidth = .8; g.stroke();
  }
  g.restore();
}

/* two conceptual paths into the well */
const spPoint = (i, s) => { const r = .78 * Math.pow(1 - s, .8) + RS * 1.15, th = 1.1 + s * 7.2 + (i ? .55 * s * s : 0); return [r * Math.cos(th), funnel(r) * W.S, r * Math.sin(th)]; };
function drawPaths(t) {
  const k = inout(span(t, T.einstein + .9, T.rt + .2)), a = W.S * (1 - span(t, T.rt, T.rt + .6));
  if (k <= 0 || a <= .002) return;
  g.save(); g.globalCompositeOperation = ADD(); g.lineCap = "round";
  [[0, hot()], [1, PAL.paper ? PAL.ink : PAL.b]].forEach(([i, col]) => {
    const pts = []; for (let j = 0; j <= 220; j++) { const p = spPoint(i, k * j / 220); pts.push(project(MVP, p[0], p[1], p[2])); }
    line(g, pts, col, .85 * a, 1.4);
    const e = pts[pts.length - 1]; g.fillStyle = rgba(col, a); g.beginPath(); g.arc(e[0], e[1], 3, 0, 6.283); g.fill();
  });
  g.restore();
}

/* Ryu–Takayanagi: boundary region A and its minimal geodesic γ_A */
const rtTheta = t => lerp(.55, 2.75, inout(span(t, T.rt + .7, T.base - .3)));
const rtL = th => 2 * Math.log(2 / .01 * Math.sin(th / 2));
function drawRT(t) {
  if (W.R <= .01) return;
  const th = rtTheta(t), ph = -1.9 + .25 * (t - T.rt), a1 = ph - th / 2, a2 = ph + th / 2;
  const S = (x, z) => project(MVP, x, 0, z);
  g.save(); g.globalCompositeOperation = ADD(); g.lineCap = "round";
  const arcA = []; for (let k = 0; k <= 80; k++) { const a = lerp(a1, a2, k / 80); arcA.push(S(RD * Math.cos(a), RD * Math.sin(a))); }
  line(g, arcA, PAL.a, W.R, 3);
  const cd = RD / Math.cos(th / 2), cr = RD * Math.tan(th / 2), cx = cd * Math.cos(ph), cz = cd * Math.sin(ph);
  const b1 = Math.atan2(RD * Math.sin(a1) - cz, RD * Math.cos(a1) - cx), b2 = Math.atan2(RD * Math.sin(a2) - cz, RD * Math.cos(a2) - cx);
  let d = b2 - b1; while (d > Math.PI) d -= 6.283; while (d < -Math.PI) d += 6.283;
  const geo = []; for (let k = 0; k <= 90; k++) { const b = b1 + d * k / 90; geo.push(S(cx + cr * Math.cos(b), cz + cr * Math.sin(b))); }
  line(g, geo, hot(), .95 * W.R, 1.6);
  g.fillStyle = rgba(PAL.ink, W.R); g.font = "italic 400 18px " + getComputedStyle(html).getPropertyValue("--font-display");
  const mA = arcA[40], mG = geo[45];
  g.fillText("A", mA[0] + (mA[0] - VW / 2) * .06, mA[1] + (mA[1] - VH / 2) * .06);
  g.fillText("γ", mG[0] + 8, mG[1] - 6); g.font = "italic 400 12px " + getComputedStyle(html).getPropertyValue("--font-display"); g.fillText("A", mG[0] + 17, mG[1] - 2);
  g.restore();
}

/* the Jacobian overlay: where the source cell was, where F sends it, and the linear guess J·cell */
function drawJac(t) {
  if (W.J <= .01) return;
  const P = jacProbe(t), a = W.J * up(t, T.jac + .5, .6), y0 = .03;
  if (a <= .01) return;
  const S = (x, z) => project(MVP, x, y0, z);
  g.save(); g.globalCompositeOperation = ADD(); g.lineJoin = "round";
  const src = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => S(JP[0] + u * JS / 2, JP[1] + v * JS / 2));
  g.setLineDash([3, 3]); line(g, [...src, src[0]], PAL.ink, .45 * a, 1); g.setLineDash([]);
  const ed = P.edge.map(([x, z]) => S(x, z)); line(g, [...ed, ed[0]], hot(), .95 * a, 1.8);
  const [j11, j12, j21, j22] = P.J, c = P.c;
  const lin = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => S(c[0] + (j11 * u + j12 * v) * JS / 2, c[1] + (j21 * u + j22 * v) * JS / 2));
  g.setLineDash([5, 4]); line(g, [...lin, lin[0]], PAL.a, .9 * a, 1.2); g.setLineDash([]);
  const o = S(c[0], c[1]);
  [[j11, j21, PAL.a], [j12, j22, PAL.cool]].forEach(([dx, dz, col]) => { const e = S(c[0] + dx * JS * 1.7, c[1] + dz * JS * 1.7); line(g, [o, e], col, a, 1.6); g.fillStyle = rgba(col, a); g.beginPath(); g.arc(e[0], e[1], 2.4, 0, 6.283); g.fill(); });
  g.fillStyle = rgba(hot(), a); g.beginPath(); g.arc(o[0], o[1], 3, 0, 6.283); g.fill();
  g.restore();
}
/* the Hessian overlay: the gradient field on the surface and the two principal directions at the probe */
function drawHes(t) {
  if (W.H <= .01) return;
  const a = W.H;
  g.save(); g.globalCompositeOperation = ADD(); g.lineCap = "round";
  g.strokeStyle = rgba(PAL.ink, .38 * a); g.lineWidth = 1; g.beginPath();
  for (let j = 0; j < 11; j++) for (let i = 0; i < 19; i++) {
    const x = (i / 18 * 2 - 1) * 1.45, y = (j / 10 * 2 - 1) * .88, gr = gradH(x, y), m = Math.hypot(gr[0], gr[1]);
    if (m < .05 || hesRise(t, x, y) < .5) continue;
    const L = .075 * Math.min(1, m / 3), ex = x + gr[0] / m * L, ey = y + gr[1] / m * L;
    const s0 = project(MVP, x, hesY(t, x, y) + .01, y), s1 = project(MVP, ex, hesY(t, ex, ey) + .01, ey);
    g.moveTo(s0[0], s0[1]); g.lineTo(s1[0], s1[1]);
    const ang = Math.atan2(s1[1] - s0[1], s1[0] - s0[0]);
    g.moveTo(s1[0], s1[1]); g.lineTo(s1[0] - 4 * Math.cos(ang - .5), s1[1] - 4 * Math.sin(ang - .5));
    g.moveTo(s1[0], s1[1]); g.lineTo(s1[0] - 4 * Math.cos(ang + .5), s1[1] - 4 * Math.sin(ang + .5));
  }
  g.stroke();
  const P = hesProbe(t), pa = a * up(t, T.hes + .9, .5);
  if (pa > .01) {
    const [l1, l2, v1, v2] = P.e, o = project(MVP, P.x, hesY(t, P.x, P.y) + .02, P.y);
    [[l1, v1], [l2, v2]].forEach(([l, v]) => {
      const L = .1 + .1 * Math.min(1, Math.abs(l) / 12), col = l < 0 ? PAL.a : PAL.cool;
      const e1 = project(MVP, P.x + v[0] * L, hesY(t, P.x + v[0] * L, P.y + v[1] * L) + .02, P.y + v[1] * L);
      const e2 = project(MVP, P.x - v[0] * L, hesY(t, P.x - v[0] * L, P.y - v[1] * L) + .02, P.y - v[1] * L);
      line(g, [e2, o, e1], col, pa, 2.2);
      [e1, e2].forEach(e => { g.fillStyle = rgba(col, pa); g.beginPath(); g.arc(e[0], e[1], 2.6, 0, 6.283); g.fill(); });
    });
    g.fillStyle = rgba(hot(), pa); g.beginPath(); g.arc(o[0], o[1], 3.4, 0, 6.283); g.fill();
  }
  g.restore();
}

/* box counting on the fabric */
function drawMeasure(t) {
  if (!M) return;
  const a = span(t, T.m0, T.m0 + .15) * (1 - span(t, T.formb + .1, T.formb + .55));
  if (a <= 0) return;
  const per = (T.m1 - T.m0 - .1) / M.levels.length, li = Math.min(M.levels.length - 1, Math.floor((t - T.m0) / per)), L = M.levels[li];
  const w0 = cellWorld(0, 0), w1 = cellWorld(SW - 1, SH - 1), p0 = project(MVP, w0[0], 0, w0[1]), p1 = project(MVP, w1[0], 0, w1[1]);
  const sx = i => p0[0] + (p1[0] - p0[0]) * (i - .5) / (SW - 1), sy = j => p0[1] + (p1[1] - p0[1]) * (j - .5) / (SH - 1);
  const local = clamp((t - T.m0 - li * per) / per), nb = Math.floor(L.boxes.length / 2 * sci(clamp(local * 1.6)));
  g.save(); g.fillStyle = PAL.css.sig; g.strokeStyle = PAL.css.sig; g.lineWidth = 1;
  g.globalAlpha = a * (PAL.paper ? .16 : .2);
  for (let k = 0; k < nb; k++) { const bx = L.boxes[k * 2], by = L.boxes[k * 2 + 1]; g.fillRect(sx(bx), sy(by), sx(bx + L.s) - sx(bx), sy(by + L.s) - sy(by)); }
  g.globalAlpha = a * .75; g.beginPath();
  for (let k = 0; k < nb; k++) { const bx = L.boxes[k * 2], by = L.boxes[k * 2 + 1]; g.rect(sx(bx) + .5, sy(by) + .5, sx(bx + L.s) - sx(bx) - 1, sy(by + L.s) - sy(by) - 1); }
  g.stroke(); g.globalAlpha = a * .5; g.strokeStyle = PAL.css.rule; g.beginPath();
  for (let i = M.i0; i <= M.i1; i += L.s) { g.moveTo(Math.round(sx(i)) + .5, sy(M.j0)); g.lineTo(Math.round(sx(i)) + .5, sy(M.j1)); }
  for (let j = M.j0; j <= M.j1; j += L.s) { g.moveTo(sx(M.i0), Math.round(sy(j)) + .5); g.lineTo(sx(M.i1), Math.round(sy(j)) + .5); }
  g.stroke(); g.restore();
}

/* ---------------- the instrument plate ---------------- */
const NP = 128;
const curve = f => { const o = new Float32Array(NP * 2); for (let i = 0; i < NP; i++) { const x = i / (NP - 1); o[i*2] = x; o[i*2+1] = clamp(f(x), -.05, 1.05); } return o; };
const lT = M => Math.log10(TH(M)), lT0 = lT(1), lT1 = lT(20);
const J0 = x => { let s = 0, term = 1; for (let m = 0; m < 40; m++) { if (m) term *= -(x * x / 4) / (m * m); s += term; } return s; };
const JZ = [2.4048, 5.5201, 8.6537, 11.7915];
const WAVE = { t0: T.fractal + .1, t1: T.m0 - .3, r1: .82 };
const PLATES = {
  horizon: { title: L3("Hawking temperature · log–log", "Hawking sıcaklığı · log–log", "Hawking-Temperatur · log–log"), ax: ["log M", "log T"],
    f: () => curve(x => (lT(10 ** (x * 1.3)) - lT1) / (lT0 - lT1)),
    mark: t => { const M = massAt(t); return [Math.log10(M) / 1.3, (lT(M) - lT1) / (lT0 - lT1)]; },
    read: t => { const M = massAt(t); return [`T = ${sciFmt(TH(M * MSUN))} K`, `${L3("entropy", "entropi", "Entropie")} S/k = ${sciFmt(SBH(M * MSUN))} · M = ${M.toFixed(1)} M☉`]; } },
  einstein: { title: L3("z(r) · embedding", "z(r) · gömme", "z(r) · Einbettung"), ax: ["r", "z"],
    f: () => curve(x => { const r = RS + x * (1 - RS); return Math.sqrt(RS * (r - RS)) / Math.sqrt(RS * (1 - RS)); }),
    read: () => [`2GM/c² = ${(RSm(20 * MSUN) / 1000).toFixed(1)} km`, L3("20 M☉ · paths conceptual, not geodesics", "20 M☉ · yollar temsili, jeodezik değil", "20 M☉ · Wege schematisch, keine Geodäten")] },
  rt: { title: L3("geodesic length vs boundary angle θ", "jeodezik uzunluk · sınır açısı θ", "Geodätenlänge · Randwinkel θ"), ax: ["θ", "L"],
    f: () => curve(x => (rtL(.2 + x * (Math.PI * 1.9 - .2)) - rtL(.2)) / (rtL(Math.PI) - rtL(.2))),
    mark: t => { const th = rtTheta(t); return [(th - .2) / (Math.PI * 1.9 - .2), (rtL(th) - rtL(.2)) / (rtL(Math.PI) - rtL(.2))]; },
    read: t => [`L = 2 ln[(2/ε) sin(θ/2)] = ${rtL(rtTheta(t)).toFixed(2)}`, L3("AdS₃ vacuum · unit radius · ε = 0.01", "AdS₃ vakum · birim yarıçap · ε = 0.01", "AdS₃-Vakuum · Einheitsradius · ε = 0.01")] },
  base: { title: L3("growth term r·u(1−u)", "büyüme terimi r·u(1−u)", "Wachstumsterm r·u(1−u)"), ax: ["u", "f(u)"],
    f: () => curve(x => 4 * x * (1 - x)),
    read: () => [`c* = 2√(rD) = ${(2 * Math.sqrt(.025 * .08)).toFixed(3)} ${L3("cells/step", "hücre/adım", "Zellen/Schritt")}`, `D = 0.08 · r = 0.025 · ${UW}×${UH}`] },
  drum: { title: L3("w(r) along a radius · J₀(k₁r)", "yarıçap boyunca w(r) · J₀(k₁r)", "w(r) entlang des Radius · J₀(k₁r)"), ax: ["r/a", "w"],
    f: t => { const a = [1, up(t, T.drum + .7, .7), up(t, T.drum + 1.4, .7), up(t, T.drum + 2.1, .7)], tt = t - T.drum, S = a[0] + a[1] + a[2] + a[3]; return curve(x => .5 + .5 * JZ.reduce((acc, k, n) => acc + a[n] * J0(k * x) * Math.cos(k * .9 * tt + 1.3 * n), 0) / Math.max(.6 * S, 1)); },
    g: () => curve(x => .5 + .5 * J0(JZ[0] * x)),
    read: () => [`j₀,ₙ ≈ 2.405 · 5.520 · 8.654 · 11.792`, `ω₂/ω₁ = ${(JZ[1] / JZ[0]).toFixed(3)} · ω₃/ω₁ = ${(JZ[2] / JZ[0]).toFixed(3)} · w(a,t) = 0`] },
  minimal: { title: L3("|K|(v) = 1/cosh⁴v · same for every α", "|K|(v) = 1/cosh⁴v · her α için aynı", "|K|(v) = 1/cosh⁴v · für jedes α gleich"), ax: ["v", "|K|"],
    f: () => curve(x => 1 / Math.cosh((x * 2 - 1) * 1.45) ** 4),
    read: t => [`α = ${(surfAlpha(t) * 180 / Math.PI).toFixed(1)}° · H = 0`, L3("isometric bending: lengths and K are kept", "izometrik bükülme: uzunluklar ve K korunur", "isometrische Biegung: Längen und K bleiben")] },
  mobius: { title: L3("edge height z = w·sin(u/2) over one circuit", "kenar yüksekliği z = w·sin(u/2), bir tur", "Randhöhe z = w·sin(u/2) über einen Umlauf"), ax: ["u", "z"],
    f: () => curve(x => .5 + .45 * Math.sin(x * Math.PI)),
    g: () => curve(x => .5 - .45 * Math.sin(x * Math.PI)),
    read: () => ["X(2π, v) = X(0, −v)", L3("the two edges are one boundary · b = 1", "iki kenar tek bir sınırdır · b = 1", "die beiden Ränder sind ein Rand · b = 1")] },
  torus: { title: L3("K(v) around the tube", "tüp boyunca K(v)", "K(v) um die Röhre"), ax: ["v", "K"],
    f: () => curve(x => { const v = (x * 2 - 1) * Math.PI, K = Math.cos(v) / (.42 * (1 + .42 * Math.cos(v))); return (K + 4.105) / (1.677 + 4.105); }),
    g: () => curve(() => 4.105 / (1.677 + 4.105)),
    read: () => [`A = 4π²Rr = ${(4 * Math.PI ** 2 * .42).toFixed(2)} · V = 2π²Rr² = ${(2 * Math.PI ** 2 * .42 ** 2).toFixed(2)}`, L3("R = 1, r = 0.42 · ∮K dA = 0", "R = 1, r = 0.42 · ∮K dA = 0", "R = 1, r = 0.42 · ∮K dA = 0")] },
  jac: { title: L3("det J along the probe's row", "sonda satırı boyunca det J", "det J entlang der Sondenzeile"), ax: ["x", "det J"],
    f: t => curve(x => { const J = Jm((x * 2 - 1) * 1.45, JP[1], jacK(t), t - T.jac); return (J[0] * J[3] - J[1] * J[2] - .4) / 1.3; }),
    mark: t => { const P = jacProbe(t); return [(JP[0] / 1.45 + 1) / 2, (P.det - .4) / 1.3]; },
    read: t => { const P = jacProbe(t), f = v => (v < 0 ? "−" : "") + Math.abs(v).toFixed(2); return [`det J = ${P.det.toFixed(2)} · A′/A = ${P.ratio.toFixed(2)}`, `J(p) = [${f(P.J[0])} ${f(P.J[1])}; ${f(P.J[2])} ${f(P.J[3])}]`]; } },
  hes: { eig: true, title: L3("eigenvalues of H_f at the probe", "sondada H_f özdeğerleri", "Eigenwerte von H_f an der Sonde"),
    read: t => { const P = hesProbe(t), [l1, l2] = P.e, f = v => (v < 0 ? "−" : "") + Math.abs(v).toFixed(2);
      const cls = l1 * l2 < 0 ? L3("saddle", "semer", "Sattel") : l1 > 0 ? L3("bowl", "çanak", "Schale") : L3("cap", "tepe", "Kuppe");
      return [`λ₁ = ${f(l1)} · λ₂ = ${f(l2)} · ${cls}`, `H_f = J∇f = [${f(P.H[0])} ${f(P.H[1])}; ${f(P.H[1])} ${f(P.H[2])}] · Δ < 10⁻⁵`]; } },
  cls: { bars: true, title: L3("classes of Δu · settled cells", "Δu sınıfları · yerleşik hücreler", "Klassen von Δu · besiedelte Zellen"),
    read: () => CL ? [`Moran’s I = ${CL.I.toFixed(3)}`, `δ = 0.1 · ${L3("rook contiguity", "kenar komşuluğu", "Rook-Nachbarschaft")} · n = ${CL.n}`] : ["", ""] },
  fractal: { title: L3("settlement front r(t)", "yerleşim cephesi r(t)", "Siedlungsfront r(t)"), ax: ["t", "r"],
    f: t => { const k = span(t, WAVE.t0, WAVE.t1); return curve(x => x <= k ? meas(x) : meas(k)); },
    read: () => [`${SW}×${SH} · ${steps.toLocaleString(["en-US", "tr-TR", "de-DE"][LANG])} ${L3("steps", "adım", "Schritte")}`, "Gray–Scott · F 0.0545 → 0.0367 · k 0.0620 → 0.0649"] }
};
const PLATE_ORDER = ["horizon", "einstein", "rt", "base", "drum", "minimal", "mobius", "torus", "jac", "hes", "cls", "fractal"];
function drawPlate(t) {
  if (VW < 1000) return;
  const a = up(t, T.horizon + .3, .6) * (1 - span(t, T.formb, T.formb + .5));
  if (a <= 0) return;
  let si = 0; PLATE_ORDER.forEach((id, i) => { if (t >= T[id]) si = i; });
  const id = PLATE_ORDER[si], P = PLATES[id], prevP = si ? PLATES[PLATE_ORDER[si - 1]] : null;
  const k = si ? inout(span(t, T[id], T[id] + .8)) : 1;
  const Wd = 276, H = 180, HX = 64, x0 = VW - Wd - 40, y0 = VH / 2 - (H + HX) / 2;
  g.save(); g.globalAlpha = a;
  g.fillStyle = rgba(PAL.bg, PAL.paper ? .86 : .74); g.fillRect(x0, y0, Wd, H + HX);
  g.strokeStyle = PAL.css.rule; g.lineWidth = 1; g.strokeRect(x0 + .5, y0 + .5, Wd - 1, H + HX - 1);
  g.beginPath(); g.moveTo(x0, y0 + H + .5); g.lineTo(x0 + Wd, y0 + H + .5); g.stroke();
  const px0 = x0 + 30, px1 = x0 + Wd - 16, py0 = y0 + H - 30, py1 = y0 + 44, X = v => px0 + v * (px1 - px0), Y = v => py0 + v * (py1 - py0);
  g.beginPath(); g.moveTo(px0, py1 - 6); g.lineTo(px0, py0); g.lineTo(px1, py0); g.stroke();
  for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(X(i / 4), py0); g.lineTo(X(i / 4), py0 + 4); g.stroke(); }
  g.font = "500 10px " + getComputedStyle(html).getPropertyValue("--font-mono"); g.textBaseline = "top";
  const measuring = id === "fractal" && M && t >= T.m0;
  const head = (p, al) => { g.globalAlpha = a * al; g.fillStyle = PAL.css.ink3; g.fillText(measuring ? L3("box counting · this frame", "kutu sayma · bu kare", "Box-Counting · dieses Bild") : p.title, x0 + 12, y0 + 11); if (p.ax || measuring) { g.fillText(measuring ? "log₂ N" : p.ax[1], x0 + 12, y0 + 27); g.textAlign = "right"; g.fillText(measuring ? "log₂ 1/ε" : p.ax[0], x0 + Wd - 12, y0 + H - 22); g.textAlign = "left"; } };
  if (k < 1 && prevP) head(prevP, 1 - k);
  head(P, prevP ? k : 1);
  g.globalAlpha = a;
  if (P.eig) {
    const Pr = hesProbe(t), [l1, l2] = Pr.e, sc = Math.max(4, Math.abs(l1), Math.abs(l2)) * 1.1, cx = (px0 + px1) / 2;
    g.globalAlpha = a * (prevP ? k : 1);
    g.strokeStyle = PAL.css.rule; g.beginPath(); g.moveTo(cx + .5, py1 - 4); g.lineTo(cx + .5, py0); g.stroke();
    [[l1, "λ₁"], [l2, "λ₂"]].forEach(([l, lab], i) => {
      const y = py1 + 22 + i * 46, w = (px1 - px0) / 2 * l / sc, col = l < 0 ? PAL.a : PAL.cool;
      g.fillStyle = rgba(col, .9); g.fillRect(Math.min(cx, cx + w), y, Math.abs(w), 14);
      g.fillStyle = PAL.css.ink3; g.fillText(lab, px0, y + 2);
      g.textAlign = l < 0 ? "left" : "right"; g.fillStyle = PAL.css.ink; g.fillText(((l < 0 ? "−" : "") + Math.abs(l).toFixed(2)), l < 0 ? cx + 8 : cx - 8, y + 2); g.textAlign = "left";
    });
  } else if (P.bars) {
    if (CL) {
      const rows = [[L3("decline", "azalma", "Rückgang"), CL.d, PAL.cool], [L3("stable", "durağan", "stabil"), CL.s, PAL.ink3], [L3("growth", "büyüme", "Wachstum"), CL.g, PAL.a]];
      rows.forEach(([lab, v, col], i) => {
        const y = py1 + 6 + i * 36; g.globalAlpha = a * k; g.fillStyle = PAL.css.ink3; g.fillText(`${lab} · ${(v * 100).toFixed(1)}%`, px0, y);
        g.fillStyle = rgba(col, .9); g.fillRect(px0, y + 14, (px1 - px0) * v * sci(k), 6);
      });
    }
  } else if (!measuring) {
    const cur = P.f(t), prev = prevP && !prevP.bars && k < 1 ? prevP.f(t) : null;
    g.strokeStyle = PAL.css.sig; g.lineWidth = 1.4; g.beginPath();
    for (let i = 0; i < NP; i++) { const xx = prev ? lerp(prev[i*2], cur[i*2], k) : cur[i*2], yy = prev ? lerp(prev[i*2+1], cur[i*2+1], k) : cur[i*2+1]; i ? g.lineTo(X(xx), Y(yy)) : g.moveTo(X(xx), Y(yy)); }
    g.stroke();
    if (P.g) { const c2 = P.g(t); g.strokeStyle = rgba(PAL.cool, .9 * k); g.beginPath(); for (let i = 0; i < NP; i++) i ? g.lineTo(X(c2[i*2]), Y(c2[i*2+1])) : g.moveTo(X(c2[i*2]), Y(c2[i*2+1])); g.stroke(); }
    if (P.mark) { const [mx, my] = P.mark(t); g.fillStyle = PAL.css.sig; g.beginPath(); g.arc(X(mx), Y(my), 3.2, 0, 6.283); g.fill(); g.strokeStyle = PAL.css.rule; g.setLineDash([2, 3]); g.beginPath(); g.moveTo(X(mx), py0); g.lineTo(X(mx), Y(my)); g.stroke(); g.setLineDash([]); }
  } else {
    const per = (T.m1 - T.m0 - .1) / M.levels.length, li = Math.min(M.levels.length - 1, Math.floor((t - T.m0) / per)), local = clamp((t - T.m0 - li * per) / per);
    const xmin = M.xs[0] - .3, xmax = M.xs[M.xs.length - 1] + .3, ymin = Math.min(...M.ys) - .4, ymax = Math.max(...M.ys) + .4;
    const fk = sci(span(t, T.m0, T.m1 + .1)), prev = PLATES.fractal.f(t);
    g.strokeStyle = PAL.css.sig; g.lineWidth = 1.2; g.beginPath();
    for (let i = 0; i < NP; i++) { const xv = lerp(xmin + .15, xmax - .15, i / (NP - 1)), lx = (xv - xmin) / (xmax - xmin), ly = (M.b0 + M.D * xv - ymin) / (ymax - ymin); const xx = lerp(prev[i*2], lx, fk), yy = lerp(prev[i*2+1], ly, fk); i ? g.lineTo(X(xx), Y(yy)) : g.moveTo(X(xx), Y(yy)); }
    g.stroke(); g.fillStyle = PAL.css.sig;
    const shown = li + (local > .15 ? 1 : 0);
    for (let i = 0; i < shown; i++) { g.beginPath(); g.arc(X((M.xs[i] - xmin) / (xmax - xmin)), Y((M.ys[i] - ymin) / (ymax - ymin)), 2.6, 0, 6.283); g.fill(); }
  }
  /* readout band */
  let r1, r2;
  if (measuring) { const L = M.levels[Math.min(M.levels.length - 1, Math.floor((t - T.m0) / ((T.m1 - T.m0 - .1) / M.levels.length)))]; const fk = span(t, T.m1 - .1, T.m1); r1 = fk > .5 ? `D₀ = ${M.D.toFixed(2)}` : `ε = ${L.s} · N = ${L.N}`; r2 = `r² = ${M.r2.toFixed(3)} · n = ${M.levels.length}`; }
  else [r1, r2] = P.read(t);
  g.globalAlpha = a * (prevP ? Math.max(k, 0) : 1);
  g.fillStyle = PAL.css.ink; g.font = "400 19px " + getComputedStyle(html).getPropertyValue("--font-display"); g.fillText(r1, x0 + 12, y0 + H + 12);
  g.fillStyle = PAL.css.ink3; g.font = "500 10px " + getComputedStyle(html).getPropertyValue("--font-mono"); g.fillText(r2, x0 + 12, y0 + H + 42);
  g.restore();
}

/* ---------------- equations (prerendered KaTeX, verbatim) ---------------- */
const SCENES = [
  { id: "planck", tex: ["planckLength"], eq: "eq-planck-length", note: L3("= " + sciFmt(LP, 3) + " m · computed from ħ, G, c", "= " + sciFmt(LP, 3) + " m · ħ, G, c’den hesaplandı", "= " + sciFmt(LP, 3) + " m · aus ħ, G, c berechnet") },
  { id: "horizon", tex: ["bhEntropy", "hawking"], eq: "eq-bh-entropy", note: L3("the horizon is tiled in Planck areas · each cell carries information", "ufuk Planck alanlarıyla döşenir · her hücre bilgi taşır", "der Horizont ist in Planck-Flächen gekachelt · jede Zelle trägt Information") },
  { id: "einstein", tex: ["einstein", "geodesic"], eq: "eq-einstein", note: L3("matter curves the sheet · paths follow it", "madde yüzeyi büker · yollar onu izler", "Materie krümmt die Fläche · Wege folgen ihr") },
  { id: "rt", tex: ["ryuTakayanagi"], eq: "eq-ryu-takayanagi", note: L3("entropy of a boundary region = area of its minimal surface", "sınır bölgesinin entropisi = minimal yüzeyinin alanı", "Entropie eines Randgebiets = Fläche seiner Minimalfläche") },
  { id: "base", tex: ["formBase"], eq: "eq-form-base", note: L3("39.89° N · 32.78° E · diffusion and logistic growth from five synthetic seeds", "39.89° K · 32.78° D · beş sentetik tohumdan difüzyon ve lojistik büyüme", "39.89° N · 32.78° O · Diffusion und logistisches Wachstum aus fünf synthetischen Keimen") },
  { id: "drum", tex: ["drumA", "drumB", "drumC"], title: L3("Circular membrane", "Dairesel zar", "Kreismembran"), src: L3("homepage chapter 14 / 16 · Bessel J₀", "ana sayfa bölüm 14 / 16 · Bessel J₀", "Startseite Kapitel 14 / 16 · Bessel J₀"),
    note: L3("Where do silent rings form? · four radial modes superposed on a fixed rim", "Düğüm halkaları nerede oluşur? · sabit çeperde üst üste binen dört radyal mod", "Wo entstehen Knotenringe? · vier Radialmoden überlagert, fester Rand") },
  { id: "minimal", tex: ["minA", "minB", "minC"], title: L3("Minimal surfaces", "Minimal yüzeyler", "Minimalflächen"), src: L3("homepage chapter 07 / 16 · catenoid → helicoid", "ana sayfa bölüm 07 / 16 · katenoit → helikoit", "Startseite Kapitel 07 / 16 · Katenoid → Helikoid"),
    note: L3("Can a neck unwind? · colour is Gaussian curvature K, unchanged while the surface bends", "Bir boyun nasıl açılır? · renk Gauss eğriliği K’dir, yüzey bükülürken değişmez", "Wie öffnet sich ein Hals? · Farbe ist die Gaußkrümmung K, unverändert beim Biegen") },
  { id: "mobius", tex: ["mobA", "mobB", "mobC"], title: L3("Möbius strip", "Möbius şeridi", "Möbiusband"), src: L3("homepage chapter 08 / 16 · one half-turn · one boundary", "ana sayfa bölüm 08 / 16 · yarım burgu · tek sınır", "Startseite Kapitel 08 / 16 · halbe Drehung · ein Rand"),
    note: L3("Where is the other side? · colour is the sign of v·sin(u/2): it flips after one circuit", "Öteki yüz nerede? · renk v·sin(u/2) işaretidir: bir turda tersine döner", "Wo ist die andere Seite? · Farbe ist das Vorzeichen von v·sin(u/2): es kippt nach einem Umlauf") },
  { id: "torus", tex: ["torA", "torB", "torC"], title: L3("Torus", "Torus", "Torus"), src: L3("homepage chapter 09 / 16 · Gaussian curvature", "ana sayfa bölüm 09 / 16 · Gauss eğriliği", "Startseite Kapitel 09 / 16 · Gaußkrümmung"),
    note: L3("Where does curvature change sign? · K > 0 outside, K < 0 inside, K = 0 on the top and bottom circles", "Eğrilik nerede işaret değiştirir? · dışta K > 0, içte K < 0, üst ve alt çemberde K = 0", "Wo wechselt die Krümmung ihr Vorzeichen? · außen K > 0, innen K < 0, oben und unten K = 0") },
  { id: "jac", tex: ["jacA", "jacB"], title: L3("Jacobian", "Jacobi matrisi", "Jacobi-Matrix"), src: L3("standard definition · first derivatives", "standart tanım · birinci türevler", "Standarddefinition · erste Ableitungen"),
    note: L3("One measures stretching: a small cell lands as a parallelogram, and det J is how much its area scales", "Biri gerilmeyi ölçer: küçük bir hücre paralelkenara dönüşür, det J alanının ne kadar ölçeklendiğidir", "Eine misst Dehnung: eine kleine Zelle wird zum Parallelogramm, det J ist ihr Flächenmaßstab") },
  { id: "hes", tex: ["hesA", "hesB"], title: L3("Hessian", "Hessian matrisi", "Hesse-Matrix"), src: L3("standard definition · second derivatives", "standart tanım · ikinci türevler", "Standarddefinition · zweite Ableitungen"),
    note: L3("The other measures bending: eigenvalues are curvatures, both positive a bowl, both negative a cap, mixed a saddle", "Diğeri bükülmeyi ölçer: özdeğerler eğriliklerdir; ikisi pozitifse çanak, ikisi negatifse tepe, karışıksa semer", "Die andere misst Biegung: Eigenwerte sind Krümmungen, beide positiv eine Schale, beide negativ eine Kuppe, gemischt ein Sattel") },
  { id: "cls", tex: ["class", "moran"], eq: "eq-class", note: L3("Δu between two snapshots of this run · towers rise with u(t₁) · classes and Moran’s I computed now", "bu koşunun iki anı arasında Δu · kuleler u(t₁) ile yükselir · sınıflar ve Moran I şimdi hesaplandı", "Δu zwischen zwei Momenten dieses Laufs · Türme wachsen mit u(t₁) · Klassen und Moran’s I jetzt berechnet") },
  { id: "fractal", tex: ["box"], title: L3("Box-counting dimension", "Kutu sayma boyutu", "Box-Counting-Dimension"), src: L3("Fractal analysis · İzmir & Turkish cities · 2025–26", "Fraktal analiz · İzmir ve Türk kentleri · 2025–26", "Fraktalanalyse · İzmir & türkische Städte · 2025–26"), note: L3("the urbanised area resolves into a street fabric · measured on this frame", "kentleşmiş alan bir sokak dokusuna çözülür · bu karede ölçülür", "die urbane Fläche löst sich in ein Straßengefüge auf · an diesem Bild gemessen") },
  { id: "formb", tex: ["formB2"], eq: "eq-form-b", note: "" }
];
let shown = -1;
function fitEq() {
  const m = eqbox.querySelector(".gx-m"); if (!m) return;
  m.style.fontSize = ""; const W_ = eqbox.clientWidth, nat = Math.max(...[...m.querySelectorAll(".katex-display > .katex")].map(e => e.scrollWidth), 1);
  if (nat > W_) m.style.fontSize = (parseFloat(getComputedStyle(m).fontSize) * W_ / nat).toFixed(2) + "px";
}
function showScene(i) {
  if (i === shown) return; shown = i;
  const S = SCENES[i], meta = S.eq ? META[S.eq] : null;
  const title = S.title || (meta ? meta.title[LANG] : ""), src = S.src || (meta ? meta.src : "");
  const fill = () => {
    eqbox.innerHTML = `<p class="gx-src">${String(i + 1).padStart(2, "0")} · ${src}</p><h2 class="gx-title">${title}</h2><div class="gx-m">${S.tex.map((k, j) => `<div class="gx-line" style="animation-delay:${150 + j * 260}ms">${TEX[k]}</div>`).join("")}</div>${S.note ? `<p class="gx-note">${S.note}</p>` : ""}`;
    fitEq();
  };
  if (!eqbox.children.length) { fill(); return; }
  [...eqbox.children].forEach(c => c.classList.add("gx-swap", "gx-out"));
  setTimeout(fill, 330);
}
const sceneAt = t => { const ts = [T.planck, T.horizon, T.einstein, T.rt, T.base, T.drum, T.minimal, T.mobius, T.torus, T.jac, T.hes, T.cls, T.fractal, T.formb]; let i = 0; ts.forEach((v, k) => { if (t >= v) i = k; }); return i; };

/* ---------------- the hand-off: read-only targets on the live page ---------------- */
/* queried when needed: the hero builds its score after this script runs */
const pageH1 = document.querySelector(".hero h1"), pageDot = document.querySelector(".brand-dot");
function textTargets() {
  const c = document.createElement("canvas"); c.width = VW; c.height = VH; const x = c.getContext("2d");
  if (!pageH1) return [];
  const walker = document.createTreeWalker(pageH1, NodeFilter.SHOW_TEXT);
  for (let n; (n = walker.nextNode());) {
    const txt = n.textContent; if (!txt.trim()) continue;
    const cs = getComputedStyle(n.parentElement), r = document.createRange();
    x.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    if ("letterSpacing" in x) x.letterSpacing = cs.letterSpacing;
    /* draw word by word at the browser's own glyph positions */
    const re = /\S+/g; let m;
    while ((m = re.exec(txt))) {
      r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
      const b = r.getBoundingClientRect(), mm = x.measureText(m[0]);
      x.fillStyle = "#fff"; x.fillText(m[0], b.left, b.top + mm.fontBoundingBoxAscent + (b.height - mm.fontBoundingBoxAscent - mm.fontBoundingBoxDescent) / 2);
    }
  }
  const d = x.getImageData(0, 0, VW, VH).data, pts = [];
  for (let y = 0; y < VH; y += 2) for (let X = 0; X < VW; X += 2) if (d[(y * VW + X) * 4 + 3] > 150) pts.push(X + rand() * 1.4, y + rand() * 1.4);
  return pts;
}
let parts = null;
function buildParticles() {
  const tg = textTargets(), nT = tg.length / 2, N = Math.min(7000, nT);
  if (!N || !M || !M.cells.length) return;
  const pick = []; for (let k = 0; k < N; k++) { const i = Math.floor(k * nT / N); pick.push(tg[i * 2], tg[i * 2 + 1]); }
  let minX = Infinity, maxX = -Infinity; for (let k = 0; k < N; k++) { minX = Math.min(minX, pick[k * 2]); maxX = Math.max(maxX, pick[k * 2]); }
  const cells = M.cells, nc = cells.length / 3, src = [];
  for (let k = 0; k < N; k++) { const ci = Math.floor(rand() * nc) * 3, w = cellWorld(cells[ci], cells[ci + 1]), h = clamp((cells[ci + 2] - .08) / .3), hs = h * h * (3 - 2 * h); src.push(project(MVP, w[0], hs * HGT, w[1])); }
  src.sort((a, b) => a[0] - b[0]);
  const tord = Array.from({ length: N }, (_, k) => k).sort((a, b) => pick[a * 2] - pick[b * 2]);
  const P = new Float32Array(N * 8);
  for (let k = 0; k < N; k++) {
    const s = src[k], ti = tord[k], tx = pick[ti * 2], ty = pick[ti * 2 + 1], dx = tx - s[0], dy = ty - s[1], len = Math.hypot(dx, dy) || 1, bend = (.16 + rand() * .1) * len, o = k * 8;
    P[o] = s[0]; P[o+1] = s[1]; P[o+2] = tx; P[o+3] = ty; P[o+4] = (s[0] + tx) / 2 + dy / len * bend; P[o+5] = (s[1] + ty) / 2 - Math.abs(dx / len) * bend - len * .12;
    P[o+6] = .2 + (tx - minX) / Math.max(1, maxX - minX) * .5 + rand() * .18; P[o+7] = .75 + rand() * .25;
  }
  parts = { P, N };
}
function drawParticles(t) {
  if (!parts) return;
  const tc = t - T.c0;
  if (t > T.sweep1 + .2) return;
  const { P, N } = parts, B = 6, paths = Array.from({ length: B }, () => new Path2D());
  for (let k = 0; k < N; k++) {
    const o = k * 8, q = clamp((tc - P[o+6]) / P[o+7]), e = flight(q), ie = 1 - e, lift = -10 * sci(clamp(tc / .5)) * (1 - e);
    const x = ie*ie*P[o] + 2*ie*e*P[o+4] + e*e*P[o+2], y = ie*ie*P[o+1] + 2*ie*e*P[o+5] + e*e*P[o+3] + lift;
    const e2 = flight(clamp(q - .03)), ie2 = 1 - e2;
    let tx = x - (ie2*ie2*P[o] + 2*ie2*e2*P[o+4] + e2*e2*P[o+2]), ty = y - (ie2*ie2*P[o+1] + 2*ie2*e2*P[o+5] + e2*e2*P[o+3] + lift);
    const tl = Math.hypot(tx, ty); if (tl > 16) { tx *= 16 / tl; ty *= 16 / tl; }
    const b = Math.min(B - 1, Math.floor(e * B)); paths[b].moveTo(x - tx, y - ty); paths[b].lineTo(x + .01, y + .01);
  }
  gt.save(); gt.globalCompositeOperation = ADD(); gt.lineCap = "round"; gt.lineWidth = 1.25;
  const c0 = hot(), c1 = PAL.ink;
  for (let b = 0; b < B; b++) { const kk = b / (B - 1), c = [0, 1, 2].map(i => lerp(c0[i], c1[i], kk)); gt.strokeStyle = rgba(c, PAL.paper ? .8 : .45 + .4 * kk); gt.stroke(paths[b]); }
  gt.restore();
  /* a band of light reads the name left to right; behind it the particles give way to the real heading */
  if (t > T.sweep0 && pageH1) {
    const r = pageH1.getBoundingClientRect(), k = inout(span(t, T.sweep0, T.sweep1)), X = lerp(r.left - 140, r.right + 140, k);
    gt.save(); gt.globalCompositeOperation = "source-atop";
    const gr = gt.createLinearGradient(X - 120, 0, X + 20, 0);
    gr.addColorStop(0, rgba(PAL.a, 0)); gr.addColorStop(.75, rgba(hot(), .95)); gr.addColorStop(1, rgba(PAL.a, 0));
    gt.fillStyle = gr; gt.fillRect(r.left - 160, r.top - 40, r.width + 320, r.height + 80);
    gt.globalCompositeOperation = "destination-out";
    const er = gt.createLinearGradient(X - 160, 0, X - 60, 0); er.addColorStop(0, "rgba(0,0,0,1)"); er.addColorStop(1, "rgba(0,0,0,0)");
    gt.fillStyle = er; gt.fillRect(r.left - 200, r.top - 40, X - 60 - (r.left - 200), r.height + 80);
    gt.restore();
  }
}
function flyEquation() {
  const m = eqbox.querySelector(".gx-m"); if (!m) return;
  eqbox.classList.add("gx-fly");
  const pageFormula = document.querySelector(".hero .score .formula");
  if (!pageFormula || !pageFormula.getBoundingClientRect().width) { m.style.opacity = "0"; return; }
  const tr = pageFormula.getBoundingClientRect(), mr = m.getBoundingClientRect();
  const ink = (m.querySelector(".katex-display > .katex .katex-html") || m).getBoundingClientRect();
  if (!tr.width || !ink.width) return;
  const s = Math.min(tr.width / ink.width, tr.height / ink.height);
  const dx = tr.left + tr.width / 2 - (mr.left + (ink.left - mr.left + ink.width / 2) * s);
  const dy = tr.top + tr.height / 2 - (mr.top + (ink.top - mr.top + ink.height / 2) * s);
  m.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${s.toFixed(4)})`;
}

/* ---------------- HUD ---------------- */
const NAMES = [L3("Planck length", "Planck uzunluğu", "Planck-Länge"), L3("Horizon", "Ufuk", "Horizont"), L3("Curvature", "Eğrilik", "Krümmung"), L3("Holography", "Holografi", "Holografie"),
  L3("Form base", "Ana form", "Grundform"), L3("Membrane", "Zar", "Membran"), L3("Minimal surface", "Minimal yüzey", "Minimalfläche"), L3("Möbius strip", "Möbius şeridi", "Möbiusband"), "Torus", "Jacobian", L3("Hessian", "Hessian", "Hesse"), L3("Classes", "Sınıflar", "Klassen"), L3("Fractal", "Fraktal", "Fraktal"), "Form B"];
const SCALE = ["10⁻³⁵ m", "10⁴ m", "10⁴ m", "AdS₃", "10⁴ m · Ankara", "a = 0.8", "a = 1", "R = 1 · w = 0.45", "R = 1 · r = 0.42", "F : R² → R²", "f : R² → R", "10⁴ m", `10³ m · ${L3("fabric", "doku", "Gefüge")}`, "10⁴ m"];
$(".gx-bl").innerHTML = NAMES.map(() => `<i class="gx-seg"><i></i></i>`).join("") + `<span class="gx-name"></span>`;
const segs = [...dlg.querySelectorAll(".gx-seg > i")];
const PARAMS = [`ħ = 1.0546 × 10⁻³⁴ · G = 6.6743 × 10⁻¹¹ · c = 2.9979 × 10⁸ (SI)`, "k = 1.3806 × 10⁻²³ J/K · M☉ = 1.9885 × 10³⁰ kg", L3("conceptual paths, not geodesics · embedding of the equatorial slice", "temsili yollar, jeodezik değil · ekvator kesitinin gömmesi", "schematische Wege, keine Geodäten · Einbettung des Äquatorschnitts"),
  L3("Poincaré disk · rings of equal hyperbolic distance", "Poincaré diski · eşit hiperbolik uzaklık halkaları", "Poincaré-Scheibe · Ringe gleicher hyperbolischer Distanz"), `D = 0.08 · r = 0.025 · ${UW}×${UH} · Euler · floor 0.002 · ${L3("synthetic seeds", "sentetik tohumlar", "synthetische Keime")}`, `c = 0.9 · n = 1…4 · ${DXN}×${DYN} ${L3("columns", "sütun", "Säulen")} · J₀ ${L3("by quadrature", "sayısal integralle", "per Quadratur")}`, `${L3("64 × 24 tiles", "64 × 24 karo", "64 × 24 Kacheln")} · v ∈ [−1.45, 1.45] · ${L3("colour = K", "renk = K", "Farbe = K")}`,
  `u ∈ [0, 2π] · v ∈ [−0.45, 0.45] · ${L3("one boundary, χ = 0", "tek sınır, χ = 0", "ein Rand, χ = 0")}`, `K ∈ [${(-1 / (.42 * .58)).toFixed(3)}, ${(1 / (.42 * 1.42)).toFixed(3)}] · ${L3("colour = sign of K", "renk = K’nin işareti", "Farbe = Vorzeichen von K")}`, `${JXN}×${JYN} ${L3("tiles", "karo", "Kacheln")} · k = 0.9 · ${L3("colour = det J · dashed = J·cell", "renk = det J · kesikli = J·hücre", "Farbe = det J · gestrichelt = J·Zelle")}`,
  `${HXN}×${HYN} ${L3("tiles", "karo", "Kacheln")} · ${L3("colour = curvature class · arrows = ∇f", "renk = eğrilik sınıfı · oklar = ∇f", "Farbe = Krümmungsklasse · Pfeile = ∇f")}`,
  `δ = 0.1 · W: ${L3("rook", "kenar komşuluğu", "Rook")} · ${L3("tower height = u(t₁) with seeded variation (schematic)", "kule yüksekliği = u(t₁), tohumlu çeşitleme (şematik)", "Turmhöhe = u(t₁) mit Saat-Variation (schematisch)")}`, `${SW}×${SH} · ${L3("box sizes 64 → 4", "kutu boyları 64 → 4", "Boxgrößen 64 → 4")}`, ""];
let lastI = -1;
function hudFrame(t) {
  const i = sceneAt(t);
  if (i !== lastI) { lastI = i; $(".gx-phase").textContent = NAMES[i]; $(".gx-name").textContent = `${String(i + 1).padStart(2, "0")} / ${NAMES.length} · ${NAMES[i]}`; $(".gx-params").textContent = PARAMS[i]; }
  const ts = [T.planck, T.horizon, T.einstein, T.rt, T.base, T.drum, T.minimal, T.mobius, T.torus, T.jac, T.hes, T.cls, T.fractal, T.formb, T.flip0];
  segs.forEach((s, k) => s.style.transform = `scaleX(${span(t, ts[k], ts[k + 1]).toFixed(3)})`);
  $(".gx-clock").textContent = `t = ${t.toFixed(3)} s`;
  $(".gx-scale").textContent = `${L3("scale", "ölçek", "Maßstab")} ≈ ${SCALE[i]}`;
  const showC = t > T.base - .4 && t < T.base + 1.6, kk = sci(span(t, T.base - .4, T.base + .6));
  const scr = v => (kk < 1 ? v * kk + (1 - kk) * rand() * 90 : v).toFixed(2).padStart(5, "0");
  $(".gx-lat").textContent = `${scr(39.89)}° ${L3("N", "K", "N")}`; $(".gx-lon").textContent = `${scr(32.78)}° ${L3("E", "D", "O")}`; $(".gx-coord-note").textContent = "Ankara";
  $(".gx-coord").classList.toggle("gx-off", !showC);
  dlg.querySelectorAll(".gx-cross").forEach(c => c.classList.toggle("gx-off", t > 1.4 && !showC));
  hud.classList.toggle("gx-off", t > T.c0 + .1);
    $(".gx-ctl").classList.toggle("gx-off", t > T.c0 + .1);
  if (t < T.fly) showScene(i);
}

/* ---------------- the spark: Planck cell → brand dot ---------------- */
let flyFrom = [VW / 2, VH / 2];
function sparkFrame(t) {
  let x = VW / 2, y = VH / 2, s = 1, o = 0;
  if (t < T.spk0) {
    const ig = span(t, .2, .7);
    s = t < .2 ? .6 + .4 * sci(span(t, .05, .2)) : 1 + 1.8 * Math.sin(Math.PI * Math.min(1, ig * 1.4)) * (1 - ig);
    const p = project(MVP, 0, funnel(0) * W.S + HGT * .9 + (TILT ? .0 : 0), 0); x = p[0]; y = p[1];
    o = (t < .2 ? sci(span(t, .05, .2)) : 1) * (1 - .6 * W.Hz) * (1 - .4 * W.K) ; flyFrom = [x, y];
  } else {
    const r = pageDot && pageDot.getBoundingClientRect().width ? pageDot.getBoundingClientRect() : { left: 40, top: 30, width: 4, height: 18 };
    const tx = r.left + r.width / 2, ty = r.top + r.height * .74, k = sci(span(t, T.spk0, T.spk1)), ax = (flyFrom[0] + tx) / 2 + 60, ay = Math.min(flyFrom[1], ty) - 120, ik = 1 - k;
    x = ik*ik*flyFrom[0] + 2*ik*k*ax + k*k*tx; y = ik*ik*flyFrom[1] + 2*ik*k*ay + k*k*ty; s = lerp(1, .7, k); o = 1 - span(t, T.spk1 - .05, T.spk1 + .35);
  }
  spark.style.opacity = o.toFixed(3);
  spark.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${s.toFixed(3)})`;
  if (t >= T.spk0 && t < T.spk1 + .1) { trail.push([x, y]); if (trail.length > 22) trail.shift(); } else if (t >= T.spk1 + .1) trail.length = 0;
  if (trail.length > 2) {
    gt.save(); gt.globalCompositeOperation = ADD(); gt.lineCap = "round";
    for (let i = 1; i < trail.length; i++) { const k = i / trail.length; gt.strokeStyle = rgba(PAL.a, .75 * k); gt.lineWidth = 3.5 * k; gt.beginPath(); gt.moveTo(trail[i - 1][0], trail[i - 1][1]); gt.lineTo(trail[i][0], trail[i][1]); gt.stroke(); }
    gt.restore();
  }
  if (t >= T.spk1 - .05 && t < T.spk1 + .9) {
    const k = sci(span(t, T.spk1 - .05, T.spk1 + .9)), r = pageDot && pageDot.getBoundingClientRect();
    if (r && r.width) { const cx = r.left + r.width / 2, cy = r.top + r.height * .74; gt.save(); for (const [d, w] of [[0, 1.4], [.12, 1]]) { const kk = clamp(k - d); gt.strokeStyle = rgba(PAL.a, .9 * (1 - kk)); gt.lineWidth = w; gt.beginPath(); gt.arc(cx, cy, 3 + 34 * kk, 0, 6.283); gt.stroke(); } gt.restore(); }
  }
}
const trail = [];

/* ---------------- the hand-off ---------------- */
function startFlip(t, rate) {
  if (flipAt !== null) return;
  flipAt = t; flipRate = rate; const c = project(MVP, 0, 0, 0); flipOrigin = [c[0], c[1]];
  stage.style.background = "transparent";
}
function flipFrame(t) {
  const pr = flipProg(t), k = pr / FLIP_TOTAL;
  /* the flown equation leaves exactly when the tile over the hero's own Form B turns */
  const f = document.querySelector(".hero .score .formula"), r = f && f.getBoundingClientRect();
  const d = r && r.width ? Math.hypot(r.left + r.width / 2 - flipOrigin[0], r.top + r.height / 2 - flipOrigin[1]) / Math.hypot(VW, VH) * 1.15 : .3;
  eqbox.style.opacity = (1 - clamp((pr - d) / .35)).toFixed(3);
  return k;
}

/* ---------------- main loop ---------------- */
let t = 0, last = performance.now(), raf = 0, acc = 0, gacc = 0, waveR = 0, flags = {}, exiting = null, closed = false;
const once = (k, f) => { if (!flags[k]) { flags[k] = 1; f(); } };
function simulate(dt) {
  /* governing form: parameters follow the manuscript's three forms */
  if (t >= T.drum) { FP.kap = .0012 * up(t, T.drum, .5); FP.lam = .06 * up(t, T.drum, .5); }
  if (t >= T.formb) FP.beta = 4 * up(t, T.formb, .5);
  const uspf = t < T.base ? 0 : t < T.drum ? 2 : t < T.cls ? .3 : .2;
  acc += uspf * dt * 60;
  for (const s of SEEDS) if (!s.done && t >= s.t) { s.done = 1; stepForm([s.x, s.y, s.r, 1]); }
  let n = Math.min(24, Math.floor(acc)); acc -= n; while (n-- > 0) stepForm();
  /* the Jacobi sweep, 48 sweeps across the inverse scene */
  if (t >= T.drum) once("u0", () => { A_CUR = A_RAW.slice(); while (jac.m < 48) jacobiSweep(); uploadA(); U0 = readU(); });
  if (t >= T.cls) once("cls", classify);
  /* street fabric */
  const gspf = t < T.fractal ? 0 : t < T.m0 ? 44 : t < T.m1 ? 10 : t < T.end ? 3 : 1;
  gacc += gspf * dt * 60;
  let gn = Math.min(64, Math.floor(gacc)); gacc -= gn;
  if (t > WAVE.t0 && waveR < WAVE.r1) { const r = WAVE.r1 * meas(span(t, WAVE.t0, WAVE.t1)); stepGS([r, Math.max(.02, (r - waveR) * 1.6), 1]); gn--; waveR = r; }
  while (gn-- > 0) stepGS([waveR, 0, 0]);
  if (t >= T.m0) once("measure", measure);
}
function frame(now) {
  if (closed) return;
  const dt = Math.min(.05, (now - last) / 1000); last = now; t += dt;
  if (!exiting) simulate(dt);
  render(t);
  g.clearRect(0, 0, VW, VH); gt.clearRect(0, 0, VW, VH);
  if (!exiting) {
    drawHorizon(t); drawPaths(t); drawRT(t); drawJac(t); drawHes(t); drawMeasure(t); drawPlate(t);
    if (t >= T.c0) { once("parts", buildParticles); drawParticles(t); }
    if (t >= T.fly) once("fly", flyEquation);
    hudFrame(t); sparkFrame(t);
    if (t >= T.flip0) startFlip(t, 1);
    if (flipFrame(t) >= 1 && t >= T.end) return finish();
  } else {
    startFlip(t, 1.9);
    spark.style.opacity = "0"; hud.classList.add("gx-off"); $(".gx-ctl").classList.add("gx-off");
    if (flipFrame(t) >= 1) return finish();
  }
  raf = requestAnimationFrame(frame);
}
function skip() { if (exiting || closed) return; exiting = t; }
function finish() {
  if (closed) return; closed = true;
  cancelAnimationFrame(raf);
  try { sessionStorage.setItem("genesis-seen", "1"); } catch (e) {}
  dlg.close(); dlg.remove();
  html.classList.remove("genesis-on");
  const lose = gl.getExtension("WEBGL_lose_context"); if (lose) lose.loseContext();
  if (PROTO) {
    const b = document.createElement("button"); b.className = "genesis-replay"; b.type = "button"; b.textContent = "↺ " + L3("Replay intro · prototype", "Girişi tekrar oynat · prototip", "Intro wiederholen · Prototyp");
    b.addEventListener("click", () => location.reload()); document.body.appendChild(b);
  }
}

const start = () => {
  if (!isNaN(AT)) {
    const dt = 1 / 60;
    const run = () => { if (t < AT && !closed) { frame(last + dt * 1000); cancelAnimationFrame(raf); last += dt * 1000; setTimeout(run, 0); } else { window.__gxReady = true; } };
    last = performance.now(); run(); return;
  }
  last = performance.now(); raf = requestAnimationFrame(frame);
};
(document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start);
})();
