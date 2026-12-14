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
const TEX = {"planckLength":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi mathvariant=\"normal\">ℓ</mi><mi>P</mi></msub><mo>=</mo><msqrt><mfrac><mrow><mi mathvariant=\"normal\">ℏ</mi><mi>G</mi></mrow><msup><mi>c</mi><mn>3</mn></msup></mfrac></msqrt></mrow><annotation encoding=\"application/x-tex\">\\ell_P = \\sqrt{\\frac{\\hbar G}{c^{3}}}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.8444em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord\">ℓ</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.13889em;\">P</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.44em;vertical-align:-0.7662em;\"></span><span class=\"mord sqrt\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.6738em;\"><span class=\"svg-align\" style=\"top:-4.4em;\"><span class=\"pstrut\" style=\"height:4.4em;\"></span><span class=\"mord\" style=\"padding-left:1em;\"><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3659em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7401em;\"><span style=\"top:-2.989em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">3</span></span></span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">ℏ</span><span class=\"mord mathnormal\">G</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span><span style=\"top:-3.6338em;\"><span class=\"pstrut\" style=\"height:4.4em;\"></span><span class=\"hide-tail\" style=\"min-width:1.02em;height:2.48em;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width='400em' height='2.48em' viewBox='0 0 400000 2592' preserveAspectRatio='xMinYMin slice'><path d='M424,2478\nc-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514\nc0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20\ns-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121\ns209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081\nl0 -0c4,-6.7,10,-10,18,-10 H400000\nv40H1014.6\ns-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185\nc-2,6,-10,9,-24,9\nc-8,0,-12,-0.7,-12,-2z M1001 80\nh400000v40h-400000z'/></svg></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7662em;\"><span></span></span></span></span></span></span></span></span></span>","bhEntropy":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>S</mi><mrow><mi>B</mi><mi>H</mi></mrow></msub><mo>=</mo><mfrac><mrow><msub><mi>k</mi><mi>B</mi></msub><msup><mi>c</mi><mn>3</mn></msup><mi>A</mi></mrow><mrow><mn>4</mn><mi>G</mi><mi mathvariant=\"normal\">ℏ</mi></mrow></mfrac><mo>=</mo><msub><mi>k</mi><mi>B</mi></msub><mfrac><mi>A</mi><mrow><mn>4</mn><msubsup><mi mathvariant=\"normal\">ℓ</mi><mi>P</mi><mn>2</mn></msubsup></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">S_{BH} = \\frac{k_B c^3 A}{4G\\hbar} = k_B\\frac{A}{4\\ell_P^2}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.8333em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">S</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:-0.0576em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05017em;\">B</span><span class=\"mord mathnormal mtight\" style=\"margin-right:0.08125em;\">H</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.1771em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.4911em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">4</span><span class=\"mord mathnormal\">G</span><span class=\"mord\">ℏ</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05017em;\">B</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8141em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">3</span></span></span></span></span></span></span></span><span class=\"mord mathnormal\">A</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.3399em;vertical-align:-0.9795em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05017em;\">B</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3603em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">4</span><span class=\"mord\"><span class=\"mord\">ℓ</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7959em;\"><span style=\"top:-2.4065em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.13889em;\">P</span></span></span><span style=\"top:-3.0448em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2935em;\"><span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">A</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.9795em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","hawking":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>T</mi><mi>H</mi></msub><mo>=</mo><mfrac><mrow><mi mathvariant=\"normal\">ℏ</mi><msup><mi>c</mi><mn>3</mn></msup></mrow><mrow><mn>8</mn><mi>π</mi><mi>G</mi><mi>M</mi><msub><mi>k</mi><mi>B</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">T_H = \\frac{\\hbar c^3}{8\\pi G M k_B}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.8333em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.13889em;\">T</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:-0.1389em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.08125em;\">H</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.3271em;vertical-align:-0.836em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.4911em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">8</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">π</span><span class=\"mord mathnormal\" style=\"margin-right:0.10903em;\">GM</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05017em;\">B</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">ℏ</span><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8141em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">3</span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.836em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","einstein":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>G</mi><mrow><mi>μ</mi><mi>ν</mi></mrow></msub><mo>+</mo><mi mathvariant=\"normal\">Λ</mi><msub><mi>g</mi><mrow><mi>μ</mi><mi>ν</mi></mrow></msub><mo>=</mo><mfrac><mrow><mn>8</mn><mi>π</mi><mi>G</mi></mrow><msup><mi>c</mi><mn>4</mn></msup></mfrac><msub><mi>T</mi><mrow><mi>μ</mi><mi>ν</mi></mrow></msub><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msub><mi>G</mi><mrow><mi>μ</mi><mi>ν</mi></mrow></msub><mo>=</mo><msub><mi>R</mi><mrow><mi>μ</mi><mi>ν</mi></mrow></msub><mo>−</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mi>R</mi><msub><mi>g</mi><mrow><mi>μ</mi><mi>ν</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">G_{\\mu\\nu} + \\Lambda g_{\\mu\\nu} = \\frac{8\\pi G}{c^4}T_{\\mu\\nu}, \\qquad G_{\\mu\\nu} = R_{\\mu\\nu} - \\tfrac{1}{2}R g_{\\mu\\nu}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">G</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.06366em;\">μν</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mord\">Λ</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">g</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.06366em;\">μν</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.0463em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3603em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7401em;\"><span style=\"top:-2.989em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">4</span></span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">8</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">π</span><span class=\"mord mathnormal\">G</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.13889em;\">T</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.1389em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.06366em;\">μν</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">G</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.06366em;\">μν</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0077em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.06366em;\">μν</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.1901em;vertical-align:-0.345em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8451em;\"><span style=\"top:-2.655em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.394em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">1</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.345em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">g</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.06366em;\">μν</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span></span></span></span></span>","geodesic":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mfrac><mrow><msup><mi>d</mi><mn>2</mn></msup><msup><mi>x</mi><mi>μ</mi></msup></mrow><mrow><mi>d</mi><msup><mi>τ</mi><mn>2</mn></msup></mrow></mfrac><mo>+</mo><msubsup><mi mathvariant=\"normal\">Γ</mi><mrow><mi>α</mi><mi>β</mi></mrow><mi>μ</mi></msubsup><mfrac><mrow><mi>d</mi><msup><mi>x</mi><mi>α</mi></msup></mrow><mrow><mi>d</mi><mi>τ</mi></mrow></mfrac><mfrac><mrow><mi>d</mi><msup><mi>x</mi><mi>β</mi></msup></mrow><mrow><mi>d</mi><mi>τ</mi></mrow></mfrac><mo>=</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">\\frac{d^2x^\\mu}{d\\tau^2} + \\Gamma^\\mu_{\\alpha\\beta}\\frac{dx^\\alpha}{d\\tau}\\frac{dx^\\beta}{d\\tau} = 0</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:2.1771em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.4911em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.1132em;\">τ</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7401em;\"><span style=\"top:-2.989em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8141em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.6644em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">μ</span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.2121em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mord\">Γ</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7823em;\"><span style=\"top:-2.3987em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.0037em;\">α</span><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05278em;\">β</span></span></span></span><span style=\"top:-3.1809em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">μ</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.4374em;\"><span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"mord mathnormal\" style=\"margin-right:0.1132em;\">τ</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.6644em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.0037em;\">α</span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.5261em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"mord mathnormal\" style=\"margin-right:0.1132em;\">τ</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8491em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05278em;\">β</span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">0</span></span></span></span></span>","ryuTakayanagi":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>S</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">a</mi></mrow><mo stretchy=\"false\">(</mo><msub><mi>γ</mi><mi>A</mi></msub><mo stretchy=\"false\">)</mo></mrow><mrow><mn>4</mn><msub><mi>G</mi><mi>N</mi></msub><mi mathvariant=\"normal\">ℏ</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">S(A) = \\frac{\\mathrm{Area}(\\gamma_A)}{4G_N\\hbar}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">S</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">A</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.263em;vertical-align:-0.836em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.427em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">4</span><span class=\"mord\"><span class=\"mord mathnormal\">G</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.10903em;\">N</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord\">ℏ</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathrm\">Area</span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05556em;\">γ</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:-0.0556em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">A</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.836em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","formBase":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><mi>u</mi></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>t</mi></mrow></mfrac><mtext>  </mtext><mo>=</mo><mtext>  </mtext><mi>D</mi><mtext> </mtext><msup><mi mathvariant=\"normal\">∇</mi><mn>2</mn></msup><mi>u</mi><mtext>  </mtext><mo>+</mo><mtext>  </mtext><mi>r</mi><mtext> </mtext><mi>u</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mi>u</mi><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">\\frac{\\partial u}{\\partial t} \\;=\\; D\\,\\nabla^{2} u \\;+\\; r\\,u(1-u)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:2.0574em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">t</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">u</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.9474em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">D</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord\">∇</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span><span class=\"mord mathnormal\">u</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mopen\">(</span><span class=\"mord\">1</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mclose\">)</span></span></span></span></span>","invRaw":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>A</mi><mrow><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">w</mi></mrow></msub><mo stretchy=\"false\">(</mo><mi>i</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>min</mi><mo>⁡</mo><mtext> ⁣</mtext><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">(</mo><mn>1</mn><mo separator=\"true\">,</mo><mtext> </mtext><mi>max</mi><mo>⁡</mo><mtext> ⁣</mtext><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">(</mo><mn>0</mn><mo separator=\"true\">,</mo><mtext> </mtext><mfrac><mrow><munder><mo>∑</mo><mrow><mi>τ</mi><mo>∈</mo><msub><mi mathvariant=\"script\">T</mi><mi>i</mi></msub></mrow></munder><msub><mi>c</mi><mi>τ</mi></msub><mo stretchy=\"false\">(</mo><mi>i</mi><mo stretchy=\"false\">)</mo><mtext> </mtext><msub><mi>g</mi><mi>τ</mi></msub><mo stretchy=\"false\">(</mo><mi>i</mi><mo stretchy=\"false\">)</mo></mrow><mrow><munder><mo>∑</mo><mrow><mi>τ</mi><mo>∈</mo><msub><mi mathvariant=\"script\">T</mi><mi>i</mi></msub></mrow></munder><msub><mi>c</mi><mi>τ</mi></msub><mo stretchy=\"false\">(</mo><mi>i</mi><msup><mo stretchy=\"false\">)</mo><mn>2</mn></msup><mo>+</mo><mi>ε</mi></mrow></mfrac><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">)</mo><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">)</mo></mrow><annotation encoding=\"application/x-tex\">A_{\\mathrm{raw}}(i)=\\min\\!\\Bigg(1,\\ \\max\\!\\Bigg(0,\\ \\frac{\\sum_{\\tau\\in\\mathcal{T}_i}c_\\tau(i)\\,g_\\tau(i)}{\\sum_{\\tau\\in\\mathcal{T}_i}c_\\tau(i)^{2}+\\varepsilon}\\Bigg)\\Bigg)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">A</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\"><span class=\"mord mathrm mtight\" style=\"margin-right:0.01389em;\">raw</span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">i</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:3em;vertical-align:-1.25em;\"></span><span class=\"mop\">min</span><span class=\"mspace\" style=\"margin-right:-0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"delimsizing size4\">(</span></span><span class=\"mord\">1</span><span class=\"mpunct\">,</span><span class=\"mspace\"> </span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">max</span><span class=\"mspace\" style=\"margin-right:-0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"delimsizing size4\">(</span></span><span class=\"mord\">0</span><span class=\"mpunct\">,</span><span class=\"mspace\"> </span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.5398em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\"><span class=\"mop op-symbol small-op\" style=\"position:relative;top:0em;\">∑</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1786em;\"><span style=\"top:-2.4003em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.1132em;\">τ</span><span class=\"mrel mtight\">∈</span><span class=\"mord mtight\"><span class=\"mord mathcal mtight\" style=\"margin-right:0.25417em;\">T</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3281em;\"><span style=\"top:-2.357em;margin-left:-0.2542em;margin-right:0.0714em;\"><span class=\"pstrut\" style=\"height:2.5em;\"></span><span class=\"sizing reset-size3 size1 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.143em;\"><span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3998em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.1132em;\">τ</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">i</span><span class=\"mclose\"><span class=\"mclose\">)</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7401em;\"><span style=\"top:-2.989em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord mathnormal\">ε</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.7898em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\"><span class=\"mop op-symbol small-op\" style=\"position:relative;top:0em;\">∑</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1786em;\"><span style=\"top:-2.4003em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.1132em;\">τ</span><span class=\"mrel mtight\">∈</span><span class=\"mord mtight\"><span class=\"mord mathcal mtight\" style=\"margin-right:0.25417em;\">T</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3281em;\"><span style=\"top:-2.357em;margin-left:-0.2542em;margin-right:0.0714em;\"><span class=\"pstrut\" style=\"height:2.5em;\"></span><span class=\"sizing reset-size3 size1 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.143em;\"><span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3998em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.1132em;\">τ</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">i</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">g</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.1132em;\">τ</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">i</span><span class=\"mclose\">)</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.0858em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mord\"><span class=\"delimsizing size4\">)</span></span><span class=\"mord\"><span class=\"delimsizing size4\">)</span></span></span></span></span></span>","jacobi":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msup><mi>A</mi><mrow><mo stretchy=\"false\">(</mo><mi>m</mi><mo>+</mo><mn>1</mn><mo stretchy=\"false\">)</mo></mrow></msup><mo stretchy=\"false\">(</mo><mi>i</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>min</mi><mo>⁡</mo><mtext> ⁣</mtext><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">(</mo><mn>1</mn><mo separator=\"true\">,</mo><mtext> </mtext><mi>max</mi><mo>⁡</mo><mtext> ⁣</mtext><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">(</mo><mn>0</mn><mo separator=\"true\">,</mo><mtext> </mtext><mfrac><mrow><msub><mi>A</mi><mrow><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">w</mi></mrow></msub><mo stretchy=\"false\">(</mo><mi>i</mi><mo stretchy=\"false\">)</mo><mo>+</mo><mi>α</mi><munder><mo>∑</mo><mrow><mi>j</mi><mo>∼</mo><mi>i</mi></mrow></munder><msup><mover accent=\"true\"><mi>A</mi><mo>~</mo></mover><mrow><mo stretchy=\"false\">(</mo><mi>m</mi><mo stretchy=\"false\">)</mo></mrow></msup><mo stretchy=\"false\">(</mo><mi>j</mi><mo stretchy=\"false\">)</mo></mrow><mrow><mn>1</mn><mo>+</mo><mn>4</mn><mi>α</mi></mrow></mfrac><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">)</mo><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">)</mo></mrow><annotation encoding=\"application/x-tex\">A^{(m+1)}(i)=\\min\\!\\Bigg(1,\\ \\max\\!\\Bigg(0,\\ \\frac{A_{\\mathrm{raw}}(i)+\\alpha\\sum_{j\\sim i}\\tilde{A}^{(m)}(j)}{1+4\\alpha}\\Bigg)\\Bigg)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1.188em;vertical-align:-0.25em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">A</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.938em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mopen mtight\">(</span><span class=\"mord mathnormal mtight\">m</span><span class=\"mbin mtight\">+</span><span class=\"mord mtight\">1</span><span class=\"mclose mtight\">)</span></span></span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">i</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:3em;vertical-align:-1.25em;\"></span><span class=\"mop\">min</span><span class=\"mspace\" style=\"margin-right:-0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"delimsizing size4\">(</span></span><span class=\"mord\">1</span><span class=\"mpunct\">,</span><span class=\"mspace\"> </span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">max</span><span class=\"mspace\" style=\"margin-right:-0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"delimsizing size4\">(</span></span><span class=\"mord\">0</span><span class=\"mpunct\">,</span><span class=\"mspace\"> </span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.746em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">1</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\">4</span><span class=\"mord mathnormal\" style=\"margin-right:0.0037em;\">α</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.8258em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">A</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\"><span class=\"mord mathrm mtight\" style=\"margin-right:0.01389em;\">raw</span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">i</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.0037em;\">α</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\"><span class=\"mop op-symbol small-op\" style=\"position:relative;top:0em;\">∑</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.162em;\"><span style=\"top:-2.4003em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span><span class=\"mrel mtight\">∼</span><span class=\"mord mathnormal mtight\">i</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.4358em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord accent\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.9202em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\">A</span></span><span style=\"top:-3.6023em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.1111em;\"><span class=\"mord\">~</span></span></span></span></span></span></span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.888em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mopen mtight\">(</span><span class=\"mord mathnormal mtight\">m</span><span class=\"mclose mtight\">)</span></span></span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.05724em;\">j</span><span class=\"mclose\">)</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7693em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mord\"><span class=\"delimsizing size4\">)</span></span><span class=\"mord\"><span class=\"delimsizing size4\">)</span></span></span></span></span></span>","formA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><mi>u</mi></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>t</mi></mrow></mfrac><mtext>  </mtext><mo>=</mo><mtext>  </mtext><mi>D</mi><mtext> </mtext><msup><mi mathvariant=\"normal\">∇</mi><mn>2</mn></msup><mi>u</mi><mtext>  </mtext><mo>+</mo><mtext>  </mtext><mi>r</mi><mtext> </mtext><mi>u</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mi>u</mi><mo stretchy=\"false\">)</mo><mtext>  </mtext><mo>+</mo><mtext>  </mtext><mi>κ</mi><mtext> </mtext><mi>A</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo separator=\"true\">,</mo><mi>y</mi><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mi>u</mi><mo stretchy=\"false\">)</mo><mtext>  </mtext><mo>−</mo><mtext>  </mtext><mi>λ</mi><mtext> </mtext><mi>B</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo separator=\"true\">,</mo><mi>y</mi><mo stretchy=\"false\">)</mo><mi>u</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\partial u}{\\partial t} \\;=\\; D\\,\\nabla^{2} u \\;+\\; r\\,u(1-u) \\;+\\; \\kappa\\,A(x,y)(1-u) \\;-\\; \\lambda\\,B(x,y)u</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:2.0574em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">t</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">u</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.9474em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">D</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord\">∇</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span><span class=\"mord mathnormal\">u</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mopen\">(</span><span class=\"mord\">1</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">κ</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">A</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">x</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span><span class=\"mclose\">)</span><span class=\"mopen\">(</span><span class=\"mord\">1</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">λ</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.05017em;\">B</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">x</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span><span class=\"mclose\">)</span><span class=\"mord mathnormal\">u</span></span></span></span></span>","class":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>c</mi><mi>i</mi></msub><mo>=</mo><mrow><mo fence=\"true\">{</mo><mtable rowspacing=\"0.36em\" columnalign=\"left left\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mtext>decline</mtext></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"false\">(</mo><msub><mi>t</mi><mn>1</mn></msub><mo stretchy=\"false\">)</mo><mo>−</mo><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"false\">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy=\"false\">)</mo><mo>&lt;</mo><mo>−</mo><mi>δ</mi><mo separator=\"true\">,</mo></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mtext>stable</mtext></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo stretchy=\"false\">∣</mo><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"false\">(</mo><msub><mi>t</mi><mn>1</mn></msub><mo stretchy=\"false\">)</mo><mo>−</mo><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"false\">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">∣</mo><mo>≤</mo><mi>δ</mi><mo separator=\"true\">,</mo></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mtext>growth</mtext></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"false\">(</mo><msub><mi>t</mi><mn>1</mn></msub><mo stretchy=\"false\">)</mo><mo>−</mo><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"false\">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy=\"false\">)</mo><mo>&gt;</mo><mi>δ</mi><mo separator=\"true\">,</mo></mrow></mstyle></mtd></mtr></mtable></mrow><mspace width=\"2em\"/><mi>δ</mi><mo>=</mo><mn>0.1</mn><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>i</mi><mo>∈</mo><msubsup><mi mathvariant=\"normal\">Ω</mi><mi>b</mi><mrow><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">d</mi></mrow></msubsup></mrow><annotation encoding=\"application/x-tex\">c_i=\\begin{cases}\\text{decline} &amp; x_i(t_1)-x_i(t_0)&lt;-\\delta,\\\\ \\text{stable} &amp; \\lvert x_i(t_1)-x_i(t_0)\\rvert\\le\\delta,\\\\ \\text{growth} &amp; x_i(t_1)-x_i(t_0)&gt;\\delta,\\end{cases}\\qquad \\delta=0.1,\\quad i\\in\\Omega_b^{\\mathrm{land}}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.5806em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:4.32em;vertical-align:-1.91em;\"></span><span class=\"minner\"><span class=\"mopen\"><span class=\"delimsizing mult\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:2.35em;\"><span style=\"top:-2.2em;\"><span class=\"pstrut\" style=\"height:3.15em;\"></span><span class=\"delimsizinginner delim-size4\"><span>⎩</span></span></span><span style=\"top:-2.192em;\"><span class=\"pstrut\" style=\"height:3.15em;\"></span><span style=\"height:0.316em;width:0.8889em;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width='0.8889em' height='0.316em' style='width:0.8889em' viewBox='0 0 888.89 316' preserveAspectRatio='xMinYMin'><path d='M384 0 H504 V316 H384z M384 0 H504 V316 H384z'/></svg></span></span><span style=\"top:-3.15em;\"><span class=\"pstrut\" style=\"height:3.15em;\"></span><span class=\"delimsizinginner delim-size4\"><span>⎨</span></span></span><span style=\"top:-4.292em;\"><span class=\"pstrut\" style=\"height:3.15em;\"></span><span style=\"height:0.316em;width:0.8889em;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width='0.8889em' height='0.316em' style='width:0.8889em' viewBox='0 0 888.89 316' preserveAspectRatio='xMinYMin'><path d='M384 0 H504 V316 H384z M384 0 H504 V316 H384z'/></svg></span></span><span style=\"top:-4.6em;\"><span class=\"pstrut\" style=\"height:3.15em;\"></span><span class=\"delimsizinginner delim-size4\"><span>⎧</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.85em;\"><span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mtable\"><span class=\"col-align-l\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:2.41em;\"><span style=\"top:-4.41em;\"><span class=\"pstrut\" style=\"height:3.008em;\"></span><span class=\"mord\"><span class=\"mord text\"><span class=\"mord\">decline</span></span></span></span><span style=\"top:-2.97em;\"><span class=\"pstrut\" style=\"height:3.008em;\"></span><span class=\"mord\"><span class=\"mord text\"><span class=\"mord\">stable</span></span></span></span><span style=\"top:-1.53em;\"><span class=\"pstrut\" style=\"height:3.008em;\"></span><span class=\"mord\"><span class=\"mord text\"><span class=\"mord\">growth</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.91em;\"><span></span></span></span></span></span><span class=\"arraycolsep\" style=\"width:1em;\"></span><span class=\"col-align-l\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:2.41em;\"><span style=\"top:-4.41em;\"><span class=\"pstrut\" style=\"height:3.008em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">t</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">t</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">&lt;</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mord\">−</span><span class=\"mord mathnormal\" style=\"margin-right:0.03785em;\">δ</span><span class=\"mpunct\">,</span></span></span><span style=\"top:-2.97em;\"><span class=\"pstrut\" style=\"height:3.008em;\"></span><span class=\"mord\"><span class=\"mopen\">∣</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">t</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">t</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)∣</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≤</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03785em;\">δ</span><span class=\"mpunct\">,</span></span></span><span style=\"top:-1.53em;\"><span class=\"pstrut\" style=\"height:3.008em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">t</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">t</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">&gt;</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03785em;\">δ</span><span class=\"mpunct\">,</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.91em;\"><span></span></span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03785em;\">δ</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.854em;vertical-align:-0.1944em;\"></span><span class=\"mord\">0.1</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:1em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">i</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">∈</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.1461em;vertical-align:-0.247em;\"></span><span class=\"mord\"><span class=\"mord\">Ω</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8991em;\"><span style=\"top:-2.453em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">b</span></span></span><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\"><span class=\"mord mathrm mtight\">land</span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.247em;\"><span></span></span></span></span></span></span></span></span></span></span>","moran":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>I</mi><mo>=</mo><mfrac><mi>n</mi><msub><mi>S</mi><mn>0</mn></msub></mfrac><mfrac><mrow><munder><mo>∑</mo><mi>i</mi></munder><munder><mo>∑</mo><mi>j</mi></munder><msub><mi>w</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mtext> </mtext><mo stretchy=\"false\">(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><mover accent=\"true\"><mi>x</mi><mo>ˉ</mo></mover><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><msub><mi>x</mi><mi>j</mi></msub><mo>−</mo><mover accent=\"true\"><mi>x</mi><mo>ˉ</mo></mover><mo stretchy=\"false\">)</mo></mrow><mrow><munder><mo>∑</mo><mi>i</mi></munder><mo stretchy=\"false\">(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><mover accent=\"true\"><mi>x</mi><mo>ˉ</mo></mover><msup><mo stretchy=\"false\">)</mo><mn>2</mn></msup></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">I=\\frac{n}{S_0}\\frac{\\sum_i\\sum_j w_{ij}\\,(x_i-\\bar{x})(x_j-\\bar{x})}{\\sum_i (x_i-\\bar{x})^{2}}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07847em;\">I</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.5615em;vertical-align:-0.9857em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.1076em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">S</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0576em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">n</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.836em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.5758em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\"><span class=\"mop op-symbol small-op\" style=\"position:relative;top:0em;\">∑</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.162em;\"><span style=\"top:-2.4003em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2997em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord accent\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.5678em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\">x</span></span><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.2222em;\"><span class=\"mord\">ˉ</span></span></span></span></span></span></span><span class=\"mclose\"><span class=\"mclose\">)</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7401em;\"><span style=\"top:-2.989em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.8258em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\"><span class=\"mop op-symbol small-op\" style=\"position:relative;top:0em;\">∑</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.162em;\"><span style=\"top:-2.4003em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2997em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\"><span class=\"mop op-symbol small-op\" style=\"position:relative;top:0em;\">∑</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.162em;\"><span style=\"top:-2.4003em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.4358em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02691em;\">w</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.0269em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">ij</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord accent\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.5678em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\">x</span></span><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.2222em;\"><span class=\"mord\">ˉ</span></span></span></span></span></span></span><span class=\"mclose\">)</span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord accent\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.5678em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\">x</span></span><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.2222em;\"><span class=\"mord\">ˉ</span></span></span></span></span></span></span><span class=\"mclose\">)</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.9857em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","box":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>D</mi><mn>0</mn></msub><mo>=</mo><munder><mrow><mi>lim</mi><mo>⁡</mo></mrow><mrow><mi>ε</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><mi>log</mi><mo>⁡</mo><mi>N</mi><mo stretchy=\"false\">(</mo><mi>ε</mi><mo stretchy=\"false\">)</mo></mrow><mrow><mi>log</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mi mathvariant=\"normal\">/</mi><mi>ε</mi><mo stretchy=\"false\">)</mo></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">D_0=\\lim_{\\varepsilon\\to 0}\\frac{\\log N(\\varepsilon)}{\\log(1/\\varepsilon)}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.8333em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">D</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.363em;vertical-align:-0.936em;\"></span><span class=\"mop op-limits\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.6944em;\"><span style=\"top:-2.3829em;margin-left:0em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\">ε</span><span class=\"mrel mtight\">→</span><span class=\"mord mtight\">0</span></span></span></span><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span><span class=\"mop\">lim</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7171em;\"><span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.427em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\">lo<span style=\"margin-right:0.01389em;\">g</span></span><span class=\"mopen\">(</span><span class=\"mord\">1/</span><span class=\"mord mathnormal\">ε</span><span class=\"mclose\">)</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\">lo<span style=\"margin-right:0.01389em;\">g</span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.10903em;\">N</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">ε</span><span class=\"mclose\">)</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.936em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","formB2":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><mi>u</mi></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>t</mi></mrow></mfrac><mtext>  </mtext><mo>=</mo><mtext>  </mtext><mi>D</mi><mtext> </mtext><msup><mi mathvariant=\"normal\">∇</mi><mn>2</mn></msup><mi>u</mi><mtext>  </mtext><mo>+</mo><mtext>  </mtext><mi>r</mi><mtext> </mtext><mi>u</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mi>u</mi><mo stretchy=\"false\">)</mo><mtext>  </mtext><mo>−</mo><mtext>  </mtext><mi>β</mi><mtext> </mtext><mi mathvariant=\"normal\">∇</mi><mtext> ⁣</mtext><mo>⋅</mo><mtext> ⁣</mtext><mrow><mo fence=\"true\">(</mo><mi>u</mi><mtext> </mtext><mi mathvariant=\"normal\">∇</mi><mi>A</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo separator=\"true\">,</mo><mi>y</mi><mo stretchy=\"false\">)</mo><mo fence=\"true\">)</mo></mrow><mtext>  </mtext><mo>−</mo><mtext>  </mtext><mi>λ</mi><mtext> </mtext><mi>B</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo separator=\"true\">,</mo><mi>y</mi><mo stretchy=\"false\">)</mo><mi>u</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\partial u}{\\partial t} \\;=\\; D\\,\\nabla^{2} u \\;+\\; r\\,u(1-u) \\;-\\; \\beta\\,\\nabla\\!\\cdot\\!\\left(u\\,\\nabla A(x,y)\\right) \\;-\\; \\lambda\\,B(x,y)u</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:2.0574em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">t</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">u</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.9474em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">D</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord\">∇</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span><span class=\"mord mathnormal\">u</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mopen\">(</span><span class=\"mord\">1</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8889em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.05278em;\">β</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\">∇</span><span class=\"mspace\" style=\"margin-right:-0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">⋅</span><span class=\"mspace\" style=\"margin-right:-0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"minner\"><span class=\"mopen delimcenter\" style=\"top:0em;\">(</span><span class=\"mord mathnormal\">u</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\">∇</span><span class=\"mord mathnormal\">A</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">x</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span><span class=\"mclose\">)</span><span class=\"mclose delimcenter\" style=\"top:0em;\">)</span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">λ</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.05017em;\">B</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">x</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span><span class=\"mclose\">)</span><span class=\"mord mathnormal\">u</span></span></span></span></span>","drumA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msup><mi>r</mi><mn>2</mn></msup><msup><mi>R</mi><mrow><mo mathvariant=\"normal\">′</mo><mo mathvariant=\"normal\">′</mo></mrow></msup><mo>+</mo><mi>r</mi><msup><mi>R</mi><mo mathvariant=\"normal\" lspace=\"0em\" rspace=\"0em\">′</mo></msup><mo>+</mo><msup><mi>k</mi><mn>2</mn></msup><msup><mi>r</mi><mn>2</mn></msup><mi>R</mi><mo>=</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">r^2R&#x27;&#x27;+rR&#x27;+k^2r^2R=0</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.9474em;vertical-align:-0.0833em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8019em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">′′</span></span></span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8852em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8019em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">′</span></span></span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8641em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">0</span></span></span></span></span>","drumB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>w</mi><mi>n</mi></msub><mo>=</mo><mi>A</mi><msub><mi>J</mi><mn>0</mn></msub><mo stretchy=\"false\">(</mo><msub><mi>k</mi><mi>n</mi></msub><mi>r</mi><mo stretchy=\"false\">)</mo><mi>cos</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><msub><mi>ω</mi><mi>n</mi></msub><mi>t</mi><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">w_n=AJ_0(k_nr)\\cos(\\omega_nt)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.5806em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02691em;\">w</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0269em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">n</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">A</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.09618em;\">J</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0962em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">n</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">ω</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">n</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord mathnormal\">t</span><span class=\"mclose\">)</span></span></span></span></span>","drumC":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>J</mi><mn>0</mn></msub><mo stretchy=\"false\">(</mo><msub><mi>k</mi><mi>n</mi></msub><mi>a</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0</mn><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msub><mi>j</mi><mrow><mn>0</mn><mo separator=\"true\">,</mo><mn>1</mn></mrow></msub><mo>≈</mo><mn>2.405</mn></mrow><annotation encoding=\"application/x-tex\">J_0(k_na)=0,\\qquad j_{0,1}\\approx2.405</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.09618em;\">J</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0962em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">n</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord mathnormal\">a</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.9456em;vertical-align:-0.2861em;\"></span><span class=\"mord\">0</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05724em;\">j</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0572em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">0</span><span class=\"mpunct mtight\">,</span><span class=\"mord mtight\">1</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≈</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">2.405</span></span></span></span></span>","mobA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>ρ</mi><mo>=</mo><mi>R</mi><mo>+</mo><mi>v</mi><mi>cos</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mi>u</mi><mi mathvariant=\"normal\">/</mi><mn>2</mn><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">\\rho=R+v\\cos(u/2)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.625em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\">ρ</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.7667em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">u</span><span class=\"mord\">/2</span><span class=\"mclose\">)</span></span></span></span></span>","mobB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>x</mi><mo>=</mo><mi>ρ</mi><mi>cos</mi><mo>⁡</mo><mi>u</mi><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>y</mi><mo>=</mo><mi>ρ</mi><mi>sin</mi><mo>⁡</mo><mi>u</mi><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>z</mi><mo>=</mo><mi>v</mi><mi>sin</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mi>u</mi><mi mathvariant=\"normal\">/</mi><mn>2</mn><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">x=\\rho\\cos u,\\quad y=\\rho\\sin u,\\quad z=v\\sin(u/2)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.4306em;\"></span><span class=\"mord mathnormal\">x</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.625em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\">ρ</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:1em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8623em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\">ρ</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">sin</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:1em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.04398em;\">z</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">sin</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">u</span><span class=\"mord\">/2</span><span class=\"mclose\">)</span></span></span></span></span>","mobC":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>X</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mi>π</mi><mo separator=\"true\">,</mo><mi>v</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>X</mi><mo stretchy=\"false\">(</mo><mn>0</mn><mo separator=\"true\">,</mo><mo>−</mo><mi>v</mi><mo stretchy=\"false\">)</mo><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>χ</mi><mo>=</mo><mn>0</mn><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>b</mi><mo>=</mo><mn>1</mn></mrow><annotation encoding=\"application/x-tex\">X(2\\pi,v)=X(0,-v),\\qquad \\chi=0,\\quad b=1</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07847em;\">X</span><span class=\"mopen\">(</span><span class=\"mord\">2</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">π</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07847em;\">X</span><span class=\"mopen\">(</span><span class=\"mord\">0</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\">−</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mclose\">)</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">χ</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8889em;vertical-align:-0.1944em;\"></span><span class=\"mord\">0</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:1em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">b</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">1</span></span></span></span></span>","torA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>ρ</mi><mo>=</mo><mi>R</mi><mo>+</mo><mi>r</mi><mi>cos</mi><mo>⁡</mo><mi>v</mi><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>z</mi><mo>=</mo><mi>r</mi><mi>sin</mi><mo>⁡</mo><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\rho=R+r\\cos v,\\qquad z=r\\sin v</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.625em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\">ρ</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.7667em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.625em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.04398em;\">z</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6679em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">sin</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span></span></span></span></span>","torB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>K</mi><mo>=</mo><mfrac><mrow><mi>cos</mi><mo>⁡</mo><mi>v</mi></mrow><mrow><mi>r</mi><mo stretchy=\"false\">(</mo><mi>R</mi><mo>+</mo><mi>r</mi><mi>cos</mi><mo>⁡</mo><mi>v</mi><mo stretchy=\"false\">)</mo></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">K=\\frac{\\cos v}{r(R+r\\cos v)}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">K</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.0436em;vertical-align:-0.936em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.1076em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mclose\">)</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\">cos</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.936em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","torC":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>A</mi><mo>=</mo><mn>4</mn><msup><mi>π</mi><mn>2</mn></msup><mi>R</mi><mi>r</mi><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>V</mi><mo>=</mo><mn>2</mn><msup><mi>π</mi><mn>2</mn></msup><mi>R</mi><msup><mi>r</mi><mn>2</mn></msup></mrow><annotation encoding=\"application/x-tex\">A=4\\pi^2Rr,\\qquad V=2\\pi^2Rr^2</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord mathnormal\">A</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.0585em;vertical-align:-0.1944em;\"></span><span class=\"mord\">4</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">π</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.22222em;\">V</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8641em;\"></span><span class=\"mord\">2</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">π</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span></span></span></span>","jacA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>F</mi><mo>:</mo><msup><mi>R</mi><mi>n</mi></msup><mo>→</mo><msup><mi>R</mi><mi>m</mi></msup><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msub><mi>J</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><msub><mi>F</mi><mi>i</mi></msub></mrow><mrow><mi mathvariant=\"normal\">∂</mi><msub><mi>x</mi><mi>j</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">F:R^n\\to R^m,\\qquad J_{ij}=\\frac{\\partial F_i}{\\partial x_j}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.13889em;\">F</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">:</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.7144em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7144em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">n</span></span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">→</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.0005em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7144em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">m</span></span></span></span></span></span></span></span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.09618em;\">J</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.0962em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">ij</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.3435em;vertical-align:-0.9721em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.13889em;\">F</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.1389em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.9721em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","jacB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>det</mi><mo>⁡</mo><mi>J</mi><mtext>  </mtext><mo>≈</mo><mtext>  </mtext><mfrac><msup><mi>A</mi><mo mathvariant=\"normal\" lspace=\"0em\" rspace=\"0em\">′</mo></msup><mi>A</mi></mfrac></mrow><annotation encoding=\"application/x-tex\">\\det J\\;\\approx\\;\\frac{A&#x27;}{A}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6944em;\"></span><span class=\"mop\">det</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.09618em;\">J</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≈</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.1149em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.4289em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">A</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">A</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7519em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">′</span></span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","hesA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>H</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mfrac><mrow><msup><mi mathvariant=\"normal\">∂</mi><mn>2</mn></msup><mi>f</mi></mrow><mrow><mi mathvariant=\"normal\">∂</mi><msub><mi>x</mi><mi>i</mi></msub><mtext> </mtext><mi mathvariant=\"normal\">∂</mi><msub><mi>x</mi><mi>j</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">H_{ij}=\\frac{\\partial^2 f}{\\partial x_i\\,\\partial x_j}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.08125em;\">H</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.0813em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">ij</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.4632em;vertical-align:-0.9721em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.4911em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8141em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord mathnormal\" style=\"margin-right:0.10764em;\">f</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.9721em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","hesB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>H</mi><mi>f</mi></msub><mo>=</mo><msub><mi>J</mi><mrow><mi mathvariant=\"normal\">∇</mi><mi>f</mi></mrow></msub><mspace width=\"2em\"/><mo stretchy=\"false\">(</mo><mi>f</mi><mo>∈</mo><msup><mi>C</mi><mn>2</mn></msup><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">H_f=J_{\\nabla f}\\qquad(f\\in C^2)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.08125em;\">H</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3361em;\"><span style=\"top:-2.55em;margin-left:-0.0813em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.10764em;\">f</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.0361em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.09618em;\">J</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3361em;\"><span style=\"top:-2.55em;margin-left:-0.0962em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">∇</span><span class=\"mord mathnormal mtight\" style=\"margin-right:0.10764em;\">f</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.10764em;\">f</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">∈</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.1141em;vertical-align:-0.25em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">C</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mclose\">)</span></span></span></span></span>","jacC":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>det</mi><mo>⁡</mo><mi>J</mi><mo>=</mo><msub><mi>σ</mi><mn>1</mn></msub><msub><mi>σ</mi><mn>2</mn></msub></mrow><annotation encoding=\"application/x-tex\">\\det J=\\sigma_1\\sigma_2</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6944em;\"></span><span class=\"mop\">det</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.09618em;\">J</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.5806em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">σ</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">σ</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span></span></span>","phA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mover accent=\"true\"><mi>x</mi><mo>˙</mo></mover><mo>=</mo><mi>A</mi><mtext> </mtext><mi>x</mi></mrow><annotation encoding=\"application/x-tex\">\\dot{x}=A\\,x</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6679em;\"></span><span class=\"mord accent\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.6679em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\">x</span></span><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.1111em;\"><span class=\"mord\">˙</span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord mathnormal\">A</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">x</span></span></span></span></span>","phB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msup><mi>λ</mi><mn>2</mn></msup><mo>−</mo><mi mathvariant=\"normal\">tr</mi><mo>⁡</mo><mi>A</mi><mtext> </mtext><mi>λ</mi><mo>+</mo><mi>det</mi><mo>⁡</mo><mi>A</mi><mo>=</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">\\lambda^2-\\operatorname{tr}A\\,\\lambda+\\det A=0</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.9474em;vertical-align:-0.0833em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">λ</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.7778em;vertical-align:-0.0833em;\"></span><span class=\"mop\"><span class=\"mord mathrm\">tr</span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">A</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">λ</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6944em;\"></span><span class=\"mop\">det</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">A</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">0</span></span></span></span></span>","kdA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mover accent=\"true\"><mi>f</mi><mo>^</mo></mover><mi>h</mi></msub><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mn>1</mn><mrow><mi>n</mi><mtext> </mtext><msup><mi>h</mi><mn>2</mn></msup></mrow></mfrac><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><mi>K</mi><mtext> ⁣</mtext><mrow><mo fence=\"true\">(</mo><mfrac><mrow><mi>x</mi><mo>−</mo><msub><mi>x</mi><mi>i</mi></msub></mrow><mi>h</mi></mfrac><mo fence=\"true\">)</mo></mrow></mrow><annotation encoding=\"application/x-tex\">\\hat f_h(x)=\\frac{1}{n\\,h^{2}}\\sum_{i=1}^{n}K\\!\\left(\\frac{x-x_i}{h}\\right)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1.2079em;vertical-align:-0.25em;\"></span><span class=\"mord\"><span class=\"mord accent\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.9579em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.10764em;\">f</span></span><span style=\"top:-3.2634em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.0833em;\"><span class=\"mord\">^</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1944em;\"><span></span></span></span></span></span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3361em;\"><span style=\"top:-2.55em;margin-left:-0.1076em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">h</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">x</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.9291em;vertical-align:-1.2777em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3214em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">n</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">h</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7401em;\"><span style=\"top:-2.989em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop op-limits\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.6514em;\"><span style=\"top:-1.8723em;margin-left:0em;\"><span class=\"pstrut\" style=\"height:3.05em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\">i</span><span class=\"mrel mtight\">=</span><span class=\"mord mtight\">1</span></span></span></span><span style=\"top:-3.05em;\"><span class=\"pstrut\" style=\"height:3.05em;\"></span><span><span class=\"mop op-symbol large-op\">∑</span></span></span><span style=\"top:-4.3em;margin-left:0em;\"><span class=\"pstrut\" style=\"height:3.05em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\">n</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.2777em;\"><span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">K</span><span class=\"mspace\" style=\"margin-right:-0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"minner\"><span class=\"mopen delimcenter\" style=\"top:0em;\"><span class=\"delimsizing size3\">(</span></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.2603em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">h</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mclose delimcenter\" style=\"top:0em;\"><span class=\"delimsizing size3\">)</span></span></span></span></span></span></span>","kdB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>K</mi><mo stretchy=\"false\">(</mo><mi>z</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><mrow><mn>2</mn><mi>π</mi></mrow></mfrac></mstyle><mtext> </mtext><msup><mi>e</mi><mrow><mo>−</mo><mi mathvariant=\"normal\">∣</mi><mi>z</mi><msup><mi mathvariant=\"normal\">∣</mi><mn>2</mn></msup><mi mathvariant=\"normal\">/</mi><mn>2</mn></mrow></msup><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msup><mi>h</mi><mo lspace=\"0em\" rspace=\"0em\">∗</mo></msup><mo>=</mo><mover accent=\"true\"><mi>σ</mi><mo>ˉ</mo></mover><mtext> </mtext><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi mathvariant=\"normal\">/</mi><mn>6</mn></mrow></msup></mrow><annotation encoding=\"application/x-tex\">K(z)=\\tfrac{1}{2\\pi}\\,e^{-|z|^{2}/2},\\qquad h^{*}=\\bar\\sigma\\,n^{-1/6}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">K</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.04398em;\">z</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.3819em;vertical-align:-0.345em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8451em;\"><span style=\"top:-2.655em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span><span class=\"mord mathnormal mtight\" style=\"margin-right:0.03588em;\">π</span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.394em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">1</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.345em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">e</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.0369em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">−</span><span class=\"mord mtight\">∣</span><span class=\"mord mathnormal mtight\" style=\"margin-right:0.04398em;\">z</span><span class=\"mord mtight\"><span class=\"mord mtight\">∣</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8913em;\"><span style=\"top:-2.931em;margin-right:0.0714em;\"><span class=\"pstrut\" style=\"height:2.5em;\"></span><span class=\"sizing reset-size3 size1 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span><span class=\"mord mtight\">/2</span></span></span></span></span></span></span></span></span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">h</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7387em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">∗</span></span></span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.938em;\"></span><span class=\"mord accent\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.5678em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">σ</span></span><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.25em;\"><span class=\"mord\">ˉ</span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">n</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.938em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">−</span><span class=\"mord mtight\">1/6</span></span></span></span></span></span></span></span></span></span></span></span></span>","hfA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>P</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mfrac><mrow><msubsup><mi>S</mi><mi>j</mi><mi>α</mi></msubsup><mtext> </mtext><msubsup><mi>d</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo>−</mo><mi>β</mi></mrow></msubsup></mrow><mrow><munder><mo>∑</mo><mi>k</mi></munder><msubsup><mi>S</mi><mi>k</mi><mi>α</mi></msubsup><mtext> </mtext><msubsup><mi>d</mi><mrow><mi>i</mi><mi>k</mi></mrow><mrow><mo>−</mo><mi>β</mi></mrow></msubsup></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">P_{ij}=\\frac{S_j^{\\alpha}\\,d_{ij}^{-\\beta}}{\\sum_{k}S_k^{\\alpha}\\,d_{ik}^{-\\beta}}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.13889em;\">P</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.1389em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">ij</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.9283em;vertical-align:-1.1583em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.77em;\"><span style=\"top:-2.143em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\"><span class=\"mop op-symbol small-op\" style=\"position:relative;top:0em;\">∑</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1864em;\"><span style=\"top:-2.4003em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.03148em;\">k</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2997em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">S</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.6462em;\"><span style=\"top:-2.3987em;margin-left:-0.0576em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.03148em;\">k</span></span></span><span style=\"top:-3.0448em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.0037em;\">α</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3013em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.967em;\"><span style=\"top:-2.3987em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.03148em;\">ik</span></span></span></span><span style=\"top:-3.1809em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">−</span><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05278em;\">β</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3013em;\"><span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.803em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">S</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.6644em;\"><span style=\"top:-2.4413em;margin-left:-0.0576em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.0037em;\">α</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3948em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.967em;\"><span style=\"top:-2.4231em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">ij</span></span></span></span><span style=\"top:-3.1809em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">−</span><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05278em;\">β</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.413em;\"><span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.1583em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","hfB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>E</mi><mi>j</mi></msub><mo>=</mo><munder><mo>∑</mo><mi>i</mi></munder><msub><mi>P</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mtext> </mtext><msub><mi>D</mi><mi>i</mi></msub></mrow><annotation encoding=\"application/x-tex\">E_j=\\sum_i P_{ij}\\,D_i</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">E</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.0576em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.3277em;vertical-align:-1.2777em;\"></span><span class=\"mop op-limits\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.05em;\"><span style=\"top:-1.8723em;margin-left:0em;\"><span class=\"pstrut\" style=\"height:3.05em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span><span style=\"top:-3.05em;\"><span class=\"pstrut\" style=\"height:3.05em;\"></span><span><span class=\"mop op-symbol large-op\">∑</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.2777em;\"><span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.13889em;\">P</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.1389em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">ij</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">D</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span></span></span>","lsA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>I</mi><mi>i</mi></msub><mo>=</mo><msub><mi>z</mi><mi>i</mi></msub><munder><mo>∑</mo><mi>j</mi></munder><msub><mi>w</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mtext> </mtext><msub><mi>z</mi><mi>j</mi></msub></mrow><annotation encoding=\"application/x-tex\">I_i=z_i\\sum_{j}w_{ij}\\,z_j</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.8333em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.07847em;\">I</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.0785em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.4638em;vertical-align:-1.4138em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.04398em;\">z</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.044em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop op-limits\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.05em;\"><span style=\"top:-1.8723em;margin-left:0em;\"><span class=\"pstrut\" style=\"height:3.05em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span></span><span style=\"top:-3.05em;\"><span class=\"pstrut\" style=\"height:3.05em;\"></span><span><span class=\"mop op-symbol large-op\">∑</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.4138em;\"><span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02691em;\">w</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.0269em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">ij</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.04398em;\">z</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.044em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span></span></span></span></span>","lsB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>p</mi><mi>i</mi></msub><mo>=</mo><mfrac><mrow><mn>1</mn><mo>+</mo><mi mathvariant=\"normal\">#</mi><mo stretchy=\"false\">{</mo><mtext> </mtext><mi mathvariant=\"normal\">∣</mi><msubsup><mi>I</mi><mi>i</mi><mo lspace=\"0em\" rspace=\"0em\">∗</mo></msubsup><mi mathvariant=\"normal\">∣</mi><mo>≥</mo><mi mathvariant=\"normal\">∣</mi><msub><mi>I</mi><mi>i</mi></msub><mi mathvariant=\"normal\">∣</mi><mtext> </mtext><mo stretchy=\"false\">}</mo></mrow><mrow><mn>1</mn><mo>+</mo><mn>99</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">p_i=\\frac{1+\\#\\{\\,|I_i^{*}|\\ge|I_i|\\,\\}}{1+99}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.625em;vertical-align:-0.1944em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">p</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.1963em;vertical-align:-0.7693em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.427em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">1</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\">99</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">1</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\">#</span><span class=\"mopen\">{</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\">∣</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.07847em;\">I</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.6887em;\"><span style=\"top:-2.4413em;margin-left:-0.0785em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">∗</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2587em;\"><span></span></span></span></span></span></span><span class=\"mord\">∣</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≥</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mord\">∣</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.07847em;\">I</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.0785em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord\">∣</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mclose\">}</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7693em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","lpA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msup><mi mathvariant=\"normal\">∇</mi><mn>2</mn></msup><mi>f</mi><mo>=</mo><mi mathvariant=\"normal\">tr</mi><mo>⁡</mo><msub><mi>H</mi><mi>f</mi></msub><mo>=</mo><msub><mi>λ</mi><mn>1</mn></msub><mo>+</mo><msub><mi>λ</mi><mn>2</mn></msub></mrow><annotation encoding=\"application/x-tex\">\\nabla^2 f=\\operatorname{tr}H_f=\\lambda_1+\\lambda_2</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1.0585em;vertical-align:-0.1944em;\"></span><span class=\"mord\"><span class=\"mord\">∇</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord mathnormal\" style=\"margin-right:0.10764em;\">f</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mop\"><span class=\"mord mathrm\">tr</span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.08125em;\">H</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3361em;\"><span style=\"top:-2.55em;margin-left:-0.0813em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.10764em;\">f</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8444em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">λ</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8444em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">λ</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span></span></span>","lpB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><mi>u</mi></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>t</mi></mrow></mfrac><mo>=</mo><mi>D</mi><mtext> </mtext><msup><mi mathvariant=\"normal\">∇</mi><mn>2</mn></msup><mi>u</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\partial u}{\\partial t}=D\\,\\nabla^2 u</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:2.0574em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">t</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">u</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8641em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">D</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord\">∇</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord mathnormal\">u</span></span></span></span></span>","dvA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">∇</mi><mo>⋅</mo><mi>v</mi><mo>=</mo><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><msub><mi>v</mi><mi>x</mi></msub></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>x</mi></mrow></mfrac><mo>+</mo><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><msub><mi>v</mi><mi>y</mi></msub></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>y</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\nabla\\cdot v=\\frac{\\partial v_x}{\\partial x}+\\frac{\\partial v_y}{\\partial y}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord\">∇</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">⋅</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.4306em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.0574em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">x</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">x</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.2519em;vertical-align:-0.8804em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.03588em;\">y</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8804em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","dvB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">∇</mi><mo>×</mo><mi>v</mi><mo>=</mo><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><msub><mi>v</mi><mi>y</mi></msub></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>x</mi></mrow></mfrac><mo>−</mo><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><msub><mi>v</mi><mi>x</mi></msub></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>y</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\nabla\\times v=\\frac{\\partial v_y}{\\partial x}-\\frac{\\partial v_x}{\\partial y}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.7667em;vertical-align:-0.0833em;\"></span><span class=\"mord\">∇</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">×</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.4306em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.0574em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">x</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.03588em;\">y</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.2519em;vertical-align:-0.8804em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">x</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8804em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","chlA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>w</mi><mo>=</mo><mi>cos</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mi>m</mi><mi>π</mi><mi>x</mi><mo stretchy=\"false\">)</mo><mi>cos</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mi>n</mi><mi>π</mi><mi>y</mi><mo stretchy=\"false\">)</mo><mo>±</mo><mi>cos</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mi>n</mi><mi>π</mi><mi>x</mi><mo stretchy=\"false\">)</mo><mi>cos</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mi>m</mi><mi>π</mi><mi>y</mi><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">w=\\cos(m\\pi x)\\cos(n\\pi y)\\pm\\cos(n\\pi x)\\cos(m\\pi y)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.4306em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02691em;\">w</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mop\">cos</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">mπ</span><span class=\"mord mathnormal\">x</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">nπ</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">±</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mop\">cos</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">nπ</span><span class=\"mord mathnormal\">x</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">mπ</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span><span class=\"mclose\">)</span></span></span></span></span>","chlB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>w</mi><mo>=</mo><mn>0</mn><mtext>  </mtext><mo>⇒</mo><mtext>  </mtext><mtext>nodal lines</mtext></mrow><annotation encoding=\"application/x-tex\">w=0\\;\\Rightarrow\\;\\text{nodal lines}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.4306em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02691em;\">w</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">0</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">⇒</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6944em;\"></span><span class=\"mord text\"><span class=\"mord\">nodal lines</span></span></span></span></span></span>","minA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>H</mi><mo>=</mo><mfrac><mrow><msub><mi>k</mi><mn>1</mn></msub><mo>+</mo><msub><mi>k</mi><mn>2</mn></msub></mrow><mn>2</mn></mfrac><mo>=</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">H=\\frac{k_1+k_2}{2}=0</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.08125em;\">H</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.0574em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">2</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">0</span></span></span></span></span>","minB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>X</mi><mi>α</mi></msub><mo>=</mo><mi>C</mi><mi>cos</mi><mo>⁡</mo><mi>α</mi><mo>+</mo><mi>S</mi><mi>sin</mi><mo>⁡</mo><mi>α</mi><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mn>0</mn><mo>≤</mo><mi>α</mi><mo>≤</mo><mi>π</mi><mi mathvariant=\"normal\">/</mi><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">X_\\alpha=C\\cos\\alpha+S\\sin\\alpha,\\qquad 0\\le\\alpha\\le\\pi/2</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.8333em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.07847em;\">X</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0785em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.0037em;\">α</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.7667em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">C</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.0037em;\">α</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8778em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">S</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">sin</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.0037em;\">α</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\">0</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≤</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.7719em;vertical-align:-0.136em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.0037em;\">α</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≤</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">π</span><span class=\"mord\">/2</span></span></span></span></span>","minC":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>K</mi><mo>=</mo><msub><mi>k</mi><mn>1</mn></msub><msub><mi>k</mi><mn>2</mn></msub><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>K</mi><mo>≤</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">K=k_1k_2,\\qquad K\\le0</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">K</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8889em;vertical-align:-0.1944em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">K</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≤</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">0</span></span></span></span></span>"};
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
const MONO = 1.0;   /* seconds the particles spend drawing the monogram before they fly to the name */

/* ---------------- timeline (s) ---------------- */
const T = {
  planck: 0, horizon: 2.2, einstein: 5.4, rt: 8.8, base: 11.8, drum: 14.8, chl: 18.1, minimal: 24.5, mobius: 26.3, torus: 28.1,
  jac: 30.0, phase: 33.3, hes: 36.6, kde: 40.4, huff: 44.2, lap: 48.0, div: 51.8, lisa: 55.6, cls: 59.4,
  fractal: 64.0, m0: 66.2, m1: 67.2, formb: 67.7, r1: 69.1, c0: 69.4, fly: 70.7, flip0: 71.7, spk0: 72.05, spk1: 72.75,
  sweep0: 72.95, sweep1: 73.75, end: 74.1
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
  <div class="gx-tp" role="group" aria-label="${L3("Playback", "Oynatma", "Wiedergabe")}">
    <button class="gx-play" type="button" aria-label="${L3("Pause", "Duraklat", "Pause")}" title="${L3("Pause / play · space", "Duraklat / oynat · boşluk", "Pause / Wiedergabe · Leertaste")}"><svg viewBox="0 0 12 12" aria-hidden="true"><path class="gx-i-pause" d="M3 2h2v8H3zM7 2h2v8H7z"/><path class="gx-i-play" d="M3 1.5v9l7.5-4.5z"/></svg></button>
    <button class="gx-mode" type="button" aria-pressed="false" title="${L3("Scroll to move through the film · ← → jump scenes", "Filmde kaydırarak ilerle · ← → sahne atla", "Durch den Film scrollen · ← → Szenen springen")}">${L3("Scroll", "Kaydır", "Scrollen")}</button>
    <button class="gx-snd" type="button" aria-pressed="false" title="${L3("Sound · m", "Ses · m", "Ton · m")}"><svg viewBox="0 0 14 12" aria-hidden="true"><path d="M1 4h3l4-3v10L4 8H1z"/><path class="gx-i-wave" d="M10 3.5c1.2 1.4 1.2 3.6 0 5M11.8 1.8c2.2 2.4 2.2 6 0 8.4" fill="none" stroke="currentColor" stroke-width="1.2"/></svg></button>
  </div>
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
/* Chladni figure on a square: w = cos(mπx)cos(nπy) ± cos(nπx)cos(mπy); two modes cross-fade (M = m, n, ±1, weight) */
float chlS(vec2 Q, vec4 M){ float a = 3.14159265; return cos(M.x*a*Q.x)*cos(M.y*a*Q.y) + M.z*cos(M.y*a*Q.x)*cos(M.x*a*Q.y); }
float chlW(vec2 Q, float t){ return chA.w*chlS(Q, chA)*cos((1.6 + .55*length(chA.xy))*t) + chB.w*chlS(Q, chB)*cos((1.6 + .55*length(chB.xy))*t + 1.); }
/* tiles pop up with a slight overshoot (ease-out-back) */
float pop(float x){ x = clamp(x, 0., 1.); float y = x - 1.; return 1. + 2.70158*y*y*y + 1.70158*y*y; }`;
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

/* the city's tower height at a mesh coordinate: used by the vertex shader and by the shadow march */
const CITY_GLSL = `
float cityH(vec2 p){
  vec2 g1 = p*vec2(TX, TY), ci = floor(g1);
  bool split = hash(ci + 11.) > .55;
  vec2 gs = split ? g1*2. : g1, cell = floor(gs), f = fract(gs);
  vec4 k = texture(kT, (cell + .5)/(split ? vec2(TX, TY)*2. : vec2(TX, TY)));
  float hc = hash(cell + (split ? 71. : 13.));
  float lot = step(.1, f.x)*step(f.x, .9)*step(.1, f.y)*step(f.y, .9);
  float H = k.w*(.04 + .34*pow(hc, 2.6));
  float tier = step(.32, f.x)*step(f.x, .68)*step(.32, f.y)*step(f.y, .68)*step(.55, hc);
  H += tier*H*.55;
  H = k.x < .25 ? -.045 : H;
  return H*lot*k.y;
}`;
const MESH_VS = `#version 300 es
precision highp float; precision highp sampler2D;
in vec2 p; uniform sampler2D s, uT, aT, kT, lfT; uniform mat4 mvp; uniform float sa, ext, hgt, wS, wUh, wT, wB, wK, wC, rs, TX, TY;
uniform float wD, DX, DY, Da, dtime, a1, a2, a3, a4, wJ, wL, jk, jt, JX, JY, HX, HY, wF, wCh, rJ, rF, rCh, chT, chS, CX, CY; uniform vec4 Aph, chA, chB;
out vec2 uv; out vec3 wp; out float depth; out float vw; out float vin;
${JHGLSL}
${J0GLSL}
${COMMON}
${CITY_GLSL}
float funnel(float r){ return (2.*sqrt(rs*max(r-rs,0.)) - .62)*.85; }
void main(){
  uv = p;
  vec2 P = vec2((p.x*2.-1.)*ext*sa, (p.y*2.-1.)*ext);
  float h = funnel(length(P))*wS + texture(uT, p).x*.16*wUh + texture(aT, p).x*.34*wT - Bf(p, sa)*.13*wB
          + smoothstep(.08,.38,texture(s, p).y)*hgt*wC;
  if (wK > 0.) h += cityH(p)*wK;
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
  /* every landscape rises tile by tile in a wave from the centre */
  vec2 tcL = (floor(p*vec2(HX, HY)) + .5)/vec2(HX, HY), PcL = vec2((tcL.x*2.-1.)*ext*sa, (tcL.y*2.-1.)*ext);
  float rL = length(PcL)*1.1;
  #define RISE(T_) clamp(((T_) - rL)/.7, 0., 1.)
  if (wJ > 0.) {
    /* the grid is carried by F; each tile stands at log det J: stretch rises, squeeze sinks */
    vec2 tc = (floor(p*vec2(JX, JY)) + .5)/vec2(JX, JY), Pc = vec2((tc.x*2.-1.)*ext*sa, (tc.y*2.-1.)*ext);
    Pm = P + wJ*jk*Gm(P, jt);
    float r = pop(((rJ) - length(Pc)*1.1)/.7);
    h += wJ*(clamp(log(max(detJ(Pc, jk, jt), .05)), -.5, .5)*.42 + .015)*r;
  }
  if (wF > 0.) {
    /* the phase portrait: each tile stands at the speed |A x| */
    vec2 v = vec2(Aph.x*PcL.x + Aph.y*PcL.y, Aph.z*PcL.x + Aph.w*PcL.y);
    float r = pop(RISE(rF));
    h += wF*(.26*tanh(length(v)*.32) + .012)*r;
  }
  if (wL > 0.) {
    /* scenes 13–17: the tile heights are computed per tile on the CPU and arrive as a small texture */
    h += wL*texture(lfT, tcL).x;
  }
  if (wCh > 0.) {
    /* the square plate: standing modes as height, nodal sand slightly raised */
    vec2 tcC = (floor(p*vec2(CX, CY)) + .5)/vec2(CX, CY), Q = vec2((tcC.x*2.-1.)*ext*sa, (tcC.y*2.-1.)*ext)/.82;
    if (max(abs(Q.x), abs(Q.y)) < 1.) {
      vec2 Q1 = Q*.5 + .5;
      float w = chlW(Q1, chT);
      float r = pop(RISE(rCh));
      h += wCh*(w*.11 + (1. - smoothstep(.06, .2, abs(w)))*.035*chS + .015)*r;
    }
  }
  wp = vec3(Pm.x, h, Pm.y);
  gl_Position = mvp*vec4(wp, 1.);
  depth = gl_Position.w;
}`;

const MESH_FS = `#version 300 es
precision highp float; precision highp sampler2D;
uniform sampler2D s, uT, aT, kT, lfT, lcT; uniform float sa, tilt, grid, gridN, paper, time, hgt;
uniform float wP, wS, wR, wU, wT, wB, wK, wC, pr, rs, Rd, TX, TY, sweep, wD, DX, DY, Da, wJ, wL, jk, jt, JX, JY, HX, HY, ext, wF, wCh, chT, chS, CX, CY;
uniform vec4 Aph, chA, chB; uniform float sunA, shQ;
uniform vec3 bg, ink, ca, cb, hot, cool;
in vec2 uv; in vec3 wp; in float depth; in float vw; in float vin; out vec4 o;
${COMMON}
${JHGLSL}
${CITY_GLSL}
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
    float lg = log(max(detJ(Pc, jk, jt), .05)), e = clamp(lg*3.2, -1., 1.);
    vec2 Ps = vec2((uv.x*2.-1.)*ext*sa, (uv.y*2.-1.)*ext);
    float lgs = log(max(detJ(Ps, jk, jt), .05));
    float one = iso(lgs, 0., 1.3)*smoothstep(.05, .3, jk), cnt = bands(lgs*14. + .5, .9)*.5;
    vec3 cc = e > 0. ? mix(ink*.3, ca, .3 + .7*e) : mix(ink*.3, cool, .3 - .7*e);
    float lit = smoothstep(.03, .3, abs(e));
    em += (cc*(.025 + .5*abs(e)*lit)*(.35 + .9*lam)*tile + hot*(one*.8 + cnt*.18) + mix(ca, hot, .5)*(1. - tile)*.05)*wJ;
    inkA += ((.12 + .55*abs(e)*lit)*tile + one*.8 + cnt*.25 + .12*(1. - tile))*wJ;
  }
  /* scenes 13–17: tile colour and glow from the CPU (rgb, intensity); contours from a bilinear read of the scaled field */
  if (wL > 0.) {
    vec2 g2 = uv*vec2(HX, HY), f = fract(g2), tc = (floor(g2) + .5)/vec2(HX, HY);
    float tile = smoothstep(0., .1, f.x)*smoothstep(1., .9, f.x)*smoothstep(0., .1, f.y)*smoothstep(1., .9, f.y);
    vec4 Lc = texture(lcT, tc), Lf = texture(lfT, uv);
    float cont = bands(Lf.y + .5, .9)*Lf.z, ao = texture(lfT, tc).w;
    float lit = smoothstep(.03, .35, Lc.a), occ = 1. - .55*ao;
    em += (Lc.rgb*(.025 + .6*Lc.a*lit)*(.35 + .9*lam)*tile*occ + Lc.rgb*(1. - tile)*.05 + hot*cont*.22)*wL;
    inkA += ((.12 + .55*Lc.a*lit)*tile + .3*cont + .12*(1. - tile) + .18*ao*tile)*wL;
  }
  /* the phase portrait of x' = A x: speed as height, colour by flow (out ember, in cool, around white) */
  if (wF > 0.) {
    vec2 g2 = uv*vec2(HX, HY), f = fract(g2), tc = (floor(g2) + .5)/vec2(HX, HY);
    vec2 Pc = vec2((tc.x*2.-1.)*ext*sa, (tc.y*2.-1.)*ext);
    float tile = smoothstep(0., .1, f.x)*smoothstep(1., .9, f.x)*smoothstep(0., .1, f.y)*smoothstep(1., .9, f.y);
    vec2 v = vec2(Aph.x*Pc.x + Aph.y*Pc.y, Aph.z*Pc.x + Aph.w*Pc.y);
    float sp = length(v), rad = dot(v, Pc)/(sp*length(Pc) + 1e-4);
    vec3 cc = rad > .25 ? mix(hot, ca, smoothstep(.25, .9, rad)) : (rad < -.25 ? mix(hot, cool, smoothstep(.25, .9, -rad)) : hot*.6);
    float mag = 1. - exp(-sp/1.8);
    vec2 vw_ = vec2(Aph.x*wp.x + Aph.y*wp.z, Aph.z*wp.x + Aph.w*wp.z);
    float cnt = bands(length(vw_)*5. + .5, .9)*.45;
    em += (cc*(.03 + .36*mag)*(.35 + .8*lam)*tile + hot*cnt*.18 + mix(ca, hot, .5)*(1. - tile)*.04)*wF;
    inkA += ((.1 + .55*mag)*tile + cnt*.25 + .1*(1. - tile))*wF;
  }
  /* the Chladni plate: modes in ember and cool, sand glowing on the nodal lines */
  if (wCh > 0.) {
    vec2 g2 = uv*vec2(CX, CY), f = fract(g2), tc = (floor(g2) + .5)/vec2(CX, CY);
    vec2 Pc = vec2((tc.x*2.-1.)*ext*sa, (tc.y*2.-1.)*ext), Q = Pc/.82;
    if (max(abs(Q.x), abs(Q.y)) < 1.) {
      vec2 Q1 = Q*.5 + .5;
      float w = chlW(Q1, chT);
      float tile = smoothstep(0., .1, f.x)*smoothstep(1., .9, f.x)*smoothstep(0., .1, f.y)*smoothstep(1., .9, f.y);
      float a = clamp(abs(w)/1.4, 0., 1.), sand = (1. - smoothstep(.06, .2, abs(w)))*(.25 + .75*chS);
      vec3 cc = w > 0. ? mix(ink*.25, ca, .3 + .7*a) : mix(ink*.25, cool, .3 + .7*a);
      em += (cc*(.03 + .45*a)*(.35 + .9*lam)*tile*(1. - sand) + hot*sand*(.45 + .3*lam)*tile)*wCh;
      inkA += ((.12 + .5*a)*(1. - sand) + sand*.85)*tile*wCh;
    }
    vec2 Qw = wp.xz/.82; float edge = 1. - smoothstep(0., 1.6, abs(max(abs(Qw.x), abs(Qw.y)) - 1.)*.82/max(fwidth(wp.x), 1e-4));
    em += hot*edge*.5*wCh; inkA += edge*.6*wCh;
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
    /* a low sun walks round the city: march towards it over the tower heights */
    float sh = 0.;
    if (shQ > 0.) {
      vec3 Ls = normalize(vec3(cos(sunA), .58, sin(sunA)));
      for (int i = 1; i <= 22; i++) { vec3 q = wp + Ls*(float(i)*.0105); vec2 qu = (q.xz/vec2(ext*sa, ext))*.5 + .5; if (cityH(qu)*wK > q.y + .003) { sh = 1.; break; } }
    }
    float lit_ = 1. - .66*sh*shQ;
    em += (cq*win*wall*.55 + (cq*roof*(.16 + .45*lam) + cq*wall*(.03 + .05*lam))*lit_)*kq.y*wK;
    inkA += (win*wall*.7 + roof*.45 + .1 + .22*sh*shQ)*kq.y*wK;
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
uniform sampler2D s, b1, b2; uniform vec3 bg; uniform float glow, time, paper, dof, focus; uniform vec2 px;
in vec2 uv; out vec4 o;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + time)*43758.5453); }
float h0(vec2 p){ return fract(sin(dot(p, vec2(41.37,289.13)))*15731.743); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(h0(i), h0(i + vec2(1., 0.)), f.x), mix(h0(i + vec2(0., 1.)), h0(i + 1.), f.x), f.y); }
void main(){
  vec3 c = texture(s, uv).rgb;
  /* tilt-shift: the band around the focus stays sharp, the near and far ground soften */
  float coc = dof*smoothstep(.14, .62, abs(uv.y - focus));
  if (coc > .02) {
    vec3 a = c; for (int i = 0; i < 12; i++) { float an = float(i)*2.39996, r = sqrt((float(i) + .5)/12.); a += texture(s, uv + vec2(cos(an), sin(an))*r*coc*10.*px).rgb; }
    c = a/13.;
  }
  c += (texture(b1, uv).rgb*.9 + texture(b2, uv).rgb*1.1)*glow;
  vec2 q = uv - .5;
  c = mix(c, bg, smoothstep(.3, .95, length(q*vec2(1.,.8)))*(1. - paper)*.7);
  /* paper: a faint fibre and tooth on the light theme */
  float fib = vn(gl_FragCoord.xy*vec2(.045, .9)) *.6 + vn(gl_FragCoord.xy*.12)*.4;
  c *= 1. - paper*(.035*fib + .02*smoothstep(.25, .9, length(q*vec2(1.,.8))));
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
/* phase portrait: A walks node → saddle → spiral → centre */
const AKEYS = [[-1, 0, 0, -2], [1.2, 0, 0, -1.2], [-.35, -1.6, 1.6, -.35], [0, -1.6, 1.6, 0]];
function phaseA(t) { const q = clamp((t - T.phase - .5) / 2.6) * (AKEYS.length - 1), i = Math.min(AKEYS.length - 2, Math.floor(q)), k = inout(q - i); return AKEYS[i].map((v, j) => lerp(v, AKEYS[i + 1][j], k)); }
function phaseClass(A) {
  const tr = A[0] + A[3], det = A[0] * A[3] - A[1] * A[2], disc = tr * tr - 4 * det;
  if (det < -1e-3) return [tr, det, L3("saddle", "semer", "Sattel")];
  if (disc >= 0) return [tr, det, tr < 0 ? L3("stable node", "kararlı düğüm", "stabiler Knoten") : L3("unstable node", "kararsız düğüm", "instabiler Knoten")];
  if (Math.abs(tr) < .06) return [tr, det, L3("centre", "merkez", "Zentrum")];
  return [tr, det, tr < 0 ? L3("stable spiral", "kararlı sarmal", "stabile Spirale") : L3("unstable spiral", "kararsız sarmal", "instabile Spirale")];
}
/* Chladni: six modes take turns, one second each; sand gathers anew in every mode (m, n, ±) */
const CHM = [[1, 2, -1], [2, 3, -1], [1, 4, 1], [3, 5, -1], [2, 5, 1], [4, 5, -1]];
const chlJ = (Q1x, Q1y, [m, n, sg]) => Math.cos(m * Math.PI * Q1x) * Math.cos(n * Math.PI * Q1y) + sg * Math.cos(n * Math.PI * Q1x) * Math.cos(m * Math.PI * Q1y);
function chlPair(t) {
  const q = (t - T.chl - .3) / 1.0, i = clamp(Math.floor(q), 0, CHM.length - 1), f = q - i, fade = i < CHM.length - 1 ? inout(clamp((f - .72) / .28)) : 0;
  return { i, A: CHM[i], wA: 1 - fade, B: CHM[Math.min(i + 1, CHM.length - 1)], wB: fade, sand: .15 + .85 * inout(clamp(f / .55)) * (1 - fade) };
}
/* streak particles for the two flow scenes */
const PARTS = Array.from({ length: 260 }, () => ({ x: (rand() * 2 - 1) * 1.45, y: (rand() * 2 - 1) * .9, life: rand() * 2, tr: [] }));
function flowStep(field, dt) {
  for (const q of PARTS) {
    const v1 = field(q.x, q.y), mx = q.x + v1[0] * dt * .5, my = q.y + v1[1] * dt * .5, v2 = field(mx, my);
    q.x += v2[0] * dt; q.y += v2[1] * dt; q.life -= dt; q.tr.push([q.x, q.y]); if (q.tr.length > 14) q.tr.shift();
    if (q.life < 0 || Math.abs(q.x) > 1.5 || Math.abs(q.y) > .95 || Math.hypot(v2[0], v2[1]) < .01) { q.x = (rand() * 2 - 1) * 1.45; q.y = (rand() * 2 - 1) * .9; q.life = 1.2 + rand() * 1.8; q.tr = []; }
  }
}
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
const riseAt = (tt, x, y) => popJ((tt * 1.15 - Math.hypot(x, y) * 1.1) / .7);
const jacY = (t, x, y) => { const J = Jm(x, y, jacK(t), t - T.jac); return (clamp(Math.log(Math.max(J[0] * J[3] - J[1] * J[2], .05)), -.5, .5) * .42 + .015) * W.J * riseAt(t - T.jac, x, y); };
const phaseY = (t, x, y) => { const A = phaseA(t); return (.26 * Math.tanh(Math.hypot(A[0] * x + A[1] * y, A[2] * x + A[3] * y) * .32) + .012) * W.F * riseAt(t - T.phase, x, y); };
/* ---------------- scenes 13–17: one synthetic polycentric city, five readings of it ---------------- */
/* centres: x, y, width s, height A, pulse phase, pulse rate; the last two are voids (a lake, a park) */
const UC = [[.05, .02, .05, .78, 0, 1.7], [-.72, .32, .06, .5, 1.3, 1.4], [.78, -.38, .045, .55, 2.6, 2.1], [.62, .5, .07, .42, 4.0, 1.2], [-.55, -.5, .05, .45, 5.1, 1.9],
  [-.15, -.4, .05, -.38, .7, 1.1], [1.05, .1, .08, -.28, 3.3, 1.5]];
/* the centres breathe and drift; the fourth emerges during the Hessian scene */
const centres = t => UC.map(([x, y, s, A, ph, w], k) => { const tt = t - T.hes; return [x + .06 * Math.sin(.45 * tt + ph), y + .05 * Math.cos(.38 * tt + ph), s, A * (k === 3 ? up(tt, 1.4, 1.2) : 1) * (1 + .32 * Math.sin(w * tt + ph))]; });
const densC = (C, x, y) => { let v = 0; for (const [cx, cy, s, A] of C) v += A * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / s); return v; };
const gradC = (C, x, y) => { let gx = 0, gy = 0; for (const [cx, cy, s, A] of C) { const e = A * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / s); gx -= 2 * (x - cx) / s * e; gy -= 2 * (y - cy) / s * e; } return [gx, gy]; };
const hessC = (C, x, y) => { const H = [0, 0, 0]; for (const [cx, cy, s, A] of C) { const dx = x - cx, dy = y - cy, e = A * Math.exp(-(dx * dx + dy * dy) / s); H[0] += e * (4 * dx * dx / (s * s) - 2 / s); H[1] += e * 4 * dx * dy / (s * s); H[2] += e * (4 * dy * dy / (s * s) - 2 / s); } return H; };
const LN = HXN * HYN, LF = new Float32Array(LN * 4), LC = new Float32Array(LN * 4), LTMP = new Float32Array(LN), KTMP = new Float32Array(LN), LBUF = [new Float32Array(LN * 7), new Float32Array(LN * 7)];
const tileX = i => ((i + .5) / HXN * 2 - 1) * EXT * SA, tileY = j => ((j + .5) / HYN * 2 - 1) * EXT;
const tileOf = (x, y) => [clamp(Math.floor((x / (EXT * SA) + 1) / 2 * HXN), 0, HXN - 1), clamp(Math.floor((y / EXT + 1) / 2 * HYN), 0, HYN - 1)];
const lfTex = tex(HXN, HYN, gl.RGBA16F, gl.RGBA, gl.FLOAT, LF, gl.LINEAR), lcTex = tex(HXN, HYN, gl.RGBA16F, gl.RGBA, gl.FLOAT, LC, gl.NEAREST);
const popJ = x => { x = clamp(x); const y = x - 1; return 1 + 2.70158 * y * y * y + 1.70158 * y * y; };
const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const smooth = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const keyAt = (K, s) => { if (s <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) if (s < K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], inout((s - K[i][0]) / (K[i + 1][0] - K[i][0]))); return K[K.length - 1][1]; };
let LPAL = null;   /* palette, 0–1, refreshed per frame */

/* 13 · Hessian of the density: caps are centres, saddles the corridors between them, bowls the voids */
function hesTile(t, x, y, C, o) {
  const f = densC(C, x, y), [a, b, c] = hessC(C, x, y), tr = a + c, dt = a * c - b * b, d = Math.sqrt(Math.max(tr * tr / 4 - dt, 0));
  const mag = clamp(Math.sqrt(Math.max(Math.abs(tr / 2 - d), Math.abs(tr / 2 + d))) / 5.5);
  const col = dt < 0 ? mix3(LPAL.ink.map(v => v * .3), LPAL.hot, .35 + .65 * mag) : tr > 0 ? mix3(LPAL.ink.map(v => v * .25), LPAL.cool, .3 + .7 * mag) : mix3(LPAL.ink.map(v => v * .25), LPAL.a, .3 + .7 * mag);
  o[0] = f * .46 + .015; o[1] = f * 16; o[2] = smooth(.01, .08, Math.abs(f)); o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = mag;
}
/* 14 · kernel density: points drawn from that city, smoothed back with bandwidth h */
let KD = null;
function kdeInit() {
  const C = centres(T.kde).filter(c => c[3] > 0), r = rng(77), pts = [];
  let fm = 0; for (let k = 0; k < 400; k++) fm = Math.max(fm, densC(C, (r() * 2 - 1) * 1.5, (r() * 2 - 1) * .9)); fm *= 1.2;
  while (pts.length < 140) { const x = (r() * 2 - 1) * 1.5, y = (r() * 2 - 1) * .9; if (r() * fm < densC(C, x, y)) pts.push([x, y]); }
  const n = pts.length, mx = pts.reduce((a, p) => a + p[0], 0) / n, my = pts.reduce((a, p) => a + p[1], 0) / n;
  const sg = Math.sqrt((pts.reduce((a, p) => a + (p[0] - mx) ** 2 + (p[1] - my) ** 2, 0) / n) / 2), hs = sg * Math.pow(n, -1 / 6);
  /* integrated squared error against the true density on a coarse grid: one bandwidth per frame (kdeISE) */
  const G = [], gx = 48, gy = 30, dA = (3 / gx) * (1.8 / gy); let Z = 0;
  for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) { const x = ((i + .5) / gx * 2 - 1) * 1.5, y = ((j + .5) / gy * 2 - 1) * .9, p = Math.max(densC(C, x, y), 0); G.push([x, y, p]); Z += p * dA; }
  KD = { pts, n, sg, hs, G, Z, dA, ise: [], hopt: hs, arr: pts.map((_, i) => .1 + .9 * i / n) };
}
function kdeISE() {
  const q = KD.ise.length; if (q >= 28) return;
  const h = .02 * Math.pow(20, q / 27); let e = 0;
  for (const [x, y, p] of KD.G) { let f = 0; for (const [px, py] of KD.pts) f += Math.exp(-((x - px) ** 2 + (y - py) ** 2) / (2 * h * h)); f /= KD.n * 2 * Math.PI * h * h; e += (f - p / KD.Z) ** 2 * KD.dA; }
  KD.ise.push([h, e]); if (KD.ise.length === 28) KD.hopt = KD.ise.reduce((a, b) => b[1] < a[1] ? b : a)[0];
}
const kdeH = t => KD ? keyAt([[0, .1], [1.1, .1], [1.8, .028], [2.7, .4], [3.4, KD.hopt]], t - T.kde) : .1;
const kdeW = (t, i) => popJ(((t - T.kde) - KD.arr[i]) / .25);
function kdeField(t) {
  const h = kdeH(t), h2 = 2 * h * h, cut = 9 * h * h; let mx = 1e-9;
  for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) {
    const x = tileX(i), y = tileY(j); let f = 0;
    for (let q = 0; q < KD.n; q++) { const w = kdeW(t, q); if (w <= 0) continue; const d2 = (x - KD.pts[q][0]) ** 2 + (y - KD.pts[q][1]) ** 2; if (d2 < cut) f += w * Math.exp(-d2 / h2); }
    KTMP[k] = f; mx = Math.max(mx, f);
  }
  return mx;
}
function kdeTile(k, mx, o) {
  const v = KTMP[k] / mx, col = v > .7 ? mix3(LPAL.a, LPAL.hot, (v - .7) / .3) : mix3(LPAL.ink.map(c => c * .25), LPAL.a, .3 + v);
  o[0] = v * .4 + .012; o[1] = v * 10; o[2] = smooth(.02, .1, v); o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = Math.sqrt(v);
}
/* 15 · Huff catchments: each tile splits its demand over the centres by size and distance */
const HUFFC = () => [LPAL.a, LPAL.cool, mix3(LPAL.a, LPAL.hot, .45), mix3(LPAL.cool, LPAL.ink, .3), mix3(LPAL.a, LPAL.cool, .5)];
const huffB = t => keyAt([[0, 1.1], [.6, 1.1], [2.0, 3.2], [2.8, 1.8], [3.8, 2.6]], t - T.huff);
function huffAt(C, beta, x, y) {
  let S = 0, best = 0, bi = 0; const P = [];
  for (let j = 0; j < 5; j++) { const v = Math.max(C[j][3], .02) * Math.pow(Math.hypot(x - C[j][0], y - C[j][1]) + .05, -beta); P.push(v); S += v; if (v > best) { best = v; bi = j; } }
  return [P.map(v => v / S), bi, best / S];
}
let SHARES = [0, 0, 0, 0, 0];
function huffTile(C, beta, x, y, o, pal, acc) {
  const [P, bi, pm] = huffAt(C, beta, x, y), D = Math.max(densC(C, x, y), 0);
  if (acc) for (let j = 0; j < 5; j++) acc[j] += P[j] * D;
  const q = clamp((pm - .2) / .8), col = mix3(LPAL.ink.map(c => c * .25), pal[bi], .3 + .55 * q);
  o[0] = .02 + .32 * Math.pow(q, 1.3); o[1] = pm * 8; o[2] = .8; o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = .5 * q;
}
/* 16 · diffusion of a blocky density (the D∇²u of the governing form), explicit Euler, Neumann edges */
const LAP = { u: null, p: null, v: null, u0: null, steps: 0, acc: 0, added: 0, mass0: 0, sc: 0 };
const blockU = (C, i, j, seed) => { const bi = Math.floor(i / 2), bj = Math.floor(j / 2), hh = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7 + seed) * 43758.5453; return v - Math.floor(v); };
  const x = tileX(i), y = tileY(j); let d = 0; for (const [cx, cy, s, A] of C) if (A > 0) d += A * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (s * 3.2));
  return hh(bi, bj) < .22 ? 0 : clamp(d * 1.3) * (.3 + .95 * hh(bi + 7, bj + 3)); };
function lapInit() {
  const C = centres(T.lap), u = new Float32Array(LN);
  for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) u[k] = blockU(C, i, j, 1.7);
  LAP.u = u; LAP.p = u.slice(); LAP.v = u.slice(); LAP.u0 = u.slice(); LAP.mass0 = u.reduce((a, v) => a + v, 0);
}
const LAPNEW = { t: 2.3, c: [.95, .45], r: .36 };
function lapStep(t, dt) {
  if (!LAP.u) lapInit();
  const s = t - T.lap, u = LAP.u;
  /* new development: blocks drop onto one district at s = 1.9 and rise over 0.35 s */
  const want = popJ((s - LAPNEW.t) / .35);
  if (want > LAP.added) { const dk = want - LAP.added; LAP.added = want; const C = centres(T.lap);
    for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) { const d = Math.hypot(tileX(i) - LAPNEW.c[0], tileY(j) - LAPNEW.c[1]); if (d < LAPNEW.r) { const add = dk * blockU(C, i, j, 9.3) * 1.4 * (1 - d / LAPNEW.r) ** .5; u[k] += add; LAP.p[k] += add; } } }
  /* a smooth onset, and every step is shown as a blend from the previous state: no jumps between steps */
  LAP.acc += 13 * smooth(1.0, 1.7, s) * dt; let n = Math.min(8, Math.floor(LAP.acc)); LAP.acc -= n;
  while (n-- > 0) {
    LAP.p.set(u);
    for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) {
      const c = u[k], e = i < HXN - 1 ? u[k + 1] : c, w = i ? u[k - 1] : c, nn = j < HYN - 1 ? u[k + HXN] : c, ss = j ? u[k - HXN] : c;
      LTMP[k] = c + .2 * (e + w + nn + ss - 4 * c);
    }
    u.set(LTMP); LAP.steps++;
  }
  const fr = LAP.acc; for (let k = 0; k < LN; k++) LAP.v[k] = LAP.p[k] + (u[k] - LAP.p[k]) * fr;
}
const lapOf = (u, i, j) => { const k = j * HXN + i, c = u[k]; return (i < HXN - 1 ? u[k + 1] : c) + (i ? u[k - 1] : c) + (j < HYN - 1 ? u[k + HXN] : c) + (j ? u[k - HXN] : c) - 4 * c; };
function lapTile(i, j, k, sc, o) {
  const v = LAP.v[k], L = lapOf(LAP.v, i, j), m = clamp(Math.abs(L) / sc), col = L < 0 ? mix3(LPAL.ink.map(c => c * .25), LPAL.a, .3 + .7 * m) : mix3(LPAL.ink.map(c => c * .25), LPAL.cool, .3 + .7 * m);
  o[0] = Math.min(v, 1.3) * .42 + .012; o[1] = v * 12; o[2] = smooth(.02, .08, v); o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = Math.max(Math.sqrt(m), .25 * clamp(v));
}
/* 17 · commuting flows: v = k(t)∇φ + rot ψ; homes are sources in the morning, sinks in the evening */
const HOMES = [[-.95, .45, .09, -.55], [-.6, -.55, .08, -.5], [.4, .62, .09, -.45], [.95, .05, .08, -.4]], JOBS = [[.05, .02, .06, .85], [.78, -.38, .05, .55]];
const RING = [[.05, .02, .32, .22], [-.7, .1, .08, -.18]];
const commK = t => Math.cos(Math.PI * inout(span(t - T.div, 1.4, 2.9)));
const gG = (x, y, [cx, cy, s, A]) => { const e = A * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / s); return [-2 * (x - cx) / s * e, -2 * (y - cy) / s * e]; };
const lG = (x, y, [cx, cy, s, A]) => { const r2 = (x - cx) ** 2 + (y - cy) ** 2; return A * Math.exp(-r2 / s) * (4 * r2 / (s * s) - 4 / s); };
const velDv = (t, x, y) => { const k = commK(t); let vx = 0, vy = 0; for (const c of [...HOMES, ...JOBS]) { const g_ = gG(x, y, c); vx += k * g_[0]; vy += k * g_[1]; } for (const c of RING) { const g_ = gG(x, y, c); vx += g_[1]; vy -= g_[0]; } return [vx, vy]; };
const divJ = (t, x, y) => commK(t) * [...HOMES, ...JOBS].reduce((v, c) => v + lG(x, y, c), 0), curlJ = (x, y) => -RING.reduce((v, c) => v + lG(x, y, c), 0);
function divTile(t, x, y, o) {
  const dv = divJ(t, x, y), cu = curlJ(x, y), cm = clamp(Math.abs(cu) / 12), dm = clamp(Math.abs(dv) / 30);
  /* sources ember, sinks cyan; turning lifts the tile toward white */
  const col = mix3(mix3(LPAL.ink.map(c => c * .25), dv > 0 ? LPAL.a : LPAL.cool, .3 + .7 * dm), LPAL.hot, .7 * cm);
  o[0] = clamp(dv * .0048, -.28, .28) + .014; o[1] = dv * .25; o[2] = smooth(1, 6, Math.abs(dv)) * .7; o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = Math.max(cm, dm);
}
const divProbe = t => { if (probeOn()) return UP.w; const a = (t - T.div) * .9; return [-.05 + .55 * Math.cos(a), .05 + .38 * Math.sin(a)]; };

/* 18 · LISA: z of Δu as tiles, then the tiles shuffle through the permutation null, then only significant clusters stand */
function lisaTile(t, k, o) {
  const L = LISA, s = t - T.lisa, d = LPAL.ink.map(c => c * .25);
  if (!L || isNaN(L.z[k])) { o[0] = .008; o[1] = 0; o[2] = 0; o[3] = d[0]; o[4] = d[1]; o[5] = d[2]; o[6] = .02; return; }
  const z = L.z[k], pm = smooth(1.0, 1.25, s) * (1 - smooth(2.0, 2.35, s));
  const hsh = Math.sin(k * 12.9898 + Math.floor(s * 9) * 78.233) * 43758.5453, zp = L.perm[Math.floor((hsh - Math.floor(hsh)) * L.perm.length)];
  const zz = lerp(z, zp, pm), hz = .03 + .09 * clamp(zz, -1.5, 3), colZ = mix3(d, zz >= 0 ? LPAL.a : LPAL.cool, .25 + .5 * clamp(Math.abs(zz) / 2.5));
  const sig = L.p[k] <= .05 && !isNaN(L.I[k]), q = L.quad[k], ck = smooth(2.2, 2.6, s), rise = popJ((s - 2.2 - L.p[k] * 8) / .45);
  const qc = q === 1 ? LPAL.a : q === 3 ? LPAL.cool : q === 4 ? mix3(LPAL.a, LPAL.hot, .6) : mix3(LPAL.cool, LPAL.hot, .5);
  const hI = sig ? .04 + .34 * clamp(Math.abs(L.I[k]) / L.I95) * rise : .008, colI = sig ? mix3(d, qc, .45 + .55 * rise) : d;
  const col = mix3(colZ, colI, ck);
  o[0] = lerp(hz, hI, ck); o[1] = (ck > .5 ? (sig ? Math.abs(L.I[k]) / L.I95 * 6 : 0) : zz * 5); o[2] = .5; o[3] = col[0]; o[4] = col[1]; o[5] = col[2];
  o[6] = lerp(.25 + .35 * clamp(Math.abs(zz) / 2.5), sig ? .5 + .5 * rise : .05, ck);
}

/* one frame of the land: the current reading, morphing from the previous one in a travelling wave of tiles */
const LSC = ["hes", "kde", "huff", "lap", "div", "lisa"];
function landStep(t, dt) {
  if (t >= T.phase && !KD) kdeInit();
  if (KD) kdeISE();
  if (t >= T.lap && t < T.cls + 1) lapStep(t, dt);
}
function landScene(id, t, pre) {
  const C = centres(t), o = [0, 0, 0, 0, 0, 0, 0], out = LBUF[pre ? 1 : 0];
  let mx = 0, sc = 0, pal = null, beta = 0, acc = null;
  if (id === "kde") { if (!KD) kdeInit(); mx = kdeField(t); }
  if (id === "huff") { pal = HUFFC(); beta = huffB(t); acc = [0, 0, 0, 0, 0]; }
  if (id === "lap") { if (!LAP.u) lapInit(); for (let j = 0; j < HYN; j++) for (let i = 0; i < HXN; i++) sc = Math.max(sc, Math.abs(lapOf(LAP.v, i, j))); LAP.sc = LAP.sc ? lerp(LAP.sc, sc, .12) : sc; sc = Math.max(LAP.sc * .6, 1e-4); }
  for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) {
    const x = tileX(i), y = tileY(j);
    if (id === "hes") hesTile(t, x, y, C, o); else if (id === "kde") kdeTile(k, mx, o); else if (id === "huff") huffTile(C, beta, x, y, o, pal, acc); else if (id === "lap") lapTile(i, j, k, sc, o); else if (id === "lisa") lisaTile(t, k, o); else divTile(t, x, y, o);
    out.set(o, k * 7);
  }
  if (acc && !pre) { const S = acc.reduce((a, v) => a + v, 0) || 1; SHARES = acc.map(v => v / S); }
  return out;
}
function landFrame(t) {
  let si = 0; LSC.forEach((id, i) => { if (t >= T[id]) si = i; });
  const cur = landScene(LSC[si], t, false), tt = t - T[LSC[si]];
  const morph = si > 0 && tt < 1.3, prev = morph ? landScene(LSC[si - 1], t, true) : null;
  for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) {
    const x = tileX(i), y = tileY(j), r = Math.hypot(x, y);
    let m = 1, crest = 0;
    if (morph) { const z = clamp((tt * 1.5 - r * .55) / .45); m = inout(z); crest = .07 * Math.sin(Math.PI * z); }
    const rise = si === 0 ? popJ((tt * 1.15 - r * 1.1) / .7) : 1, c = k * 7;
    const v = q => prev ? lerp(prev[c + q], cur[c + q], m) : cur[c + q];
    LF[k * 4] = v(0) * rise + crest * (1 + .6 * Math.sin(i * 1.7 + j * 2.3)); LF[k * 4 + 1] = v(1); LF[k * 4 + 2] = v(2) * rise; LF[k * 4 + 3] = 0;
    LC[k * 4] = v(3); LC[k * 4 + 1] = v(4); LC[k * 4 + 2] = v(5); LC[k * 4 + 3] = v(6) * (1 + 2.2 * crest);
  }
  /* ambient occlusion: a tile beside taller tiles sits in their shade */
  for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) {
    const h = LF[k * 4]; let oc = 0;
    if (i > 0) oc += Math.max(0, LF[(k - 1) * 4] - h); if (i < HXN - 1) oc += Math.max(0, LF[(k + 1) * 4] - h);
    if (j > 0) oc += Math.max(0, LF[(k - HXN) * 4] - h); if (j < HYN - 1) oc += Math.max(0, LF[(k + HXN) * 4] - h);
    LF[k * 4 + 3] = Math.min(.85, oc * 2.6);
  }
  gl.bindTexture(gl.TEXTURE_2D, lfTex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, HXN, HYN, gl.RGBA, gl.FLOAT, LF);
  gl.bindTexture(gl.TEXTURE_2D, lcTex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, HXN, HYN, gl.RGBA, gl.FLOAT, LC);
}
const landY = (t, x, y) => { const [i, j] = tileOf(x, y); return LF[(j * HXN + i) * 4] * W.L; };
const landRise = (t, x, y) => clamp((t - T.hes) * 1.15 - Math.hypot(x, y) * 1.1);

/* the Hessian probe walks from a void over a corridor saddle up to the main centre */
const HPATH = [[-.2, -.5], [-.36, -.22], [-.15, -.02], [.06, .04]];
function hesProbe(t) {
  const C = centres(t), q = inout(span(t, T.hes + 1.1, T.kde - .2)) * (HPATH.length - 1), i = Math.min(HPATH.length - 2, Math.floor(q)), f = q - i;
  const [x, y] = probeOn() ? UP.w : [lerp(HPATH[i][0], HPATH[i + 1][0], f), lerp(HPATH[i][1], HPATH[i + 1][1], f)];
  const H = hessC(C, x, y), h = 1e-4, gxp = gradC(C, x + h, y), gxm = gradC(C, x - h, y), gyp = gradC(C, x, y + h), gym = gradC(C, x, y - h);
  const JG = [(gxp[0] - gxm[0]) / (2 * h), (gyp[0] - gym[0]) / (2 * h), (gxp[1] - gxm[1]) / (2 * h), (gyp[1] - gym[1]) / (2 * h)];
  const diff = Math.max(Math.abs(H[0] - JG[0]), Math.abs(H[1] - JG[1]), Math.abs(H[1] - JG[2]), Math.abs(H[2] - JG[3]));
  return { x, y, H, JG, diff, e: eig2(H), C };
}
/* the 2×2 singular value decomposition: J = U Σ Vᵀ */
function svd2([a, b, c, d]) {
  const e = (a + d) / 2, f = (a - d) / 2, g = (c + b) / 2, h = (c - b) / 2, q = Math.hypot(e, h), r = Math.hypot(f, g);
  const s1 = q + r, s2 = Math.abs(q - r), a1 = Math.atan2(g, f), a2 = Math.atan2(h, e), th = (a2 - a1) / 2, ph = (a2 + a1) / 2;
  return { s1, s2, u1: [Math.cos(ph), Math.sin(ph)], u2: [-Math.sin(ph), Math.cos(ph)], th };
}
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
  LISA = lisaFrom(dlt, U0, U1);
}
/* local Moran on the tile grid: z of Δu over settled tiles, rook W row-standardised, 99 conditional permutations */
let LISA = null;
function lisaFrom(dlt, U0, U1) {
  const x = new Float32Array(LN), cnt = new Float32Array(LN), ok = new Float32Array(LN);
  for (let j = 0; j < UH; j++) for (let i = 0; i < UW; i++) {
    const k = Math.min(HYN - 1, Math.floor(j * HYN / UH)) * HXN + Math.min(HXN - 1, Math.floor(i * HXN / UW)), q = j * UW + i;
    x[k] += dlt[q]; cnt[k]++; if (U0[q] > .02 || U1[q] > .02) ok[k]++;
  }
  const z = new Float32Array(LN).fill(NaN), idx = [];
  for (let k = 0; k < LN; k++) { x[k] /= cnt[k] || 1; if (cnt[k] && ok[k] > cnt[k] * .5) idx.push(k); }
  const n = idx.length; if (n < 8) return null;
  let mu = 0; for (const k of idx) mu += x[k]; mu /= n; let sd = 0; for (const k of idx) sd += (x[k] - mu) ** 2; sd = Math.sqrt(sd / n) || 1;
  for (const k of idx) z[k] = (x[k] - mu) / sd;
  const lag = new Float32Array(LN).fill(NaN), I = new Float32Array(LN).fill(NaN), p = new Float32Array(LN).fill(1), quad = new Uint8Array(LN), nbn = new Uint8Array(LN);
  const r = rng(1995); let sI = 0, sZ = 0; const pts = [];
  for (const k of idx) {
    const i = k % HXN, j = (k / HXN) | 0; let s = 0, m = 0;
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= HXN || jj >= HYN) continue; const v = z[jj * HXN + ii]; if (!isNaN(v)) { s += v; m++; } }
    if (!m) continue;
    lag[k] = s / m; I[k] = z[k] * lag[k]; nbn[k] = m; sI += I[k]; sZ += z[k] * z[k];
    let c = 0; for (let q = 0; q < 99; q++) { let ss = 0; for (let e = 0; e < m; e++) { let o; do { o = idx[(r() * n) | 0]; } while (o === k); ss += z[o]; } if (Math.abs(z[k] * ss / m) >= Math.abs(I[k])) c++; }
    p[k] = (c + 1) / 100;
    quad[k] = z[k] >= 0 ? (lag[k] >= 0 ? 1 : 4) : (lag[k] >= 0 ? 2 : 3);   /* 1 HH, 2 LH, 3 LL, 4 HL */
    if (pts.length < 600 || r() < .3) pts.push([z[k], lag[k], p[k] <= .05 ? quad[k] : 0]);
  }
  const cnts = [0, 0, 0, 0, 0]; let nv = 0; for (const k of idx) if (!isNaN(I[k])) { nv++; if (p[k] <= .05) cnts[quad[k]]++; }
  const Iabs = idx.filter(k => !isNaN(I[k])).map(k => Math.abs(I[k])).sort((a, b) => a - b), I95 = Iabs[Math.floor(Iabs.length * .95)] || 1;
  return { z, lag, I, p, quad, idx, n: nv, Ig: sI / (sZ || 1), cnts, pts: pts.slice(0, 900), I95, perm: Float32Array.from(idx.map(k => z[k])) };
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
  [T.drum + 1.1, 42, .65, 1.0, .04, 0, .16], [T.chl + .3, 58, .85, 1.04, .03, 0, .16], [T.chl + 2.4, 40, 1.05, .98, .04, 0, .16], [T.chl + 4.6, 64, 1.22, 1.0, .03, 0, .16],
  [T.minimal - .3, 50, 1.35, 1.04, .03, 0, .18], [T.minimal + 1.0, 16, 1.6, 1.12, 0, .34, .2], [T.mobius + .9, 34, 2.3, 1.12, 0, .3, .2], [T.torus + .9, 42, 2.85, 1.3, 0, .28, .2],
  [T.jac + .2, 52, 3.05, 1.12, .03, 0, .15], [T.jac + 2.4, 38, 3.3, 1.04, .05, .03, .16],
  [T.phase + .4, 56, 3.5, 1.22, .03, 0, .15], [T.phase + 2.6, 46, 3.75, 1.16, .04, .02, .16],
  [T.hes + 1.6, 36, 4.05, 1.0, .05, .05, .16], [T.kde + 1.9, 48, 4.3, .98, .05, .04, .16], [T.huff + 1.9, 52, 4.6, 1.26, .04, .03, .16],
  [T.lap + 1.9, 40, 4.9, 1.1, .05, .05, .16], [T.div + 1.9, 50, 5.2, 1.06, .04, 0, .15], [T.lisa + 2.0, 60, 5.33, 1.22, .04, 0, .15],
  [T.cls + 1.0, 36, 5.45, 1.02, .04, 0, .14], [T.cls + 2.5, 26, 5.85, .9, .1, .02, .14], [T.cls + 3.9, 50, 6.1, 1.08, .04, 0, .1],
  [T.fractal + .9, 89.9, 6.2832, 1, 0], [T.formb, 89.9, 6.2832, 1, 0], [T.r1, 54, 5.86, .9, .12], [T.end + 4, 51, 5.66, .92, .1]
];
let MVP, EYE, TILT = 0, HGT = 0, camAz = 0, camEl = 0;
function camera(t) {
  let i = 0; while (i < KEYS.length - 2 && t >= KEYS[i + 1][0]) i++;
  const A = KEYS[i], B = KEYS[i + 1], k = inout(span(t, A[0], B[0]));
  const elD = clamp(lerp(A[1], B[1], k) + (A[1] < 89 || B[1] < 89 ? camEl : 0), 8, 89.9), el = elD * Math.PI / 180, az = lerp(A[2], B[2], k) + camAz, d = D0 * lerp(A[3], B[3], k), tz = lerp(A[4], B[4], k), ty = lerp(A[5] || 0, B[5] || 0, k);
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
    D: up(t, T.drum, .9) * down(t, T.chl, .9),
    Ch: up(t, T.chl, .8) * down(t, T.minimal, .9),
    Mn: up(t, T.minimal - .1, 1) * down(t, T.jac, .9),
    J: up(t, T.jac, .8) * down(t, T.phase, .9),
    F: up(t, T.phase, .8) * down(t, T.hes, .9),
    L: up(t, T.hes, .7) * down(t, T.cls, .9),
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
  if (W.L > .002) { LPAL = { a: n3(PAL.a), ink: n3(PAL.ink), hot: n3(PAL.hot), cool: n3(PAL.cool) }; landFrame(t); }
  bind(0, gs[0].tex, "s"); bind(1, us[0].tex, "uT"); bind(2, aTex, "aT"); bind(3, kTex, "kT"); bind(4, lfTex, "lfT"); bind(5, lcTex, "lcT");
  gl.uniformMatrix4fv(u.mvp, false, MVP);
  const f1 = (n, v) => gl.uniform1f(u[n], v);
  f1("sa", SA); f1("ext", EXT); f1("hgt", HGT); f1("tilt", TILT); f1("paper", PAL.paper); f1("time", t);
  f1("grid", Math.max(.07 * clamp(TILT * 2) * W.C * (1 - span(t, T.c0, T.c0 + .8)), .26 * W.S, .12 * W.Mn));
  f1("gridN", W.S > .02 ? 10 : 4);
  f1("wP", W.P); f1("wS", W.S); f1("wR", W.R); f1("wU", W.U); f1("wUh", W.Uh); f1("wT", W.A); f1("wB", W.B); f1("wK", W.K); f1("wC", W.C);
  f1("TX", TX); f1("TY", TY); f1("sweep", SWEEP);
  f1("wJ", W.J); f1("wL", W.L); f1("jk", jacK(t)); f1("jt", t - T.jac); f1("ext", EXT);
  f1("rJ", (t - T.jac) * 1.15); f1("rF", (t - T.phase) * 1.15); f1("rCh", (t - T.chl) * 1.15);
  f1("CX", Math.round(HXN * 2.6)); f1("CY", Math.round(HYN * 2.6));
  f1("wF", W.F); f1("wCh", W.Ch); f1("chT", t - T.chl); f1("sunA", 2.35 + 1.25 * inout(span(t, T.cls, T.fractal + 1))); f1("shQ", QUAL > 1 ? 1 : 0);
  { const A = phaseA(t); gl.uniform4f(u.Aph, A[0], A[1], A[2], A[3]); const c = chlPair(t);
    gl.uniform4f(u.chA, c.A[0], c.A[1], c.A[2], c.wA); gl.uniform4f(u.chB, c.B[0], c.B[1], c.B[2], c.wB); f1("chS", c.sand); }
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
  if (PAL.glow > 0 && QUAL > 0) {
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
  gl.uniform3fv(cu.bg, Cc.bg); gl.uniform1f(cu.glow, QUAL > 0 ? PAL.glow : 0); gl.uniform1f(cu.time, t % 7); gl.uniform1f(cu.paper, PAL.paper);
  { const fp = project(MVP, 0, .05, 0); gl.uniform1f(cu.dof, QUAL > 1 && !flipping ? .65 * TILT * (1 - W.Mn) * (1 - W.P) : 0); gl.uniform1f(cu.focus, clamp(1 - fp[1] / VH, .2, .8)); gl.uniform2f(cu.px, 1 / cv.width, 1 / cv.height); }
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
  const P = jacProbe(t), a = W.J * up(t, T.jac + .5, .6), k = jacK(t), tt = t - T.jac;
  if (a <= .01) return;
  g.save(); g.globalCompositeOperation = ADD(); g.lineCap = "round"; g.lineJoin = "round";
  /* the displacement field F(P) − P, drawn on the tiles */
  g.strokeStyle = rgba(PAL.ink, .32 * a); g.lineWidth = 1; g.beginPath();
  for (let j = 0; j < 11; j++) for (let i = 0; i < 19; i++) {
    const x = (i / 18 * 2 - 1) * 1.45, y = (j / 10 * 2 - 1) * .88, F_ = Fmap(x, y, k, tt), dx = F_[0] - x, dy = F_[1] - y, m = Math.hypot(dx, dy);
    if (m < .004 || riseAt(tt, x, y) < .5) continue;
    const s0 = project(MVP, F_[0] - dx, jacY(t, x, y) + .012, F_[1] - dy), s1 = project(MVP, F_[0], jacY(t, x, y) + .012, F_[1]);
    g.moveTo(s0[0], s0[1]); g.lineTo(s1[0], s1[1]);
    const an = Math.atan2(s1[1] - s0[1], s1[0] - s0[0]);
    g.moveTo(s1[0], s1[1]); g.lineTo(s1[0] - 4 * Math.cos(an - .5), s1[1] - 4 * Math.sin(an - .5));
    g.moveTo(s1[0], s1[1]); g.lineTo(s1[0] - 4 * Math.cos(an + .5), s1[1] - 4 * Math.sin(an + .5));
  }
  g.stroke();
  const yP = jacY(t, ...JP) + .03, S = (x, z) => project(MVP, x, yP, z);
  const ed = P.edge.map(([x, z]) => S(x, z)); line(g, [...ed, ed[0]], hot(), .95 * a, 1.8);
  const [j11, j12, j21, j22] = P.J, c = P.c;
  const lin = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => S(c[0] + (j11 * u + j12 * v) * JS / 2, c[1] + (j21 * u + j22 * v) * JS / 2));
  g.setLineDash([5, 4]); line(g, [...lin, lin[0]], PAL.a, .9 * a, 1.2); g.setLineDash([]);
  /* the two principal stretch directions, σ₁ and σ₂ long */
  const sv = svd2(P.J), o = S(c[0], c[1]);
  [[sv.u1, sv.s1, PAL.a], [sv.u2, sv.s2, PAL.cool]].forEach(([u_, sg, col]) => { const L = JS * 1.6 * sg, e1 = S(c[0] + u_[0] * L, c[1] + u_[1] * L), e2 = S(c[0] - u_[0] * L, c[1] - u_[1] * L); line(g, [e2, o, e1], col, a, 2.2); [e1, e2].forEach(e => { g.fillStyle = rgba(col, a); g.beginPath(); g.arc(e[0], e[1], 2.6, 0, 6.283); g.fill(); }); });
  g.fillStyle = rgba(hot(), a); g.beginPath(); g.arc(o[0], o[1], 3.2, 0, 6.283); g.fill();
  g.restore();
}
/* streaks on the two flow landscapes */
function drawFlow(t, hy, a) {
  if (a <= .01) return;
  g.save(); g.globalCompositeOperation = ADD(); g.lineCap = "round"; g.lineWidth = 1.3;
  for (const [lo, hi, al] of [[0, 5, .25], [5, 10, .55], [9, 14, .95]]) {
    g.strokeStyle = rgba(hot(), al * a); g.beginPath();
    for (const q of PARTS) { const tr = q.tr; for (let i = Math.max(1, lo); i < Math.min(tr.length, hi); i++) { const s0 = project(MVP, tr[i - 1][0], hy(t, ...tr[i - 1]) + .015, tr[i - 1][1]), s1 = project(MVP, tr[i][0], hy(t, ...tr[i]) + .015, tr[i][1]); g.moveTo(s0[0], s0[1]); g.lineTo(s1[0], s1[1]); } }
    g.stroke();
  }
  g.restore();
}
/* KDE: the sample points rain onto the city, each a small hot dot */
function drawKde(t) {
  const a = W.L * up(t, T.kde, .4) * down(t, T.huff, .6); if (a <= .01 || !KD) return;
  g.save(); g.globalCompositeOperation = ADD();
  for (let i = 0; i < KD.n; i++) {
    const s = (t - T.kde) - KD.arr[i]; if (s < -.35) continue;
    const [x, y] = KD.pts[i], fall = Math.max(0, -s) / .35, gy = landY(t, x, y), p = project(MVP, x, gy + .01 + fall * fall * .6, y);
    if (s < 0) { const q = project(MVP, x, gy + .01 + (fall * fall + .12) * .6, y); line(g, [q, p], hot(), .5 * a * (1 - fall), 1); }
    g.fillStyle = rgba(s < .3 ? hot() : PAL.ink, a * (s < 0 ? 1 - fall : .85)); g.beginPath(); g.arc(p[0], p[1], s < .3 ? 2.6 : 1.7, 0, 6.283); g.fill();
  }
  /* the current bandwidth, drawn as a ring on the ground at the main centre */
  const h = kdeH(t), C0 = [.05, .02], ring = []; for (let k = 0; k <= 48; k++) { const an = k / 48 * 6.283; ring.push(project(MVP, C0[0] + h * Math.cos(an), .01, C0[1] + h * Math.sin(an))); }
  line(g, ring, PAL.cool, .8 * a, 1.2);
  g.restore();
}
/* Huff: centre rings sized by S, shoppers flowing to the winning centre */
function drawHuff(t) {
  const a = W.L * up(t, T.huff, .5) * down(t, T.lap, .6); if (a <= .01) return;
  const C = centres(t), pal = [PAL.a, PAL.cool, PAL.hot, PAL.cool, PAL.a];
  g.save(); g.globalCompositeOperation = ADD();
  for (let j = 0; j < 5; j++) { const [x, y, , S] = C[j], R = .03 + .07 * clamp(S), gy = landY(t, x, y) + .02, ring = [];
    for (let k = 0; k <= 40; k++) { const an = k / 40 * 6.283; ring.push(project(MVP, x + R * Math.cos(an), gy, y + R * Math.sin(an))); }
    line(g, ring, pal[j], .95 * a, 1.6); const o = project(MVP, x, gy, y); g.fillStyle = rgba(pal[j], a); g.beginPath(); g.arc(o[0], o[1], 3, 0, 6.283); g.fill();
    g.fillStyle = rgba(PAL.ink, .8 * a); g.font = "500 10px " + getComputedStyle(html).getPropertyValue("--font-mono"); g.fillText(`S${"₁₂₃₄₅"[j]}`, o[0] + 7, o[1] - 7); }
  g.restore();
}

/* the Hessian overlay: the gradient field on the city and the two principal directions at the probe */
function drawHes(t) {
  const a = W.L * down(t, T.kde, .6);
  if (a <= .01) return;
  const C = centres(t);
  g.save(); g.globalCompositeOperation = ADD(); g.lineCap = "round";
  g.strokeStyle = rgba(PAL.ink, .38 * a); g.lineWidth = 1; g.beginPath();
  for (let j = 0; j < 11; j++) for (let i = 0; i < 19; i++) {
    const x = (i / 18 * 2 - 1) * 1.45, y = (j / 10 * 2 - 1) * .88, gr = gradC(C, x, y), m = Math.hypot(gr[0], gr[1]);
    if (m < .05 || landRise(t, x, y) < .5) continue;
    const L = .075 * Math.min(1, m / 3), ex = x + gr[0] / m * L, ey = y + gr[1] / m * L;
    const s0 = project(MVP, x, landY(t, x, y) + .01, y), s1 = project(MVP, ex, landY(t, ex, ey) + .01, ey);
    g.moveTo(s0[0], s0[1]); g.lineTo(s1[0], s1[1]);
    const ang = Math.atan2(s1[1] - s0[1], s1[0] - s0[0]);
    g.moveTo(s1[0], s1[1]); g.lineTo(s1[0] - 4 * Math.cos(ang - .5), s1[1] - 4 * Math.sin(ang - .5));
    g.moveTo(s1[0], s1[1]); g.lineTo(s1[0] - 4 * Math.cos(ang + .5), s1[1] - 4 * Math.sin(ang + .5));
  }
  g.stroke();
  const P = hesProbe(t), pa = a * up(t, T.hes + .9, .5);
  if (pa > .01) {
    const [l1, l2, v1, v2] = P.e, yP = landY(t, P.x, P.y) + .03, o = project(MVP, P.x, yP, P.y);
    [[l1, v1], [l2, v2]].forEach(([l, v]) => {
      const L = .1 + .1 * Math.min(1, Math.abs(l) / 12), col = l < 0 ? PAL.a : PAL.cool;
      const e1 = project(MVP, P.x + v[0] * L, yP, P.y + v[1] * L), e2 = project(MVP, P.x - v[0] * L, yP, P.y - v[1] * L);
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
  jac: { sbars: t => { const P = jacProbe(t), sv = svd2(P.J); return [["σ₁", sv.s1, 1, .5], ["σ₂", sv.s2, 1, .5]]; },
    title: L3("stretch factors of J at the probe", "sondada J'nin gerilme çarpanları", "Streckfaktoren von J an der Sonde"),
    read: t => { const P = jacProbe(t), sv = svd2(P.J); return [`σ₁ = ${sv.s1.toFixed(2)} · σ₂ = ${sv.s2.toFixed(2)} · det J = σ₁σ₂ = ${(sv.s1 * sv.s2).toFixed(2)}`, `A′/A = ${P.ratio.toFixed(2)} (${L3("exact image of the cell", "hücrenin tam görüntüsü", "exaktes Bild der Zelle")})`]; } },
  phase: { td: true, title: L3("trace–determinant plane of A", "A'nın iz–determinant düzlemi", "Spur-Determinanten-Ebene von A"),
    read: t => { const A = phaseA(t), [tr, det, nm] = phaseClass(A), f = v => (v < 0 ? "−" : "") + Math.abs(v).toFixed(2); return [`tr A = ${f(tr)} · det A = ${f(det)} · ${nm}`, `A = [${f(A[0])} ${f(A[1])}; ${f(A[2])} ${f(A[3])}]`]; } },
  hes: { sbars: t => { const [l1, l2] = hesProbe(t).e, sc = Math.max(4, Math.abs(l1), Math.abs(l2)) * 1.1; return [["λ₁", l1, 0, sc], ["λ₂", l2, 0, sc]]; },
    title: L3("eigenvalues of H_f at the probe", "sondada H_f özdeğerleri", "Eigenwerte von H_f an der Sonde"),
    read: t => { const P = hesProbe(t), [l1, l2] = P.e, f = v => (v < 0 ? "−" : "") + Math.abs(v).toFixed(2);
      const cls = l1 * l2 < 0 ? L3("saddle · corridor", "semer · koridor", "Sattel · Korridor") : l1 > 0 ? L3("bowl · void", "çanak · boşluk", "Schale · Leere") : L3("cap · centre", "tepe · merkez", "Kuppe · Zentrum");
      return [`λ₁ = ${f(l1)} · λ₂ = ${f(l2)} · ${cls}`, `H_f = J∇f = [${f(P.H[0])} ${f(P.H[1])}; ${f(P.H[1])} ${f(P.H[2])}]`]; } },
  kde: { title: L3("integrated squared error vs bandwidth", "bant genişliğine göre karesel hata", "integrierter quadrat. Fehler vs. Bandbreite"), ax: ["log h", "ISE"],
    f: () => { const E = KD ? KD.ise : []; if (E.length < 2) return curve(() => .5); const l = E.map(e => Math.log(e[1])), lo = Math.min(...l), hi = Math.max(...l);
      return curve(x => { const q = Math.min(x * 27, E.length - 1), i = Math.min(Math.floor(q), E.length - 2), f = q - i; return .08 + .84 * (lerp(l[i], l[i + 1], f) - lo) / (hi - lo || 1); }); },
    mark: t => { const E = KD ? KD.ise : [], x = clamp(Math.log(kdeH(t) / .02) / Math.log(20)); if (E.length < 28) return [x, .5]; const l = E.map(e => Math.log(e[1])), lo = Math.min(...l), hi = Math.max(...l), q = x * 27, i = Math.min(Math.floor(q), 26); return [x, .08 + .84 * (lerp(l[i], l[i + 1], q - i) - lo) / (hi - lo || 1)]; },
    read: t => KD ? [`h = ${kdeH(t).toFixed(3)} · h_ISE = ${KD.hopt.toFixed(3)}`, `n = ${KD.n} · Silverman h* = ${KD.hs.toFixed(3)} ${L3("(too wide)", "(geniş)", "(zu breit)")}`] : ["", ""] },
  huff: { rows: () => { const pal = [PAL.a, PAL.cool, PAL.hot, PAL.cool, PAL.a], mx = Math.max(...SHARES, 1e-6); return SHARES.map((v, j) => [`S${"₁₂₃₄₅"[j]} · ${(v * 100).toFixed(1)}%`, v / mx, pal[j]]); },
    title: L3("share of demand E_j / ΣD", "talep payı E_j / ΣD", "Nachfrageanteil E_j / ΣD"),
    read: t => [`β = ${huffB(t).toFixed(2)} · α = 1`, L3("D = density of scene 13 · S = peak height", "D = 13. sahnenin yoğunluğu · S = tepe yüksekliği", "D = Dichte aus Szene 13 · S = Gipfelhöhe")] },
  lap: { title: L3("u along the middle row: now · t = 0", "orta satırda u: şimdi · t = 0", "u entlang der Mittelzeile: jetzt · t = 0"), ax: ["x", "u"],
    f: () => { const u = LAP.v, j = HYN >> 1; return curve(x => u ? .06 + Math.min(u[j * HXN + Math.round(x * (HXN - 1))], 1.4) / 1.6 : .06); },
    g: () => { const u = LAP.u0, j = HYN >> 1; return curve(x => u ? .06 + Math.min(u[j * HXN + Math.round(x * (HXN - 1))], 1.4) / 1.6 : .06); },
    read: () => { const dA = (2 * EXT * SA / HXN) * (2 * EXT / HYN), m = LAP.u ? LAP.u.reduce((a, v) => a + v, 0) * dA : 0;
      return [`∫u dA = ${m.toFixed(3)} · ${L3("kept by diffusion", "difüzyonla korunur", "durch Diffusion erhalten")}`, `${LAP.steps} ${L3("steps", "adım", "Schritte")} · D Δt/Δx² = 0.2${LAP.added > .5 ? " · " + L3("+ new blocks", "+ yeni bloklar", "+ neue Blöcke") : ""}`]; } },
  div: { sbars: t => { const q = divProbe(t); return [["∇·v", divJ(t, ...q), 0, 30], ["∇×v", curlJ(...q), 0, 10]]; },
    title: L3("divergence and curl at the probe", "sondada diverjans ve rotasyonel", "Divergenz und Rotation an der Sonde"),
    read: t => { const q = divProbe(t), f = v => (v < 0 ? "−" : "") + Math.abs(v).toFixed(1), k = commK(t);
      return [`∇·v = ${f(divJ(t, ...q))} · ∇×v = ${f(curlJ(...q))}`, k > .2 ? L3("morning: homes → jobs", "sabah: konut → iş", "Morgen: Wohnen → Arbeit") : k < -.2 ? L3("evening: jobs → homes", "akşam: iş → konut", "Abend: Arbeit → Wohnen") : L3("the flow turns", "akış dönüyor", "der Fluss kehrt um")]; } },
  chl: { title: L3("w along one row of the plate", "plakanın bir satırında w", "w entlang einer Zeile der Platte"), ax: ["x", "w"],
    f: t => { const c = chlPair(t), tt = t - T.chl, om = M => 1.6 + .55 * Math.hypot(M[0], M[1]); return curve(x => .5 + .26 * (c.wA * chlJ(x, .3, c.A) * Math.cos(om(c.A) * tt) + c.wB * chlJ(x, .3, c.B) * Math.cos(om(c.B) * tt + 1))); },
    read: t => { const c = chlPair(t), M = c.wA >= c.wB ? c.A : c.B, i = c.wA >= c.wB ? c.i : c.i + 1; return [`(m, n) = (${M[0]}, ${M[1]}) · ${M[2] > 0 ? "+" : "−"} · ${L3("nodal lines: w = 0", "düğüm çizgileri: w = 0", "Knotenlinien: w = 0")}`, `${L3("mode", "mod", "Mode")} ${i + 1} / ${CHM.length} · ${L3("sand gathers on w = 0", "kum w = 0'da toplanır", "Sand sammelt sich auf w = 0")}`]; } },
  lisa: { scatter: true, title: L3("Moran scatterplot: Wz against z", "Moran saçılım grafiği: Wz ve z", "Moran-Streudiagramm: Wz gegen z"), ax: ["z", "Wz"],
    read: () => LISA ? [`I = ${LISA.Ig.toFixed(3)} · HH ${LISA.cnts[1]} · LL ${LISA.cnts[3]} · HL ${LISA.cnts[4]} · LH ${LISA.cnts[2]}`, `n = ${LISA.n} · 99 ${L3("permutations", "permütasyon", "Permutationen")} · p ≤ 0.05`] : ["", ""] },
  cls: { bars: true, title: L3("classes of Δu · settled cells", "Δu sınıfları · yerleşik hücreler", "Klassen von Δu · besiedelte Zellen"),
    read: () => CL ? [`Moran’s I = ${CL.I.toFixed(3)}`, `δ = 0.1 · ${L3("rook contiguity", "kenar komşuluğu", "Rook-Nachbarschaft")} · n = ${CL.n}`] : ["", ""] },
  fractal: { title: L3("settlement front r(t)", "yerleşim cephesi r(t)", "Siedlungsfront r(t)"), ax: ["t", "r"],
    f: t => { const k = span(t, WAVE.t0, WAVE.t1); return curve(x => x <= k ? meas(x) : meas(k)); },
    read: () => [`${SW}×${SH} · ${steps.toLocaleString(["en-US", "tr-TR", "de-DE"][LANG])} ${L3("steps", "adım", "Schritte")}`, "Gray–Scott · F 0.0545 → 0.0367 · k 0.0620 → 0.0649"] }
};
const PLATE_ORDER = ["horizon", "einstein", "rt", "base", "drum", "chl", "minimal", "mobius", "torus", "jac", "phase", "hes", "kde", "huff", "lap", "div", "lisa", "cls", "fractal"];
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
  if (P.sbars) {
    /* signed bars about a centre value: λ about 0, σ about 1, ∇·v and ∇×v about 0 */
    const cx = (px0 + px1) / 2;
    g.globalAlpha = a * (prevP ? k : 1);
    g.strokeStyle = PAL.css.rule; g.beginPath(); g.moveTo(cx + .5, py1 - 4); g.lineTo(cx + .5, py0); g.stroke();
    P.sbars(t).forEach(([lab, v, c0, sc], i) => {
      const d = v - c0, y = py1 + 22 + i * 46, w = (px1 - px0) / 2 * clamp(d / sc, -1, 1), col = d < 0 ? PAL.cool : PAL.a;
      g.fillStyle = rgba(col, .9); g.fillRect(Math.min(cx, cx + w), y, Math.max(1.5, Math.abs(w)), 14);
      g.fillStyle = PAL.css.ink3; g.fillText(lab, px0, y + 2);
      g.textAlign = d < 0 ? "left" : "right"; g.fillStyle = PAL.css.ink; g.fillText((v < 0 ? "−" : "") + Math.abs(v).toFixed(2), d < 0 ? cx + 8 : cx - 8, y + 2); g.textAlign = "left";
    });
  } else if (P.td) {
    /* trace–determinant plane: the parabola det = tr²/4 separates nodes from spirals; det < 0 is a saddle */
    const A = phaseA(t), [tr, det] = phaseClass(A), X = v => px0 + (v + 2.6) / 5.2 * (px1 - px0), Y_ = v => py0 + (v + 1.8) / 4.8 * (py1 - py0);
    g.globalAlpha = a * (prevP ? k : 1); g.strokeStyle = PAL.css.rule; g.lineWidth = 1;
    g.beginPath(); g.moveTo(X(-2.6), Y_(0)); g.lineTo(X(2.6), Y_(0)); g.moveTo(X(0), Y_(-1.8)); g.lineTo(X(0), Y_(3)); g.stroke();
    g.strokeStyle = rgba(PAL.cool, .8); g.beginPath(); for (let i = 0; i <= 60; i++) { const x = -2.6 + 5.2 * i / 60, y = Math.min(3, x * x / 4); i ? g.lineTo(X(x), Y_(y)) : g.moveTo(X(x), Y_(y)); } g.stroke();
    g.fillStyle = PAL.css.ink3; g.fillText("tr", X(2.6) - 12, Y_(0) + 4); g.fillText("det", X(0) + 4, Y_(3) + 2);
    g.fillStyle = PAL.css.sig; g.beginPath(); g.arc(X(clamp(tr, -2.5, 2.5)), Y_(clamp(det, -1.7, 2.9)), 4, 0, 6.283); g.fill();
  } else if (P.scatter) {
    /* Moran scatterplot: points appear, the slope is the global I, colour arrives with significance */
    if (LISA) {
      const cx = (px0 + px1) / 2, cy = (py0 + py1) / 2, sx = (px1 - px0) / 7, sy = (py0 - py1) / 5, L = LISA, k1 = sci(span(t, T.lisa + .2, T.lisa + 1.6)), kc = span(t, T.lisa + 2.2, T.lisa + 2.8);
      g.globalAlpha = a * (prevP ? k : 1); g.strokeStyle = PAL.css.rule; g.lineWidth = 1;
      g.beginPath(); g.moveTo(px0, cy + .5); g.lineTo(px1, cy + .5); g.moveTo(cx + .5, py1); g.lineTo(cx + .5, py0); g.stroke();
      const nShow = Math.floor(L.pts.length * k1), cols = [PAL.ink3, PAL.a, lerp3(PAL.cool, PAL.hot, .5), PAL.cool, lerp3(PAL.a, PAL.hot, .6)];
      for (let i = 0; i < nShow; i++) { const [z, l, q] = L.pts[i], X_ = cx + clamp(z, -3.4, 3.4) * sx, Y_ = cy - clamp(l, -2.4, 2.4) * sy; g.fillStyle = rgba(q && kc > 0 ? lerp3(PAL.ink3, cols[q], kc) : PAL.ink3, q ? .9 : .5); g.fillRect(X_ - 1, Y_ - 1, 2, 2); }
      const kl = span(t, T.lisa + 1.0, T.lisa + 1.6); if (kl > 0) { g.strokeStyle = PAL.css.sig; g.lineWidth = 1.4; g.beginPath(); g.moveTo(cx - 3.4 * sx * kl, cy + 3.4 * sx * L.Ig * kl * sy / sx); g.lineTo(cx + 3.4 * sx * kl, cy - 3.4 * L.Ig * kl * sy); g.stroke(); }
      g.fillStyle = PAL.css.ink3; g.fillText("HH", px1 - 18, py1 + 2); g.fillText("LL", px0 + 4, py0 - 14);
    }
  } else if (P.rows) {
    P.rows(t).forEach(([lab, v, col], i) => {
      const y = py1 - 8 + i * 22; g.globalAlpha = a * (prevP ? k : 1); g.fillStyle = PAL.css.ink3; g.fillText(lab, px0, y);
      g.fillStyle = rgba(col, .9); g.fillRect(px0, y + 12, (px1 - px0) * v * .95, 5);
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
    const cur = P.f(t), prev = prevP && prevP.f && k < 1 ? prevP.f(t) : null;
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
  { id: "chl", tex: ["chlA", "chlB"], title: L3("Chladni figures", "Chladni desenleri", "Chladnische Klangfiguren"), src: L3("standing waves on a square plate · approximation", "kare plakada duran dalgalar · yaklaşım", "stehende Wellen auf einer quadratischen Platte · Näherung"),
    note: L3("The square cousin of the drum: modes take turns, sand gathers on the lines that never move", "Zarın kare kardeşi: modlar sırayla gelir, kum hiç kıpırdamayan çizgilerde toplanır", "Das quadratische Gegenstück zur Trommel: Moden wechseln sich ab, Sand sammelt sich auf den ruhenden Linien") },
  { id: "minimal", tex: ["minA", "minB", "minC"], title: L3("Minimal surfaces", "Minimal yüzeyler", "Minimalflächen"), src: L3("homepage chapter 07 / 16 · catenoid → helicoid", "ana sayfa bölüm 07 / 16 · katenoit → helikoit", "Startseite Kapitel 07 / 16 · Katenoid → Helikoid"),
    note: L3("Can a neck unwind? · colour is Gaussian curvature K, unchanged while the surface bends", "Bir boyun nasıl açılır? · renk Gauss eğriliği K’dir, yüzey bükülürken değişmez", "Wie öffnet sich ein Hals? · Farbe ist die Gaußkrümmung K, unverändert beim Biegen") },
  { id: "mobius", tex: ["mobA", "mobB", "mobC"], title: L3("Möbius strip", "Möbius şeridi", "Möbiusband"), src: L3("homepage chapter 08 / 16 · one half-turn · one boundary", "ana sayfa bölüm 08 / 16 · yarım burgu · tek sınır", "Startseite Kapitel 08 / 16 · halbe Drehung · ein Rand"),
    note: L3("Where is the other side? · colour is the sign of v·sin(u/2): it flips after one circuit", "Öteki yüz nerede? · renk v·sin(u/2) işaretidir: bir turda tersine döner", "Wo ist die andere Seite? · Farbe ist das Vorzeichen von v·sin(u/2): es kippt nach einem Umlauf") },
  { id: "torus", tex: ["torA", "torB", "torC"], title: L3("Torus", "Torus", "Torus"), src: L3("homepage chapter 09 / 16 · Gaussian curvature", "ana sayfa bölüm 09 / 16 · Gauss eğriliği", "Startseite Kapitel 09 / 16 · Gaußkrümmung"),
    note: L3("Where does curvature change sign? · K > 0 outside, K < 0 inside, K = 0 on the top and bottom circles", "Eğrilik nerede işaret değiştirir? · dışta K > 0, içte K < 0, üst ve alt çemberde K = 0", "Wo wechselt die Krümmung ihr Vorzeichen? · außen K > 0, innen K < 0, oben und unten K = 0") },
  { id: "jac", tex: ["jacA", "jacB", "jacC"], title: L3("Jacobian", "Jacobi matrisi", "Jacobi-Matrix"), src: L3("standard definition · first derivatives", "standart tanım · birinci türevler", "Standarddefinition · erste Ableitungen"),
    note: L3("One measures stretching: a small cell lands as a parallelogram, and det J is how much its area scales", "Biri gerilmeyi ölçer: küçük bir hücre paralelkenara dönüşür, det J alanının ne kadar ölçeklendiğidir", "Eine misst Dehnung: eine kleine Zelle wird zum Parallelogramm, det J ist ihr Flächenmaßstab") },
  { id: "phase", tex: ["phA", "phB"], title: L3("Phase portrait", "Faz portresi", "Phasenporträt"), src: L3("standard definition · linear systems", "standart tanım · doğrusal sistemler", "Standarddefinition · lineare Systeme"),
    note: L3("The eigenvalues of A decide the flow: node, saddle, spiral, centre; height is speed |A x|", "A'nın özdeğerleri akışı belirler: düğüm, semer, sarmal, merkez; yükseklik hız |A x|", "Die Eigenwerte von A bestimmen den Fluss: Knoten, Sattel, Spirale, Zentrum; Höhe ist |A x|") },
  { id: "hes", tex: ["hesA", "hesB"], title: L3("Hessian of a city", "Bir kentin Hessian'ı", "Hesse-Matrix einer Stadt"), src: L3("standard definition · synthetic polycentric density", "standart tanım · sentetik çok merkezli yoğunluk", "Standarddefinition · synthetische polyzentrische Dichte"),
    note: L3("Curvature reads urban form: caps are centres, saddles the corridors between them, bowls the voids; the centres breathe and a new one emerges", "Eğrilik kent formunu okur: tepeler merkezler, semerler aralarındaki koridorlar, çanaklar boşluklar; merkezler nefes alır, yenisi doğar", "Krümmung liest Stadtform: Kuppen sind Zentren, Sättel die Korridore dazwischen, Schalen die Leerräume; die Zentren atmen, ein neues entsteht") },
  { id: "kde", tex: ["kdA", "kdB"], title: L3("Kernel density", "Çekirdek yoğunluk kestirimi", "Kerndichteschätzung"), src: L3("spatial statistics · kernel density estimation", "mekânsal istatistik · çekirdek yoğunluk kestirimi", "Raumstatistik · Kerndichteschätzung"),
    note: L3("Points drawn from that city, smoothed back: a narrow kernel gives needles, a wide one erases the centres; a Gaussian kernel is the heat kernel at Dt = h²/2", "O kentten çekilen noktalar geri yumuşatılır: dar çekirdek iğneler verir, geniş çekirdek merkezleri siler; Gauss çekirdeği Dt = h²/2 anındaki ısı çekirdeğidir", "Punkte aus dieser Stadt, zurückgeglättet: ein schmaler Kern gibt Nadeln, ein breiter löscht die Zentren; ein Gaußkern ist der Wärmekern bei Dt = h²/2") },
  { id: "huff", tex: ["hfA", "hfB"], title: L3("Catchments", "Etki alanları", "Einzugsgebiete"), src: L3("spatial interaction · Huff model (1963)", "mekânsal etkileşim · Huff modeli (1963)", "räumliche Interaktion · Huff-Modell (1963)"),
    note: L3("Every tile splits its demand over the centres, more to the larger and nearer; as distance decay β grows the catchments harden into terraces", "Her karo talebini merkezlere böler, büyük ve yakın olana daha çok; uzaklık sönümü β büyüdükçe etki alanları teraslara dönüşür", "Jede Kachel verteilt ihre Nachfrage auf die Zentren, mehr auf größere und nähere; mit wachsendem Distanzabfall β verhärten sich die Einzugsgebiete zu Terrassen") },
  { id: "lap", tex: ["lpA", "lpB"], title: L3("Laplacian", "Laplasyen", "Laplace-Operator"), src: "LUP-D-26-02193 · D∇²u",
    note: L3("The diffusion term of the governing form on a blocky city: peaks give (∇²u < 0), gaps take, the total stays; then new blocks land", "Ana formun difüzyon terimi bloklu bir kentte: tepeler verir (∇²u < 0), boşluklar alır, toplam korunur; sonra yeni bloklar iner", "Der Diffusionsterm der Grundform auf einer blockigen Stadt: Gipfel geben (∇²u < 0), Lücken nehmen, die Summe bleibt; dann landen neue Blöcke") },
  { id: "div", tex: ["dvA", "dvB"], title: L3("Commuting flows", "İşe gidiş akışları", "Pendlerströme"), src: L3("standard definition · divergence and curl · synthetic", "standart tanım · diverjans ve rotasyonel · sentetik", "Standarddefinition · Divergenz und Rotation · synthetisch"),
    note: L3("Morning: homes are sources, jobs are sinks; in the evening the signs swap and the towers invert. Ring roads add curl", "Sabah konutlar kaynak, işyerleri kuyudur; akşam işaretler yer değiştirir ve kuleler ters döner. Çevre yolları rotasyonel ekler", "Morgens sind Wohnungen Quellen und Arbeitsplätze Senken; abends tauschen die Vorzeichen und die Türme kehren sich um. Ringstraßen bringen Rotation") },
  { id: "lisa", tex: ["lsA", "lsB"], title: L3("Local Moran (LISA)", "Yerel Moran (LISA)", "Lokales Moran (LISA)"), src: L3("Anselin (1995) · on Δu of this run", "Anselin (1995) · bu koşunun Δu'su üzerinde", "Anselin (1995) · auf Δu dieses Laufs"),
    note: L3("Where change clusters: every tile against its neighbours; the tiles shuffle through 99 permutations and only what chance cannot explain stays up — HH growth cores, LL decline pockets, HL and LH outliers", "Değişim nerede kümeleniyor: her karo komşularıyla karşılaştırılır; karolar 99 permütasyonda karışır ve yalnızca rastlantının açıklayamadığı ayakta kalır — HH büyüme çekirdekleri, LL azalma cepleri, HL ve LH aykırılar", "Wo sich Wandel bündelt: jede Kachel gegen ihre Nachbarn; die Kacheln mischen sich durch 99 Permutationen, nur was der Zufall nicht erklärt, bleibt stehen — HH-Wachstumskerne, LL-Rückgangsinseln, HL- und LH-Ausreißer") },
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
const ORDER = ["planck", "horizon", "einstein", "rt", "base", "drum", "chl", "minimal", "mobius", "torus", "jac", "phase", "hes", "kde", "huff", "lap", "div", "lisa", "cls", "fractal", "formb"];
const sceneAt = t => { const ts = ORDER.map(k => T[k]); let i = 0; ts.forEach((v, k) => { if (t >= v) i = k; }); return i; };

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
  const mono = monoTargets(N); mono.sort((a, b) => a[0] - b[0]);
  const tord = Array.from({ length: N }, (_, k) => k).sort((a, b) => pick[a * 2] - pick[b * 2]);
  const P = new Float32Array(N * 10);
  for (let k = 0; k < N; k++) {
    const s = mono[k], ti = tord[k], tx = pick[ti * 2], ty = pick[ti * 2 + 1], dx = tx - s[0], dy = ty - s[1], len = Math.hypot(dx, dy) || 1, bend = (.16 + rand() * .1) * len, o = k * 10;
    P[o] = s[0]; P[o+1] = s[1]; P[o+2] = tx; P[o+3] = ty; P[o+4] = (s[0] + tx) / 2 + dy / len * bend; P[o+5] = (s[1] + ty) / 2 - Math.abs(dx / len) * bend - len * .12;
    P[o+6] = .2 + (tx - minX) / Math.max(1, maxX - minX) * .5 + rand() * .18; P[o+7] = .75 + rand() * .25; P[o+8] = src[k][0]; P[o+9] = src[k][1];
  }
  parts = { P, N };
}
/* the brand mark, large and centred: an m and its dot, sampled as points */
function monoTargets(N) {
  const c = document.createElement("canvas"); c.width = VW; c.height = VH; const x = c.getContext("2d");
  const fs = Math.round(Math.min(VH * .52, VW * .34)), fam = getComputedStyle(html).getPropertyValue("--font-display") || "serif";
  x.font = `400 ${fs}px ${fam}`; x.textBaseline = "alphabetic"; x.fillStyle = "#fff";
  const w = x.measureText("m").width, r = fs * .07, cx = VW / 2 - (w + r * 3) / 2, by = VH / 2 + fs * .22;
  x.fillText("m", cx, by); x.beginPath(); x.arc(cx + w + r * 1.6, by - r, r, 0, 6.283); x.fill();
  const d = x.getImageData(0, 0, VW, VH).data, px = [];
  for (let y = 0; y < VH; y += 2) for (let X = 0; X < VW; X += 2) if (d[(y * VW + X) * 4 + 3] > 140) px.push([X, y]);
  if (!px.length) px.push([VW / 2, VH / 2]);
  const out = []; for (let k = 0; k < N; k++) { const q = px[Math.floor(rand() * px.length)]; out.push([q[0] + rand() * 1.6, q[1] + rand() * 1.6]); }
  return out;
}
function drawParticles(t) {
  if (!parts) return;
  const tc0 = t - T.c0, tc = tc0 - MONO;
  if (t > T.sweep1 + .2) return;
  const { P, N } = parts, B = 6, paths = Array.from({ length: B }, () => new Path2D());
  if (tc < 0) {
    /* first the city writes the mark: each particle rises from its tower to a point of the m */
    const mp = new Path2D();
    for (let k = 0; k < N; k++) {
      const o = k * 10, d0 = P[o+6] * .3, q = clamp((tc0 - d0) / .58), e = flight(q), q2 = clamp(q - .06), e2 = flight(q2);
      const br = Math.sin(t * 3.1 + k) * .5 * span(tc0, .7, .9);
      const x = lerp(P[o+8], P[o], e) + br, y = lerp(P[o+9], P[o+1], e) - Math.sin(Math.PI * q) * 36;
      const xp = lerp(P[o+8], P[o], e2) + br, yp = lerp(P[o+9], P[o+1], e2) - Math.sin(Math.PI * q2) * 36;
      mp.moveTo(xp, yp); mp.lineTo(x + .01, y + .01);
    }
    gt.save(); gt.globalCompositeOperation = ADD(); gt.lineCap = "round"; gt.lineWidth = 1.7;
    gt.strokeStyle = rgba(PAL.a, PAL.paper ? .9 : .78); gt.stroke(mp);
    gt.lineWidth = .9; gt.strokeStyle = rgba(hot(), PAL.paper ? .5 : .55 * span(tc0, .5, .9)); gt.stroke(mp); gt.restore();
    return;
  }
  for (let k = 0; k < N; k++) {
    const o = k * 10, q = clamp((tc - P[o+6]) / P[o+7]), e = flight(q), ie = 1 - e, lift = -10 * sci(clamp(tc / .5)) * (1 - e);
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
NAMES.splice(6, 0, "Chladni"); NAMES.splice(11, 0, L3("Phase portrait", "Faz portresi", "Phasenporträt"));
NAMES.splice(13, 0, L3("Kernel density", "Çekirdek yoğunluk", "Kerndichte"), L3("Catchments", "Etki alanları", "Einzugsgebiete"), L3("Laplacian", "Laplasyen", "Laplace"), L3("Commuting", "İşe gidiş", "Pendeln"));
NAMES.splice(17, 0, "LISA");
SCALE.splice(6, 0, "(m, n, ±)"); SCALE.splice(11, 0, "x′ = A x"); SCALE.splice(13, 0, "f̂_h", "P_ij", "∇²u", "v : R² → R²"); SCALE.splice(17, 0, "I_i");
$(".gx-bl").innerHTML = NAMES.map(() => `<i class="gx-seg"><i></i></i>`).join("") + `<span class="gx-name"></span>`;
const segs = [...dlg.querySelectorAll(".gx-seg > i")];
const PARAMS = [`ħ = 1.0546 × 10⁻³⁴ · G = 6.6743 × 10⁻¹¹ · c = 2.9979 × 10⁸ (SI)`, "k = 1.3806 × 10⁻²³ J/K · M☉ = 1.9885 × 10³⁰ kg", L3("conceptual paths, not geodesics · embedding of the equatorial slice", "temsili yollar, jeodezik değil · ekvator kesitinin gömmesi", "schematische Wege, keine Geodäten · Einbettung des Äquatorschnitts"),
  L3("Poincaré disk · rings of equal hyperbolic distance", "Poincaré diski · eşit hiperbolik uzaklık halkaları", "Poincaré-Scheibe · Ringe gleicher hyperbolischer Distanz"), `D = 0.08 · r = 0.025 · ${UW}×${UH} · Euler · floor 0.002 · ${L3("synthetic seeds", "sentetik tohumlar", "synthetische Keime")}`, `c = 0.9 · n = 1…4 · ${DXN}×${DYN} ${L3("columns", "sütun", "Säulen")} · J₀ ${L3("by quadrature", "sayısal integralle", "per Quadratur")}`, `${L3("64 × 24 tiles", "64 × 24 karo", "64 × 24 Kacheln")} · v ∈ [−1.45, 1.45] · ${L3("colour = K", "renk = K", "Farbe = K")}`,
  `u ∈ [0, 2π] · v ∈ [−0.45, 0.45] · ${L3("one boundary, χ = 0", "tek sınır, χ = 0", "ein Rand, χ = 0")}`, `K ∈ [${(-1 / (.42 * .58)).toFixed(3)}, ${(1 / (.42 * 1.42)).toFixed(3)}] · ${L3("colour = sign of K", "renk = K’nin işareti", "Farbe = Vorzeichen von K")}`, `${JXN}×${JYN} ${L3("tiles", "karo", "Kacheln")} · ${L3("height = log det J · white line: det J = 1 · arrows = F(P) − P", "yükseklik = log det J · beyaz çizgi: det J = 1 · oklar = F(P) − P", "Höhe = log det J · weiße Linie: det J = 1 · Pfeile = F(P) − P")}`,
  `${HXN}×${HYN} ${L3("tiles", "karo", "Kacheln")} · ${L3("cap = centre · saddle = corridor · bowl = void · arrows = ∇f", "tepe = merkez · semer = koridor · çanak = boşluk · oklar = ∇f", "Kuppe = Zentrum · Sattel = Korridor · Schale = Leere · Pfeile = ∇f")}`,
  `δ = 0.1 · W: ${L3("rook", "kenar komşuluğu", "Rook")} · ${L3("tower height = u(t₁) with seeded variation (schematic)", "kule yüksekliği = u(t₁), tohumlu çeşitleme (şematik)", "Turmhöhe = u(t₁) mit Saat-Variation (schematisch)")}`, `${SW}×${SH} · ${L3("box sizes 64 → 4", "kutu boyları 64 → 4", "Boxgrößen 64 → 4")}`, ""];
PARAMS.splice(6, 0, `(m, n, ±): (1,2,−) (2,3,−) (1,4,+) (3,5,−) (2,5,+) (4,5,−) · ${L3("free-plate approximation", "serbest plaka yaklaşımı", "Näherung freie Platte")}`);
PARAMS.splice(11, 0, L3("A: node → saddle → spiral → centre · height = |A x| · streaks follow x′", "A: düğüm → semer → sarmal → merkez · yükseklik = |A x| · izler x′'yi izler", "A: Knoten → Sattel → Spirale → Zentrum · Höhe = |A x| · Spuren folgen x′"));
PARAMS.splice(13, 0, L3("n = 140 points drawn from the density · h: 0.10 → 0.03 → 0.40 → h_ISE", "yoğunluktan çekilen n = 140 nokta · h: 0.10 → 0.03 → 0.40 → h_ISE", "n = 140 Punkte aus der Dichte · h: 0.10 → 0.03 → 0.40 → h_ISE"),
  L3("α = 1 · β: 1.1 → 3.2 → 2.6 · centres = density peaks · colour = winning centre", "α = 1 · β: 1.1 → 3.2 → 2.6 · merkezler = yoğunluk tepeleri · renk = kazanan merkez", "α = 1 · β: 1.1 → 3.2 → 2.6 · Zentren = Dichtegipfel · Farbe = gewinnendes Zentrum"),
  L3("blocky density · explicit Euler, D Δt/Δx² = 0.2 · Neumann edges · colour = sign of ∇²u", "bloklu yoğunluk · açık Euler, D Δt/Δx² = 0.2 · Neumann kenarlar · renk = ∇²u işareti", "blockige Dichte · explizites Euler, D Δt/Δx² = 0.2 · Neumann-Ränder · Farbe = Vorzeichen von ∇²u"),
  L3("v = k(t)∇φ + rot ψ · k: +1 morning → −1 evening · height = ∇·v · sources ember, sinks cyan, curl white", "v = k(t)∇φ + rot ψ · k: sabah +1 → akşam −1 · yükseklik = ∇·v · kaynak turuncu, kuyu camgöbeği, rotasyonel beyaz", "v = k(t)∇φ + rot ψ · k: morgens +1 → abends −1 · Höhe = ∇·v · Quellen orange, Senken cyan, Rotation weiß"));
PARAMS.splice(17, 0, `${HXN}×${HYN} ${L3("tiles", "karo", "Kacheln")} · ${L3("Δu = u(t) − u(t₀) of this run · rook W, row-standardised · 99 conditional permutations · p ≤ 0.05", "Δu = u(t) − u(t₀), bu koşu · kenar komşuluğu W, satır-standart · 99 koşullu permütasyon · p ≤ 0.05", "Δu = u(t) − u(t₀) dieses Laufs · Rook-W, zeilenstandardisiert · 99 bedingte Permutationen · p ≤ 0.05")}`);
let lastI = -1;
function hudFrame(t) {
  const i = sceneAt(t);
  if (i !== lastI) { lastI = i; $(".gx-phase").textContent = NAMES[i]; $(".gx-name").textContent = `${String(i + 1).padStart(2, "0")} / ${NAMES.length} · ${NAMES[i]}`; $(".gx-params").textContent = PARAMS[i]; }
  const ts = [...ORDER.map(k => T[k]), T.flip0];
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
  /* the equation steps back while the particles write the mark, then returns to fly into the page */
  const mk = t >= T.c0 && t < T.c0 + MONO ? 1 - .82 * Math.sin(Math.PI * (t - T.c0) / MONO) : 1;
  eqbox.style.opacity = (mk * (1 - clamp((pr - d) / .35))).toFixed(3);
  return k;
}

/* ---------------- main loop ---------------- */
let t = 0, last = performance.now(), raf = 0, acc = 0, gacc = 0, waveR = 0, flags = {}, exiting = null, closed = false;
const once = (k, f) => { if (!flags[k]) { flags[k] = 1; f(); } };
function simulate(dt) {
  /* governing form: parameters follow the manuscript's three forms */
  FP.kap = t >= T.drum ? .0012 * up(t, T.drum, .5) : 0; FP.lam = t >= T.drum ? .06 * up(t, T.drum, .5) : 0;
  FP.beta = t >= T.formb ? 4 * up(t, T.formb, .5) : 0;
  const uspf = t < T.base ? 0 : t < T.drum ? 2 : t < T.cls ? .16 : .2;
  acc += uspf * dt * 60;
  for (const s of SEEDS) if (!s.done && t >= s.t) { s.done = 1; stepForm([s.x, s.y, s.r, 1]); }
  let n = Math.min(24, Math.floor(acc)); acc -= n; while (n-- > 0) stepForm();
  /* the Jacobi sweep, 48 sweeps across the inverse scene */
  if (t >= T.drum) once("u0", () => { A_CUR = A_RAW.slice(); while (jac.m < 48) jacobiSweep(); uploadA(); U0 = readU(); });
  if (t >= T.lisa) once("cls", classify);
  /* street fabric */
  const gspf = t < T.fractal ? 0 : t < T.m0 ? 44 : t < T.m1 ? 10 : t < T.end ? 3 : 1;
  gacc += gspf * dt * 60;
  let gn = Math.min(64, Math.floor(gacc)); gacc -= gn;
  if (t > WAVE.t0 && waveR < WAVE.r1) { const r = WAVE.r1 * meas(span(t, WAVE.t0, WAVE.t1)); stepGS([r, Math.max(.02, (r - waveR) * 1.6), 1]); gn--; waveR = r; }
  while (gn-- > 0) stepGS([waveR, 0, 0]);
  if (t >= T.m0) once("measure", measure);
}
/* the pointer's probe on the land: a ring where the reading is taken */
function drawProbe(t) {
  if (!probeOn() || W.L < .3 || !(t < T.kde || (t >= T.div && t < T.lisa))) return;
  const [x, y] = UP.w, gy = landY(t, x, y) + .02, ring = [];
  for (let k = 0; k <= 40; k++) { const an = k / 40 * 6.283; ring.push(project(MVP, x + .045 * Math.cos(an), gy, y + .045 * Math.sin(an))); }
  g.save(); g.globalCompositeOperation = ADD(); line(g, ring, hot(), .9, 1.4); g.restore();
}

/* ---------------- quality: steps down when frames run long; ?gxq= forces a level, ?gxdebug shows the meter ---------------- */
const QFORCE = parseFloat(qs.get("gxq")), DBG = qs.has("gxdebug");
let QUAL = isNaN(QFORCE) ? 2 : clamp(QFORCE | 0, 0, 2), ftE = 16, slowFor = 0;
const dbg = DBG ? Object.assign(document.createElement("div"), { className: "gx-dbg" }) : null; if (dbg) dlg.appendChild(dbg);
function perfFrame(real) {
  ftE = lerp(ftE, real * 1000, .08);
  if (isNaN(AT) && isNaN(QFORCE) && !exiting && t > 1.5) { if (ftE > 26) slowFor += real; else slowFor = Math.max(0, slowFor - real * .5); if (slowFor > 1.5 && QUAL > 0) { QUAL--; slowFor = 0; } }
  if (dbg) dbg.textContent = `${(1000 / ftE).toFixed(0)} fps · ${ftE.toFixed(1)} ms · q${QUAL} · t ${t.toFixed(2)} · ${mode}${paused ? " · paused" : ""}${seekT !== null ? " → " + seekT.toFixed(2) : ""}`;
}

/* ---------------- sound: synthesised in the browser, off until asked for ---------------- */
const AUD = { on: false, ctx: null };
const ROOTS = [55, 43.65, 65.41, 49, 36.71, 41.2, 55, 61.74, 43.65, 49, 65.41, 55, 41.2, 36.71, 49, 43.65, 55, 61.74, 65.41, 49, 55];
function audBuild() {
  const C = new (window.AudioContext || window.webkitAudioContext)(), A = AUD; A.ctx = C;
  A.master = C.createGain(); A.master.gain.value = 0;
  const comp = C.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3; A.master.connect(comp); comp.connect(C.destination);
  const ir = C.createBuffer(2, Math.floor(C.sampleRate * 2.6), C.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3.2); }
  A.verb = C.createConvolver(); A.verb.buffer = ir; A.wet = C.createGain(); A.wet.gain.value = .32; A.verb.connect(A.wet); A.wet.connect(A.master);
  A.bus = C.createGain(); A.bus.connect(A.master); A.bus.connect(A.verb);
  A.lp = C.createBiquadFilter(); A.lp.type = "lowpass"; A.lp.frequency.value = 500; A.lp.Q.value = .7;
  A.padG = C.createGain(); A.padG.gain.value = 0; A.lp.connect(A.padG); A.padG.connect(A.bus);
  A.pad = [0, 1, 2].map(i => { const o = C.createOscillator(); o.type = i === 2 ? "triangle" : "sine"; o.frequency.value = 55; o.detune.value = (i - 1) * 6; o.connect(A.lp); o.start(); return o; });
  A.part = [0, 1, 2, 3].map(() => { const o = C.createOscillator(), gg = C.createGain(); o.type = "sine"; gg.gain.value = 0; o.connect(gg); gg.connect(A.bus); o.start(); return { o, g: gg }; });
  A.noise = C.createBuffer(1, C.sampleRate, C.sampleRate); const nd = A.noise.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  A.lastScene = -1; A.lastT = t; A.lastClick = 0; A.lastLand = -1; A.flipDone = false;
}
function bell(f, gain) {
  const A = AUD, C = A.ctx, n = C.currentTime, car = C.createOscillator(), mod = C.createOscillator(), mg = C.createGain(), env = C.createGain();
  car.frequency.value = f; mod.frequency.value = f * 1.41; mg.gain.setValueAtTime(f * 1.2, n); mg.gain.exponentialRampToValueAtTime(1, n + 1.6);
  mod.connect(mg); mg.connect(car.frequency); car.connect(env); env.connect(A.bus);
  env.gain.setValueAtTime(0, n); env.gain.linearRampToValueAtTime(gain, n + .006); env.gain.exponentialRampToValueAtTime(.0001, n + 1.9);
  car.start(n); mod.start(n); car.stop(n + 2); mod.stop(n + 2);
}
function noiseHit(f0, f1, d, gain, q = 4) {
  const A = AUD, C = A.ctx, n = C.currentTime, src = C.createBufferSource(), bp = C.createBiquadFilter(), env = C.createGain();
  src.buffer = A.noise; src.loop = true; bp.type = "bandpass"; bp.Q.value = q; bp.frequency.setValueAtTime(f0, n); bp.frequency.exponentialRampToValueAtTime(f1, n + d);
  src.connect(bp); bp.connect(env); env.connect(A.bus);
  env.gain.setValueAtTime(0, n); env.gain.linearRampToValueAtTime(gain, n + Math.min(.01, d * .3)); env.gain.exponentialRampToValueAtTime(.0001, n + d);
  src.start(n); src.stop(n + d + .05);
}
function audFrame(t, real) {
  const A = AUD; if (!A.on || !A.ctx || A.ctx.state !== "running") return;
  const C = A.ctx, now = C.currentTime, i = sceneAt(t), live = !exiting && (seekT !== null || (mode === "auto" && !paused));
  const root = ROOTS[i % ROOTS.length];
  A.pad[0].frequency.setTargetAtTime(root, now, .6); A.pad[1].frequency.setTargetAtTime(root * 1.5, now, .6); A.pad[2].frequency.setTargetAtTime(root * 2.378, now, .6);
  const energy = W.L * .7 + W.K + W.C * .8 + W.D + W.Ch + W.J + W.F + W.Mn * .7 + W.S * .6 + W.R * .6 + .2;
  A.lp.frequency.setTargetAtTime(240 + 900 * clamp(energy / 2), now, .5);
  A.padG.gain.setTargetAtTime(exiting || t > T.end ? 0 : .07, now, exiting ? .2 : .8);
  /* the drum sounds its Bessel partials, the plate its two modes */
  const tg = [[0, 0], [0, 0], [0, 0], [0, 0]];
  if (W.D > .01) { const tt = t - T.drum, a = [1, up(t, T.drum + .7, .7), up(t, T.drum + 1.4, .7), up(t, T.drum + 2.1, .7)]; for (let n = 0; n < 4; n++) tg[n] = [110 * JZ[n] / JZ[0], .016 * W.D * a[n] * Math.abs(Math.cos(JZ[n] * .9 * tt + 1.3 * n))]; }
  else if (W.Ch > .01) { const c = chlPair(t), tt = t - T.chl, om = M => 1.6 + .55 * Math.hypot(M[0], M[1]); tg[0] = [165 * Math.hypot(c.A[0], c.A[1]) / Math.hypot(1, 2), .03 * W.Ch * c.wA * (.4 + .6 * Math.abs(Math.cos(om(c.A) * tt)))]; tg[1] = [165 * Math.hypot(c.B[0], c.B[1]) / Math.hypot(1, 2), .03 * W.Ch * c.wB * (.4 + .6 * Math.abs(Math.cos(om(c.B) * tt + 1)))]; }
  A.part.forEach((v, n) => { if (tg[n][0]) v.o.frequency.setTargetAtTime(tg[n][0], now, .05); v.g.gain.setTargetAtTime(live ? tg[n][1] : 0, now, .06); });
  if (i !== A.lastScene) { if (A.lastScene >= 0 && live && seekT === null) bell(root * 8, .045); A.lastScene = i; }
  if (KD && live && t > T.kde && t < T.kde + 1.3) for (let q = 0; q < KD.n; q++) { const at = T.kde + KD.arr[q]; if (at > A.lastT && at <= t && now - A.lastClick > .014) { noiseHit(3400, 2600, .03, .05, 6); A.lastClick = now; } }
  let li = -1; LSC.forEach((id, k) => { if (t >= T[id]) li = k; }); if (li !== A.lastLand) { if (li > 0 && live) noiseHit(220, 2800, 1.2, .05, 2); A.lastLand = li; }
  if (t >= T.c0 && !A.monoDone) { A.monoDone = true; noiseHit(400, 3600, 1.0, .05, 3); }
  if (t >= T.flip0 && !A.flipDone) { A.flipDone = true; noiseHit(2600, 300, 1.6, .06, 1.5); bell(root * 4, .06); }
  A.lastT = t;
}
function markSnd() { const b = $(".gx-snd"); b.classList.toggle("cur", AUD.on); b.setAttribute("aria-pressed", String(AUD.on)); }
function soundUp() { if (!AUD.ctx) audBuild(); AUD.ctx.resume(); AUD.master.gain.setTargetAtTime(.9, AUD.ctx.currentTime, .3); }
function toggleSound() {
  AUD.on = !AUD.on; try { localStorage.setItem("genesis-sound", AUD.on ? "1" : "0"); } catch (e) {}
  if (AUD.on) soundUp(); else if (AUD.ctx) AUD.master.gain.setTargetAtTime(0, AUD.ctx.currentTime, .15);
  markSnd();
}
$(".gx-snd").addEventListener("click", e => { e.stopPropagation(); toggleSound(); });
try { if (localStorage.getItem("genesis-sound") === "1") { AUD.on = true; const kick = () => { if (AUD.on) soundUp(); }; dlg.addEventListener("pointerdown", kick, { once: true }); dlg.addEventListener("keydown", kick, { once: true }); } } catch (e) {}
markSnd();

/* ---------------- transport: auto play, scroll scrubbing, seeking ---------------- */
const TEND = T.r1;                           /* the film can be scrubbed up to where the hand-off begins */
let mode = "auto", paused = false, seekT = null;
const SNAP_KEYS = ["base", "drum", "chl", "minimal", "jac", "hes", "kde", "huff", "lap", "div", "lisa", "cls", "fractal"], SNAPS = {};
const U_ZERO = new Float32Array(UW * UH * 4);
function readUFull() { const d = new Float32Array(UW * UH * 4); gl.bindFramebuffer(gl.FRAMEBUFFER, us[0].fb); gl.readPixels(0, 0, UW, UH, gl.RGBA, gl.FLOAT, d); return d; }
function writeU(d) { for (const q of us) { gl.bindTexture(gl.TEXTURE_2D, q.tex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, UW, UH, gl.RGBA, gl.FLOAT, d); } }
/* the states of the models at each scene start, taken while the film plays forward */
function snapMaybe() {
  for (const k of SNAP_KEYS) if (!SNAPS[k] && t >= T[k] && t < T[k] + .5)
    SNAPS[k] = { t, u: readUFull(), acc, lap: LAP.u ? { u: LAP.u.slice(), p: LAP.p.slice(), v: LAP.v.slice(), u0: LAP.u0.slice(), steps: LAP.steps, acc: LAP.acc, added: LAP.added, sc: LAP.sc } : null };
}
/* going back: restore the latest state at or before the target, then play forward to it */
function rewind(target) {
  let sn = null; for (const k of SNAP_KEYS) { const q = SNAPS[k]; if (q && q.t <= target && (!sn || q.t > sn.t)) sn = q; }
  t = sn ? sn.t : 0; acc = sn ? sn.acc : 0; writeU(sn ? sn.u : U_ZERO);
  for (const sd of SEEDS) sd.done = t >= sd.t ? 1 : 0;
  if (t < T.drum) { flags.u0 = 0; jac = { m: 0, norms: [] }; U0 = null; }
  if (t < T.lisa) { flags.cls = 0; CL = null; LISA = null; }
  const L = sn && sn.lap;
  if (L) Object.assign(LAP, { u: L.u.slice(), p: L.p.slice(), v: L.v.slice(), u0: L.u0.slice(), steps: L.steps, acc: L.acc, added: L.added, sc: L.sc });
  else Object.assign(LAP, { u: null, p: null, v: null, u0: null, steps: 0, acc: 0, added: 0, sc: 0 });
  /* the street fabric only grows from the fractal scene on: back to its first state */
  for (const q of gs) { gl.bindTexture(gl.TEXTURE_2D, q.tex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, SW, SH, gl.RGBA, gl.FLOAT, gsInit); }
  steps = 0; gacc = 0; waveR = 0; flags.measure = 0; M = null;
  for (const q of PARTS) q.tr = [];
}
const SCENE_T = () => ORDER.map(k => T[k]);
function setMode(m) {
  mode = m; if (m === "scroll") paused = false;
  const b = $(".gx-mode"); b.classList.toggle("cur", m === "scroll"); b.setAttribute("aria-pressed", String(m === "scroll"));
  markPlay();
}
function markPlay() { const playing = mode === "auto" && !paused; const b = $(".gx-play"); b.classList.toggle("is-paused", !playing); b.setAttribute("aria-label", playing ? L3("Pause", "Duraklat", "Pause") : L3("Play", "Oynat", "Abspielen")); }
function togglePlay() { if (mode === "scroll") { setMode("auto"); paused = false; } else paused = !paused; seekT = null; markPlay(); }
function seekTo(x) { if (exiting || closed || t >= TEND) return; seekT = clamp(x, 0, TEND); }
function jump(dir) {
  const st = SCENE_T(), cur = seekT ?? t, i = sceneAt(cur);
  seekTo(dir > 0 ? (i + 1 < st.length ? st[i + 1] + .02 : TEND) : (cur - st[i] < .8 && i > 0 ? st[i - 1] + .02 : st[i] + .02));
}
/* scrolling scrubs the film; scrolling past its end plays the hand-off into the page */
const SPP = 1 / 360;
function scrub(dy) {
  if (exiting || closed || t >= TEND) return;
  if (mode !== "scroll") setMode("scroll");
  const nt = (seekT ?? t) + dy * SPP;
  if (nt >= TEND) { setMode("auto"); paused = false; markPlay(); seekT = TEND; return; }
  seekT = clamp(nt, 0, TEND);
}
dlg.addEventListener("wheel", e => { e.preventDefault(); scrub((e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? VH : 1) * e.deltaY); }, { passive: false });
let touchY = null;
dlg.addEventListener("touchstart", e => { touchY = e.touches[0].clientY; }, { passive: true });
dlg.addEventListener("touchmove", e => { if (touchY === null) return; const y = e.touches[0].clientY; scrub((touchY - y) * 1.6); touchY = y; }, { passive: true });
dlg.addEventListener("touchend", () => { touchY = null; }, { passive: true });
dlg.addEventListener("keydown", e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const onBtn = e.target && e.target.closest && e.target.closest("button");
  if (e.key === " " && !onBtn) { e.preventDefault(); togglePlay(); }
  else if (["ArrowRight", "ArrowDown", "PageDown"].includes(e.key)) { e.preventDefault(); jump(1); }
  else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); jump(-1); }
  else if (e.key === "m" || e.key === "M") { e.preventDefault(); toggleSound(); }
});
$(".gx-play").addEventListener("click", e => { e.stopPropagation(); togglePlay(); });
$(".gx-mode").addEventListener("click", e => { e.stopPropagation(); setMode(mode === "scroll" ? "auto" : "scroll"); if (mode === "auto") paused = false; markPlay(); });
dlg.querySelectorAll(".gx-seg").forEach((sg, k) => { sg.setAttribute("title", NAMES[k]); sg.addEventListener("click", e => { e.stopPropagation(); seekTo(SCENE_T()[k] + .02); }); });

/* ---------------- interaction: drag to turn the camera, hover to move the probe ---------------- */
let drag = null, dragRel = -1e9, UP = null;
function inv4(m) {
  const a = m, o = new Array(16);
  const b00 = a[0]*a[5]-a[1]*a[4], b01 = a[0]*a[6]-a[2]*a[4], b02 = a[0]*a[7]-a[3]*a[4], b03 = a[1]*a[6]-a[2]*a[5], b04 = a[1]*a[7]-a[3]*a[5], b05 = a[2]*a[7]-a[3]*a[6];
  const b06 = a[8]*a[13]-a[9]*a[12], b07 = a[8]*a[14]-a[10]*a[12], b08 = a[8]*a[15]-a[11]*a[12], b09 = a[9]*a[14]-a[10]*a[13], b10 = a[9]*a[15]-a[11]*a[13], b11 = a[10]*a[15]-a[11]*a[14];
  const d = 1 / (b00*b11 - b01*b10 + b02*b09 + b03*b08 - b04*b07 + b05*b06);
  o[0] = (a[5]*b11-a[6]*b10+a[7]*b09)*d; o[1] = (a[2]*b10-a[1]*b11-a[3]*b09)*d; o[2] = (a[13]*b05-a[14]*b04+a[15]*b03)*d; o[3] = (a[10]*b04-a[9]*b05-a[11]*b03)*d;
  o[4] = (a[6]*b08-a[4]*b11-a[7]*b07)*d; o[5] = (a[0]*b11-a[2]*b08+a[3]*b07)*d; o[6] = (a[14]*b02-a[12]*b05-a[15]*b01)*d; o[7] = (a[8]*b05-a[10]*b02+a[11]*b01)*d;
  o[8] = (a[4]*b10-a[5]*b08+a[7]*b06)*d; o[9] = (a[1]*b08-a[0]*b10-a[3]*b06)*d; o[10] = (a[12]*b04-a[13]*b02+a[15]*b00)*d; o[11] = (a[9]*b02-a[8]*b04-a[11]*b00)*d;
  o[12] = (a[5]*b07-a[4]*b09-a[6]*b06)*d; o[13] = (a[0]*b09-a[1]*b07+a[2]*b06)*d; o[14] = (a[13]*b01-a[12]*b03-a[14]*b00)*d; o[15] = (a[8]*b03-a[9]*b01+a[10]*b00)*d;
  return o;
}
/* the ground point under the pointer (plane y = 0.08) */
function groundAt(sx, sy) {
  if (!MVP) return null;
  const I = inv4(MVP), x = sx / VW * 2 - 1, y = 1 - sy / VH * 2;
  const un = z => { const v = [I[0]*x + I[4]*y + I[8]*z + I[12], I[1]*x + I[5]*y + I[9]*z + I[13], I[2]*x + I[6]*y + I[10]*z + I[14], I[3]*x + I[7]*y + I[11]*z + I[15]]; return [v[0] / v[3], v[1] / v[3], v[2] / v[3]]; };
  const a = un(-1), b = un(1), dy = b[1] - a[1]; if (Math.abs(dy) < 1e-6) return null;
  const k = (.08 - a[1]) / dy; if (k < 0) return null;
  const px = a[0] + (b[0] - a[0]) * k, pz = a[2] + (b[2] - a[2]) * k;
  return Math.abs(px) < 1.7 && Math.abs(pz) < 1.05 ? [px, pz] : null;
}
const probeOn = () => UP && UP.w && performance.now() - UP.at < 2600;
const onCtl = e => e.target && e.target.closest && e.target.closest(".gx-ctl, .gx-bl");
dlg.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse" || e.button || onCtl(e)) return; drag = { x: e.clientX, y: e.clientY, az: camAz, el: camEl }; dlg.classList.add("gx-grab"); });
dlg.addEventListener("pointermove", e => {
  if (drag) { camAz = drag.az - (e.clientX - drag.x) * .006; camEl = clamp(drag.el + (e.clientY - drag.y) * .12, -28, 28); dragRel = performance.now(); return; }
  if (e.pointerType === "mouse" && !onCtl(e)) UP = { sx: e.clientX, sy: e.clientY, at: performance.now(), w: groundAt(e.clientX, e.clientY) };
});
addEventListener("pointerup", () => { if (drag) { drag = null; dragRel = performance.now(); dlg.classList.remove("gx-grab"); } });

function flows(dt) {
  if (W.F > .01) flowStep((x, y) => { const A = phaseA(t); return [(A[0] * x + A[1] * y) * .5, (A[2] * x + A[3] * y) * .5]; }, dt);
  else if (W.L > .01 && t >= T.huff && t < T.lap) { const C = centres(t), b = huffB(t); flowStep((x, y) => { const j = huffAt(C, b, x, y)[1], dx = C[j][0] - x, dy = C[j][1] - y, d = Math.hypot(dx, dy); return d < .05 ? [0, 0] : [dx / d * .32, dy / d * .32]; }, dt); }
  else if (W.L > .01 && t >= T.div && t < T.lisa + .6) flowStep((x, y) => { const v = velDv(t, x, y); return [v[0] * .06, v[1] * .06]; }, dt);
}
function advance(h) {
  t += h;
  if (exiting) return;
  simulate(h); landStep(t, h); flows(h); snapMaybe();
}
function frame(now) {
  if (closed) return;
  const real = Math.min(.05, (now - last) / 1000); last = now;
  perfFrame(real);
  let adv = 0;
  if (exiting) adv = real;
  else if (seekT !== null) {
    if (seekT < t - 1e-3) rewind(seekT);
    adv = Math.min(seekT - t, Math.max(real, 1 / 60) * 9);
    if (seekT - t - adv < 1e-3) { adv = Math.max(0, seekT - t); seekT = null; }
  } else if (mode === "auto" && !paused) adv = real;
  const n = Math.max(1, Math.ceil(adv / (1 / 50)));
  for (let i = 0; i < n; i++) advance(adv / n);
  /* a turned camera drifts back to the choreography once the hand lets go */
  if (!drag && performance.now() - dragRel > 1800) { camAz *= .965; camEl *= .965; }
  /* review mode (?gxat=): advance the models without drawing until just before the requested second */
  if (!isNaN(AT) && t < AT - .6) { W = weights(t); camera(t); raf = requestAnimationFrame(frame); return; }
  render(t);
  g.clearRect(0, 0, VW, VH); gt.clearRect(0, 0, VW, VH);
  if (!exiting) {
    drawHorizon(t); drawPaths(t); drawRT(t); drawJac(t); drawFlow(t, phaseY, W.F); drawHes(t); drawKde(t); drawFlow(t, landY, W.L * Math.max(.55 * up(t, T.huff + .8, .6) * down(t, T.lap, .5), up(t, T.div, .6) * down(t, T.lisa, .6))); drawHuff(t); drawProbe(t); drawMeasure(t); drawPlate(t);
    if (t >= T.c0) { once("parts", buildParticles); drawParticles(t); }
    if (t >= T.fly) once("fly", flyEquation);
    hudFrame(t); sparkFrame(t); audFrame(t, real);
    if (t >= T.flip0) startFlip(t, 1);
    if (flipFrame(t) >= 1 && t >= T.end) return finish();
  } else {
    startFlip(t, 1.9); audFrame(t, real);
    spark.style.opacity = "0"; hud.classList.add("gx-off"); $(".gx-ctl").classList.add("gx-off");
    if (flipFrame(t) >= 1) return finish();
  }
  raf = requestAnimationFrame(frame);
}
function skip() { if (exiting || closed) return; exiting = t; }
function finish() {
  if (closed) return; closed = true;
  cancelAnimationFrame(raf);
  if (AUD.ctx) { const C = AUD.ctx; AUD.master.gain.setTargetAtTime(0, C.currentTime, .25); setTimeout(() => C.close(), 1200); }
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
