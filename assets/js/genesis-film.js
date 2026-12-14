(() => {
"use strict";
const html = document.documentElement;
const PROTO = false;
const TEX = {"planckLength":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi mathvariant=\"normal\">ℓ</mi><mi>P</mi></msub><mo>=</mo><msqrt><mfrac><mrow><mi mathvariant=\"normal\">ℏ</mi><mi>G</mi></mrow><msup><mi>c</mi><mn>3</mn></msup></mfrac></msqrt></mrow><annotation encoding=\"application/x-tex\">\\ell_P = \\sqrt{\\frac{\\hbar G}{c^{3}}}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.8444em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord\">ℓ</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.13889em;\">P</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.44em;vertical-align:-0.7662em;\"></span><span class=\"mord sqrt\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.6738em;\"><span class=\"svg-align\" style=\"top:-4.4em;\"><span class=\"pstrut\" style=\"height:4.4em;\"></span><span class=\"mord\" style=\"padding-left:1em;\"><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3659em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7401em;\"><span style=\"top:-2.989em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">3</span></span></span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">ℏ</span><span class=\"mord mathnormal\">G</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span><span style=\"top:-3.6338em;\"><span class=\"pstrut\" style=\"height:4.4em;\"></span><span class=\"hide-tail\" style=\"min-width:1.02em;height:2.48em;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width='400em' height='2.48em' viewBox='0 0 400000 2592' preserveAspectRatio='xMinYMin slice'><path d='M424,2478\nc-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514\nc0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20\ns-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121\ns209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081\nl0 -0c4,-6.7,10,-10,18,-10 H400000\nv40H1014.6\ns-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185\nc-2,6,-10,9,-24,9\nc-8,0,-12,-0.7,-12,-2z M1001 80\nh400000v40h-400000z'/></svg></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7662em;\"><span></span></span></span></span></span></span></span></span></span>","bhEntropy":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>S</mi><mrow><mi>B</mi><mi>H</mi></mrow></msub><mo>=</mo><mfrac><mrow><msub><mi>k</mi><mi>B</mi></msub><msup><mi>c</mi><mn>3</mn></msup><mi>A</mi></mrow><mrow><mn>4</mn><mi>G</mi><mi mathvariant=\"normal\">ℏ</mi></mrow></mfrac><mo>=</mo><msub><mi>k</mi><mi>B</mi></msub><mfrac><mi>A</mi><mrow><mn>4</mn><msubsup><mi mathvariant=\"normal\">ℓ</mi><mi>P</mi><mn>2</mn></msubsup></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">S_{BH} = \\frac{k_B c^3 A}{4G\\hbar} = k_B\\frac{A}{4\\ell_P^2}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.8333em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">S</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:-0.0576em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05017em;\">B</span><span class=\"mord mathnormal mtight\" style=\"margin-right:0.08125em;\">H</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.1771em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.4911em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">4</span><span class=\"mord mathnormal\">G</span><span class=\"mord\">ℏ</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05017em;\">B</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8141em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">3</span></span></span></span></span></span></span></span><span class=\"mord mathnormal\">A</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.3399em;vertical-align:-0.9795em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05017em;\">B</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3603em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">4</span><span class=\"mord\"><span class=\"mord\">ℓ</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7959em;\"><span style=\"top:-2.4065em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.13889em;\">P</span></span></span><span style=\"top:-3.0448em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2935em;\"><span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">A</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.9795em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","hawking":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>T</mi><mi>H</mi></msub><mo>=</mo><mfrac><mrow><mi mathvariant=\"normal\">ℏ</mi><msup><mi>c</mi><mn>3</mn></msup></mrow><mrow><mn>8</mn><mi>π</mi><mi>G</mi><mi>M</mi><msub><mi>k</mi><mi>B</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">T_H = \\frac{\\hbar c^3}{8\\pi G M k_B}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.8333em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.13889em;\">T</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:-0.1389em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.08125em;\">H</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.3271em;vertical-align:-0.836em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.4911em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">8</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">π</span><span class=\"mord mathnormal\" style=\"margin-right:0.10903em;\">GM</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05017em;\">B</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">ℏ</span><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8141em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">3</span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.836em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","einstein":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>G</mi><mrow><mi>μ</mi><mi>ν</mi></mrow></msub><mo>+</mo><mi mathvariant=\"normal\">Λ</mi><msub><mi>g</mi><mrow><mi>μ</mi><mi>ν</mi></mrow></msub><mo>=</mo><mfrac><mrow><mn>8</mn><mi>π</mi><mi>G</mi></mrow><msup><mi>c</mi><mn>4</mn></msup></mfrac><msub><mi>T</mi><mrow><mi>μ</mi><mi>ν</mi></mrow></msub><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msub><mi>G</mi><mrow><mi>μ</mi><mi>ν</mi></mrow></msub><mo>=</mo><msub><mi>R</mi><mrow><mi>μ</mi><mi>ν</mi></mrow></msub><mo>−</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mi>R</mi><msub><mi>g</mi><mrow><mi>μ</mi><mi>ν</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">G_{\\mu\\nu} + \\Lambda g_{\\mu\\nu} = \\frac{8\\pi G}{c^4}T_{\\mu\\nu}, \\qquad G_{\\mu\\nu} = R_{\\mu\\nu} - \\tfrac{1}{2}R g_{\\mu\\nu}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">G</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.06366em;\">μν</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mord\">Λ</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">g</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.06366em;\">μν</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.0463em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3603em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7401em;\"><span style=\"top:-2.989em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">4</span></span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">8</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">π</span><span class=\"mord mathnormal\">G</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.13889em;\">T</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.1389em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.06366em;\">μν</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">G</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.06366em;\">μν</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0077em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.06366em;\">μν</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.1901em;vertical-align:-0.345em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8451em;\"><span style=\"top:-2.655em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.394em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">1</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.345em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">g</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.06366em;\">μν</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span></span></span></span></span>","geodesic":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mfrac><mrow><msup><mi>d</mi><mn>2</mn></msup><msup><mi>x</mi><mi>μ</mi></msup></mrow><mrow><mi>d</mi><msup><mi>τ</mi><mn>2</mn></msup></mrow></mfrac><mo>+</mo><msubsup><mi mathvariant=\"normal\">Γ</mi><mrow><mi>α</mi><mi>β</mi></mrow><mi>μ</mi></msubsup><mfrac><mrow><mi>d</mi><msup><mi>x</mi><mi>α</mi></msup></mrow><mrow><mi>d</mi><mi>τ</mi></mrow></mfrac><mfrac><mrow><mi>d</mi><msup><mi>x</mi><mi>β</mi></msup></mrow><mrow><mi>d</mi><mi>τ</mi></mrow></mfrac><mo>=</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">\\frac{d^2x^\\mu}{d\\tau^2} + \\Gamma^\\mu_{\\alpha\\beta}\\frac{dx^\\alpha}{d\\tau}\\frac{dx^\\beta}{d\\tau} = 0</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:2.1771em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.4911em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.1132em;\">τ</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7401em;\"><span style=\"top:-2.989em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8141em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.6644em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">μ</span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.2121em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mord\">Γ</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7823em;\"><span style=\"top:-2.3987em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.0037em;\">α</span><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05278em;\">β</span></span></span></span><span style=\"top:-3.1809em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">μ</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.4374em;\"><span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"mord mathnormal\" style=\"margin-right:0.1132em;\">τ</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.6644em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.0037em;\">α</span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.5261em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"mord mathnormal\" style=\"margin-right:0.1132em;\">τ</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8491em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05278em;\">β</span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">0</span></span></span></span></span>","ryuTakayanagi":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>S</mi><mo stretchy=\"false\">(</mo><mi>A</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">a</mi></mrow><mo stretchy=\"false\">(</mo><msub><mi>γ</mi><mi>A</mi></msub><mo stretchy=\"false\">)</mo></mrow><mrow><mn>4</mn><msub><mi>G</mi><mi>N</mi></msub><mi mathvariant=\"normal\">ℏ</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">S(A) = \\frac{\\mathrm{Area}(\\gamma_A)}{4G_N\\hbar}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">S</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">A</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.263em;vertical-align:-0.836em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.427em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">4</span><span class=\"mord\"><span class=\"mord mathnormal\">G</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.10903em;\">N</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord\">ℏ</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathrm\">Area</span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05556em;\">γ</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3283em;\"><span style=\"top:-2.55em;margin-left:-0.0556em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">A</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.836em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","formBase":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><mi>u</mi></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>t</mi></mrow></mfrac><mtext>  </mtext><mo>=</mo><mtext>  </mtext><mi>D</mi><mtext> </mtext><msup><mi mathvariant=\"normal\">∇</mi><mn>2</mn></msup><mi>u</mi><mtext>  </mtext><mo>+</mo><mtext>  </mtext><mi>r</mi><mtext> </mtext><mi>u</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mi>u</mi><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">\\frac{\\partial u}{\\partial t} \\;=\\; D\\,\\nabla^{2} u \\;+\\; r\\,u(1-u)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:2.0574em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">t</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">u</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.9474em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">D</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord\">∇</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span><span class=\"mord mathnormal\">u</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mopen\">(</span><span class=\"mord\">1</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mclose\">)</span></span></span></span></span>","invRaw":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>A</mi><mrow><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">w</mi></mrow></msub><mo stretchy=\"false\">(</mo><mi>i</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>min</mi><mo>⁡</mo><mtext> ⁣</mtext><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">(</mo><mn>1</mn><mo separator=\"true\">,</mo><mtext> </mtext><mi>max</mi><mo>⁡</mo><mtext> ⁣</mtext><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">(</mo><mn>0</mn><mo separator=\"true\">,</mo><mtext> </mtext><mfrac><mrow><munder><mo>∑</mo><mrow><mi>τ</mi><mo>∈</mo><msub><mi mathvariant=\"script\">T</mi><mi>i</mi></msub></mrow></munder><msub><mi>c</mi><mi>τ</mi></msub><mo stretchy=\"false\">(</mo><mi>i</mi><mo stretchy=\"false\">)</mo><mtext> </mtext><msub><mi>g</mi><mi>τ</mi></msub><mo stretchy=\"false\">(</mo><mi>i</mi><mo stretchy=\"false\">)</mo></mrow><mrow><munder><mo>∑</mo><mrow><mi>τ</mi><mo>∈</mo><msub><mi mathvariant=\"script\">T</mi><mi>i</mi></msub></mrow></munder><msub><mi>c</mi><mi>τ</mi></msub><mo stretchy=\"false\">(</mo><mi>i</mi><msup><mo stretchy=\"false\">)</mo><mn>2</mn></msup><mo>+</mo><mi>ε</mi></mrow></mfrac><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">)</mo><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">)</mo></mrow><annotation encoding=\"application/x-tex\">A_{\\mathrm{raw}}(i)=\\min\\!\\Bigg(1,\\ \\max\\!\\Bigg(0,\\ \\frac{\\sum_{\\tau\\in\\mathcal{T}_i}c_\\tau(i)\\,g_\\tau(i)}{\\sum_{\\tau\\in\\mathcal{T}_i}c_\\tau(i)^{2}+\\varepsilon}\\Bigg)\\Bigg)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">A</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\"><span class=\"mord mathrm mtight\" style=\"margin-right:0.01389em;\">raw</span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">i</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:3em;vertical-align:-1.25em;\"></span><span class=\"mop\">min</span><span class=\"mspace\" style=\"margin-right:-0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"delimsizing size4\">(</span></span><span class=\"mord\">1</span><span class=\"mpunct\">,</span><span class=\"mspace\"> </span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">max</span><span class=\"mspace\" style=\"margin-right:-0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"delimsizing size4\">(</span></span><span class=\"mord\">0</span><span class=\"mpunct\">,</span><span class=\"mspace\"> </span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.5398em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\"><span class=\"mop op-symbol small-op\" style=\"position:relative;top:0em;\">∑</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1786em;\"><span style=\"top:-2.4003em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.1132em;\">τ</span><span class=\"mrel mtight\">∈</span><span class=\"mord mtight\"><span class=\"mord mathcal mtight\" style=\"margin-right:0.25417em;\">T</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3281em;\"><span style=\"top:-2.357em;margin-left:-0.2542em;margin-right:0.0714em;\"><span class=\"pstrut\" style=\"height:2.5em;\"></span><span class=\"sizing reset-size3 size1 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.143em;\"><span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3998em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.1132em;\">τ</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">i</span><span class=\"mclose\"><span class=\"mclose\">)</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7401em;\"><span style=\"top:-2.989em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord mathnormal\">ε</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.7898em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\"><span class=\"mop op-symbol small-op\" style=\"position:relative;top:0em;\">∑</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1786em;\"><span style=\"top:-2.4003em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.1132em;\">τ</span><span class=\"mrel mtight\">∈</span><span class=\"mord mtight\"><span class=\"mord mathcal mtight\" style=\"margin-right:0.25417em;\">T</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3281em;\"><span style=\"top:-2.357em;margin-left:-0.2542em;margin-right:0.0714em;\"><span class=\"pstrut\" style=\"height:2.5em;\"></span><span class=\"sizing reset-size3 size1 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.143em;\"><span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3998em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.1132em;\">τ</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">i</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">g</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.1132em;\">τ</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">i</span><span class=\"mclose\">)</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.0858em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mord\"><span class=\"delimsizing size4\">)</span></span><span class=\"mord\"><span class=\"delimsizing size4\">)</span></span></span></span></span></span>","jacobi":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msup><mi>A</mi><mrow><mo stretchy=\"false\">(</mo><mi>m</mi><mo>+</mo><mn>1</mn><mo stretchy=\"false\">)</mo></mrow></msup><mo stretchy=\"false\">(</mo><mi>i</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>min</mi><mo>⁡</mo><mtext> ⁣</mtext><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">(</mo><mn>1</mn><mo separator=\"true\">,</mo><mtext> </mtext><mi>max</mi><mo>⁡</mo><mtext> ⁣</mtext><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">(</mo><mn>0</mn><mo separator=\"true\">,</mo><mtext> </mtext><mfrac><mrow><msub><mi>A</mi><mrow><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">w</mi></mrow></msub><mo stretchy=\"false\">(</mo><mi>i</mi><mo stretchy=\"false\">)</mo><mo>+</mo><mi>α</mi><munder><mo>∑</mo><mrow><mi>j</mi><mo>∼</mo><mi>i</mi></mrow></munder><msup><mover accent=\"true\"><mi>A</mi><mo>~</mo></mover><mrow><mo stretchy=\"false\">(</mo><mi>m</mi><mo stretchy=\"false\">)</mo></mrow></msup><mo stretchy=\"false\">(</mo><mi>j</mi><mo stretchy=\"false\">)</mo></mrow><mrow><mn>1</mn><mo>+</mo><mn>4</mn><mi>α</mi></mrow></mfrac><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">)</mo><mo fence=\"false\" stretchy=\"true\" minsize=\"3em\" maxsize=\"3em\">)</mo></mrow><annotation encoding=\"application/x-tex\">A^{(m+1)}(i)=\\min\\!\\Bigg(1,\\ \\max\\!\\Bigg(0,\\ \\frac{A_{\\mathrm{raw}}(i)+\\alpha\\sum_{j\\sim i}\\tilde{A}^{(m)}(j)}{1+4\\alpha}\\Bigg)\\Bigg)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1.188em;vertical-align:-0.25em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">A</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.938em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mopen mtight\">(</span><span class=\"mord mathnormal mtight\">m</span><span class=\"mbin mtight\">+</span><span class=\"mord mtight\">1</span><span class=\"mclose mtight\">)</span></span></span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">i</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:3em;vertical-align:-1.25em;\"></span><span class=\"mop\">min</span><span class=\"mspace\" style=\"margin-right:-0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"delimsizing size4\">(</span></span><span class=\"mord\">1</span><span class=\"mpunct\">,</span><span class=\"mspace\"> </span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">max</span><span class=\"mspace\" style=\"margin-right:-0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"delimsizing size4\">(</span></span><span class=\"mord\">0</span><span class=\"mpunct\">,</span><span class=\"mspace\"> </span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.746em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">1</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\">4</span><span class=\"mord mathnormal\" style=\"margin-right:0.0037em;\">α</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.8258em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">A</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\"><span class=\"mord mathrm mtight\" style=\"margin-right:0.01389em;\">raw</span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">i</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.0037em;\">α</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\"><span class=\"mop op-symbol small-op\" style=\"position:relative;top:0em;\">∑</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.162em;\"><span style=\"top:-2.4003em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span><span class=\"mrel mtight\">∼</span><span class=\"mord mathnormal mtight\">i</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.4358em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord accent\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.9202em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\">A</span></span><span style=\"top:-3.6023em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.1111em;\"><span class=\"mord\">~</span></span></span></span></span></span></span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.888em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mopen mtight\">(</span><span class=\"mord mathnormal mtight\">m</span><span class=\"mclose mtight\">)</span></span></span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.05724em;\">j</span><span class=\"mclose\">)</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7693em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mord\"><span class=\"delimsizing size4\">)</span></span><span class=\"mord\"><span class=\"delimsizing size4\">)</span></span></span></span></span></span>","formA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><mi>u</mi></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>t</mi></mrow></mfrac><mtext>  </mtext><mo>=</mo><mtext>  </mtext><mi>D</mi><mtext> </mtext><msup><mi mathvariant=\"normal\">∇</mi><mn>2</mn></msup><mi>u</mi><mtext>  </mtext><mo>+</mo><mtext>  </mtext><mi>r</mi><mtext> </mtext><mi>u</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mi>u</mi><mo stretchy=\"false\">)</mo><mtext>  </mtext><mo>+</mo><mtext>  </mtext><mi>κ</mi><mtext> </mtext><mi>A</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo separator=\"true\">,</mo><mi>y</mi><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mi>u</mi><mo stretchy=\"false\">)</mo><mtext>  </mtext><mo>−</mo><mtext>  </mtext><mi>λ</mi><mtext> </mtext><mi>B</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo separator=\"true\">,</mo><mi>y</mi><mo stretchy=\"false\">)</mo><mi>u</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\partial u}{\\partial t} \\;=\\; D\\,\\nabla^{2} u \\;+\\; r\\,u(1-u) \\;+\\; \\kappa\\,A(x,y)(1-u) \\;-\\; \\lambda\\,B(x,y)u</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:2.0574em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">t</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">u</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.9474em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">D</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord\">∇</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span><span class=\"mord mathnormal\">u</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mopen\">(</span><span class=\"mord\">1</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">κ</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">A</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">x</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span><span class=\"mclose\">)</span><span class=\"mopen\">(</span><span class=\"mord\">1</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">λ</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.05017em;\">B</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">x</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span><span class=\"mclose\">)</span><span class=\"mord mathnormal\">u</span></span></span></span></span>","class":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>c</mi><mi>i</mi></msub><mo>=</mo><mrow><mo fence=\"true\">{</mo><mtable rowspacing=\"0.36em\" columnalign=\"left left\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mtext>decline</mtext></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"false\">(</mo><msub><mi>t</mi><mn>1</mn></msub><mo stretchy=\"false\">)</mo><mo>−</mo><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"false\">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy=\"false\">)</mo><mo>&lt;</mo><mo>−</mo><mi>δ</mi><mo separator=\"true\">,</mo></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mtext>stable</mtext></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo stretchy=\"false\">∣</mo><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"false\">(</mo><msub><mi>t</mi><mn>1</mn></msub><mo stretchy=\"false\">)</mo><mo>−</mo><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"false\">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">∣</mo><mo>≤</mo><mi>δ</mi><mo separator=\"true\">,</mo></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mtext>growth</mtext></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"false\">(</mo><msub><mi>t</mi><mn>1</mn></msub><mo stretchy=\"false\">)</mo><mo>−</mo><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"false\">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy=\"false\">)</mo><mo>&gt;</mo><mi>δ</mi><mo separator=\"true\">,</mo></mrow></mstyle></mtd></mtr></mtable></mrow><mspace width=\"2em\"/><mi>δ</mi><mo>=</mo><mn>0.1</mn><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>i</mi><mo>∈</mo><msubsup><mi mathvariant=\"normal\">Ω</mi><mi>b</mi><mrow><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">d</mi></mrow></msubsup></mrow><annotation encoding=\"application/x-tex\">c_i=\\begin{cases}\\text{decline} &amp; x_i(t_1)-x_i(t_0)&lt;-\\delta,\\\\ \\text{stable} &amp; \\lvert x_i(t_1)-x_i(t_0)\\rvert\\le\\delta,\\\\ \\text{growth} &amp; x_i(t_1)-x_i(t_0)&gt;\\delta,\\end{cases}\\qquad \\delta=0.1,\\quad i\\in\\Omega_b^{\\mathrm{land}}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.5806em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">c</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:4.32em;vertical-align:-1.91em;\"></span><span class=\"minner\"><span class=\"mopen\"><span class=\"delimsizing mult\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:2.35em;\"><span style=\"top:-2.2em;\"><span class=\"pstrut\" style=\"height:3.15em;\"></span><span class=\"delimsizinginner delim-size4\"><span>⎩</span></span></span><span style=\"top:-2.192em;\"><span class=\"pstrut\" style=\"height:3.15em;\"></span><span style=\"height:0.316em;width:0.8889em;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width='0.8889em' height='0.316em' style='width:0.8889em' viewBox='0 0 888.89 316' preserveAspectRatio='xMinYMin'><path d='M384 0 H504 V316 H384z M384 0 H504 V316 H384z'/></svg></span></span><span style=\"top:-3.15em;\"><span class=\"pstrut\" style=\"height:3.15em;\"></span><span class=\"delimsizinginner delim-size4\"><span>⎨</span></span></span><span style=\"top:-4.292em;\"><span class=\"pstrut\" style=\"height:3.15em;\"></span><span style=\"height:0.316em;width:0.8889em;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width='0.8889em' height='0.316em' style='width:0.8889em' viewBox='0 0 888.89 316' preserveAspectRatio='xMinYMin'><path d='M384 0 H504 V316 H384z M384 0 H504 V316 H384z'/></svg></span></span><span style=\"top:-4.6em;\"><span class=\"pstrut\" style=\"height:3.15em;\"></span><span class=\"delimsizinginner delim-size4\"><span>⎧</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.85em;\"><span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mtable\"><span class=\"col-align-l\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:2.41em;\"><span style=\"top:-4.41em;\"><span class=\"pstrut\" style=\"height:3.008em;\"></span><span class=\"mord\"><span class=\"mord text\"><span class=\"mord\">decline</span></span></span></span><span style=\"top:-2.97em;\"><span class=\"pstrut\" style=\"height:3.008em;\"></span><span class=\"mord\"><span class=\"mord text\"><span class=\"mord\">stable</span></span></span></span><span style=\"top:-1.53em;\"><span class=\"pstrut\" style=\"height:3.008em;\"></span><span class=\"mord\"><span class=\"mord text\"><span class=\"mord\">growth</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.91em;\"><span></span></span></span></span></span><span class=\"arraycolsep\" style=\"width:1em;\"></span><span class=\"col-align-l\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:2.41em;\"><span style=\"top:-4.41em;\"><span class=\"pstrut\" style=\"height:3.008em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">t</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">t</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">&lt;</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mord\">−</span><span class=\"mord mathnormal\" style=\"margin-right:0.03785em;\">δ</span><span class=\"mpunct\">,</span></span></span><span style=\"top:-2.97em;\"><span class=\"pstrut\" style=\"height:3.008em;\"></span><span class=\"mord\"><span class=\"mopen\">∣</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">t</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">t</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)∣</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≤</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03785em;\">δ</span><span class=\"mpunct\">,</span></span></span><span style=\"top:-1.53em;\"><span class=\"pstrut\" style=\"height:3.008em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">t</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">t</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">&gt;</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03785em;\">δ</span><span class=\"mpunct\">,</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.91em;\"><span></span></span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03785em;\">δ</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.854em;vertical-align:-0.1944em;\"></span><span class=\"mord\">0.1</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:1em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">i</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">∈</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.1461em;vertical-align:-0.247em;\"></span><span class=\"mord\"><span class=\"mord\">Ω</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8991em;\"><span style=\"top:-2.453em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">b</span></span></span><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\"><span class=\"mord mathrm mtight\">land</span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.247em;\"><span></span></span></span></span></span></span></span></span></span></span>","moran":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>I</mi><mo>=</mo><mfrac><mi>n</mi><msub><mi>S</mi><mn>0</mn></msub></mfrac><mfrac><mrow><munder><mo>∑</mo><mi>i</mi></munder><munder><mo>∑</mo><mi>j</mi></munder><msub><mi>w</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mtext> </mtext><mo stretchy=\"false\">(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><mover accent=\"true\"><mi>x</mi><mo>ˉ</mo></mover><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><msub><mi>x</mi><mi>j</mi></msub><mo>−</mo><mover accent=\"true\"><mi>x</mi><mo>ˉ</mo></mover><mo stretchy=\"false\">)</mo></mrow><mrow><munder><mo>∑</mo><mi>i</mi></munder><mo stretchy=\"false\">(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><mover accent=\"true\"><mi>x</mi><mo>ˉ</mo></mover><msup><mo stretchy=\"false\">)</mo><mn>2</mn></msup></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">I=\\frac{n}{S_0}\\frac{\\sum_i\\sum_j w_{ij}\\,(x_i-\\bar{x})(x_j-\\bar{x})}{\\sum_i (x_i-\\bar{x})^{2}}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07847em;\">I</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.5615em;vertical-align:-0.9857em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.1076em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">S</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0576em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">n</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.836em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.5758em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\"><span class=\"mop op-symbol small-op\" style=\"position:relative;top:0em;\">∑</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.162em;\"><span style=\"top:-2.4003em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2997em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord accent\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.5678em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\">x</span></span><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.2222em;\"><span class=\"mord\">ˉ</span></span></span></span></span></span></span><span class=\"mclose\"><span class=\"mclose\">)</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7401em;\"><span style=\"top:-2.989em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.8258em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\"><span class=\"mop op-symbol small-op\" style=\"position:relative;top:0em;\">∑</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.162em;\"><span style=\"top:-2.4003em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2997em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\"><span class=\"mop op-symbol small-op\" style=\"position:relative;top:0em;\">∑</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.162em;\"><span style=\"top:-2.4003em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.4358em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02691em;\">w</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.0269em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">ij</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord accent\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.5678em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\">x</span></span><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.2222em;\"><span class=\"mord\">ˉ</span></span></span></span></span></span></span><span class=\"mclose\">)</span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord accent\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.5678em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\">x</span></span><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.2222em;\"><span class=\"mord\">ˉ</span></span></span></span></span></span></span><span class=\"mclose\">)</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.9857em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","box":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>D</mi><mn>0</mn></msub><mo>=</mo><munder><mrow><mi>lim</mi><mo>⁡</mo></mrow><mrow><mi>ε</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><mi>log</mi><mo>⁡</mo><mi>N</mi><mo stretchy=\"false\">(</mo><mi>ε</mi><mo stretchy=\"false\">)</mo></mrow><mrow><mi>log</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mi mathvariant=\"normal\">/</mi><mi>ε</mi><mo stretchy=\"false\">)</mo></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">D_0=\\lim_{\\varepsilon\\to 0}\\frac{\\log N(\\varepsilon)}{\\log(1/\\varepsilon)}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.8333em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">D</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.363em;vertical-align:-0.936em;\"></span><span class=\"mop op-limits\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.6944em;\"><span style=\"top:-2.3829em;margin-left:0em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\">ε</span><span class=\"mrel mtight\">→</span><span class=\"mord mtight\">0</span></span></span></span><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span><span class=\"mop\">lim</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7171em;\"><span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.427em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\">lo<span style=\"margin-right:0.01389em;\">g</span></span><span class=\"mopen\">(</span><span class=\"mord\">1/</span><span class=\"mord mathnormal\">ε</span><span class=\"mclose\">)</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\">lo<span style=\"margin-right:0.01389em;\">g</span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.10903em;\">N</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">ε</span><span class=\"mclose\">)</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.936em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","formB2":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><mi>u</mi></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>t</mi></mrow></mfrac><mtext>  </mtext><mo>=</mo><mtext>  </mtext><mi>D</mi><mtext> </mtext><msup><mi mathvariant=\"normal\">∇</mi><mn>2</mn></msup><mi>u</mi><mtext>  </mtext><mo>+</mo><mtext>  </mtext><mi>r</mi><mtext> </mtext><mi>u</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mi>u</mi><mo stretchy=\"false\">)</mo><mtext>  </mtext><mo>−</mo><mtext>  </mtext><mi>β</mi><mtext> </mtext><mi mathvariant=\"normal\">∇</mi><mtext> ⁣</mtext><mo>⋅</mo><mtext> ⁣</mtext><mrow><mo fence=\"true\">(</mo><mi>u</mi><mtext> </mtext><mi mathvariant=\"normal\">∇</mi><mi>A</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo separator=\"true\">,</mo><mi>y</mi><mo stretchy=\"false\">)</mo><mo fence=\"true\">)</mo></mrow><mtext>  </mtext><mo>−</mo><mtext>  </mtext><mi>λ</mi><mtext> </mtext><mi>B</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo separator=\"true\">,</mo><mi>y</mi><mo stretchy=\"false\">)</mo><mi>u</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\partial u}{\\partial t} \\;=\\; D\\,\\nabla^{2} u \\;+\\; r\\,u(1-u) \\;-\\; \\beta\\,\\nabla\\!\\cdot\\!\\left(u\\,\\nabla A(x,y)\\right) \\;-\\; \\lambda\\,B(x,y)u</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:2.0574em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">t</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">u</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.9474em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">D</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord\">∇</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span><span class=\"mord mathnormal\">u</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mopen\">(</span><span class=\"mord\">1</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8889em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.05278em;\">β</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\">∇</span><span class=\"mspace\" style=\"margin-right:-0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">⋅</span><span class=\"mspace\" style=\"margin-right:-0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"minner\"><span class=\"mopen delimcenter\" style=\"top:0em;\">(</span><span class=\"mord mathnormal\">u</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\">∇</span><span class=\"mord mathnormal\">A</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">x</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span><span class=\"mclose\">)</span><span class=\"mclose delimcenter\" style=\"top:0em;\">)</span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">λ</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.05017em;\">B</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">x</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span><span class=\"mclose\">)</span><span class=\"mord mathnormal\">u</span></span></span></span></span>","drumA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msup><mi>r</mi><mn>2</mn></msup><msup><mi>R</mi><mrow><mo mathvariant=\"normal\">′</mo><mo mathvariant=\"normal\">′</mo></mrow></msup><mo>+</mo><mi>r</mi><msup><mi>R</mi><mo mathvariant=\"normal\" lspace=\"0em\" rspace=\"0em\">′</mo></msup><mo>+</mo><msup><mi>k</mi><mn>2</mn></msup><msup><mi>r</mi><mn>2</mn></msup><mi>R</mi><mo>=</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">r^2R&#x27;&#x27;+rR&#x27;+k^2r^2R=0</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.9474em;vertical-align:-0.0833em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8019em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">′′</span></span></span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8852em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8019em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">′</span></span></span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8641em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">0</span></span></span></span></span>","drumB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>w</mi><mi>n</mi></msub><mo>=</mo><mi>A</mi><msub><mi>J</mi><mn>0</mn></msub><mo stretchy=\"false\">(</mo><msub><mi>k</mi><mi>n</mi></msub><mi>r</mi><mo stretchy=\"false\">)</mo><mi>cos</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><msub><mi>ω</mi><mi>n</mi></msub><mi>t</mi><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">w_n=AJ_0(k_nr)\\cos(\\omega_nt)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.5806em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02691em;\">w</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0269em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">n</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\">A</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.09618em;\">J</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0962em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">n</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">ω</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">n</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord mathnormal\">t</span><span class=\"mclose\">)</span></span></span></span></span>","drumC":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>J</mi><mn>0</mn></msub><mo stretchy=\"false\">(</mo><msub><mi>k</mi><mi>n</mi></msub><mi>a</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0</mn><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msub><mi>j</mi><mrow><mn>0</mn><mo separator=\"true\">,</mo><mn>1</mn></mrow></msub><mo>≈</mo><mn>2.405</mn></mrow><annotation encoding=\"application/x-tex\">J_0(k_na)=0,\\qquad j_{0,1}\\approx2.405</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.09618em;\">J</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0962em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">0</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">n</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord mathnormal\">a</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.9456em;vertical-align:-0.2861em;\"></span><span class=\"mord\">0</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05724em;\">j</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0572em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">0</span><span class=\"mpunct mtight\">,</span><span class=\"mord mtight\">1</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≈</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">2.405</span></span></span></span></span>","mobA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>ρ</mi><mo>=</mo><mi>R</mi><mo>+</mo><mi>v</mi><mi>cos</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mi>u</mi><mi mathvariant=\"normal\">/</mi><mn>2</mn><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">\\rho=R+v\\cos(u/2)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.625em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\">ρ</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.7667em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">u</span><span class=\"mord\">/2</span><span class=\"mclose\">)</span></span></span></span></span>","mobB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>x</mi><mo>=</mo><mi>ρ</mi><mi>cos</mi><mo>⁡</mo><mi>u</mi><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>y</mi><mo>=</mo><mi>ρ</mi><mi>sin</mi><mo>⁡</mo><mi>u</mi><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>z</mi><mo>=</mo><mi>v</mi><mi>sin</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mi>u</mi><mi mathvariant=\"normal\">/</mi><mn>2</mn><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">x=\\rho\\cos u,\\quad y=\\rho\\sin u,\\quad z=v\\sin(u/2)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.4306em;\"></span><span class=\"mord mathnormal\">x</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.625em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\">ρ</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:1em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8623em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\">ρ</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">sin</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">u</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:1em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.04398em;\">z</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">sin</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">u</span><span class=\"mord\">/2</span><span class=\"mclose\">)</span></span></span></span></span>","mobC":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>X</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mi>π</mi><mo separator=\"true\">,</mo><mi>v</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>X</mi><mo stretchy=\"false\">(</mo><mn>0</mn><mo separator=\"true\">,</mo><mo>−</mo><mi>v</mi><mo stretchy=\"false\">)</mo><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>χ</mi><mo>=</mo><mn>0</mn><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>b</mi><mo>=</mo><mn>1</mn></mrow><annotation encoding=\"application/x-tex\">X(2\\pi,v)=X(0,-v),\\qquad \\chi=0,\\quad b=1</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07847em;\">X</span><span class=\"mopen\">(</span><span class=\"mord\">2</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">π</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07847em;\">X</span><span class=\"mopen\">(</span><span class=\"mord\">0</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\">−</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mclose\">)</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">χ</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8889em;vertical-align:-0.1944em;\"></span><span class=\"mord\">0</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:1em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">b</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">1</span></span></span></span></span>","torA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>ρ</mi><mo>=</mo><mi>R</mi><mo>+</mo><mi>r</mi><mi>cos</mi><mo>⁡</mo><mi>v</mi><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>z</mi><mo>=</mo><mi>r</mi><mi>sin</mi><mo>⁡</mo><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\rho=R+r\\cos v,\\qquad z=r\\sin v</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.625em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\">ρ</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.7667em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.625em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.04398em;\">z</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6679em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">sin</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span></span></span></span></span>","torB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>K</mi><mo>=</mo><mfrac><mrow><mi>cos</mi><mo>⁡</mo><mi>v</mi></mrow><mrow><mi>r</mi><mo stretchy=\"false\">(</mo><mi>R</mi><mo>+</mo><mi>r</mi><mi>cos</mi><mo>⁡</mo><mi>v</mi><mo stretchy=\"false\">)</mo></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">K=\\frac{\\cos v}{r(R+r\\cos v)}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">K</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.0436em;vertical-align:-0.936em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.1076em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mclose\">)</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\">cos</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.936em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","torC":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>A</mi><mo>=</mo><mn>4</mn><msup><mi>π</mi><mn>2</mn></msup><mi>R</mi><mi>r</mi><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>V</mi><mo>=</mo><mn>2</mn><msup><mi>π</mi><mn>2</mn></msup><mi>R</mi><msup><mi>r</mi><mn>2</mn></msup></mrow><annotation encoding=\"application/x-tex\">A=4\\pi^2Rr,\\qquad V=2\\pi^2Rr^2</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord mathnormal\">A</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.0585em;vertical-align:-0.1944em;\"></span><span class=\"mord\">4</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">π</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.22222em;\">V</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8641em;\"></span><span class=\"mord\">2</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">π</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span></span></span></span>","jacA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>F</mi><mo>:</mo><msup><mi>R</mi><mi>n</mi></msup><mo>→</mo><msup><mi>R</mi><mi>m</mi></msup><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msub><mi>J</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><msub><mi>F</mi><mi>i</mi></msub></mrow><mrow><mi mathvariant=\"normal\">∂</mi><msub><mi>x</mi><mi>j</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">F:R^n\\to R^m,\\qquad J_{ij}=\\frac{\\partial F_i}{\\partial x_j}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.13889em;\">F</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">:</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.7144em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7144em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">n</span></span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">→</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.0005em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.00773em;\">R</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7144em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">m</span></span></span></span></span></span></span></span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.09618em;\">J</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.0962em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">ij</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.3435em;vertical-align:-0.9721em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.13889em;\">F</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.1389em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.9721em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","jacB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>det</mi><mo>⁡</mo><mi>J</mi><mtext>  </mtext><mo>≈</mo><mtext>  </mtext><mfrac><msup><mi>A</mi><mo mathvariant=\"normal\" lspace=\"0em\" rspace=\"0em\">′</mo></msup><mi>A</mi></mfrac></mrow><annotation encoding=\"application/x-tex\">\\det J\\;\\approx\\;\\frac{A&#x27;}{A}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6944em;\"></span><span class=\"mop\">det</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.09618em;\">J</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≈</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.1149em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.4289em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">A</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\">A</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7519em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">′</span></span></span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","hesA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>H</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mfrac><mrow><msup><mi mathvariant=\"normal\">∂</mi><mn>2</mn></msup><mi>f</mi></mrow><mrow><mi mathvariant=\"normal\">∂</mi><msub><mi>x</mi><mi>i</mi></msub><mtext> </mtext><mi mathvariant=\"normal\">∂</mi><msub><mi>x</mi><mi>j</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">H_{ij}=\\frac{\\partial^2 f}{\\partial x_i\\,\\partial x_j}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.08125em;\">H</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.0813em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">ij</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.4632em;vertical-align:-0.9721em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.4911em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8141em;\"><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord mathnormal\" style=\"margin-right:0.10764em;\">f</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.9721em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","hesB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>H</mi><mi>f</mi></msub><mo>=</mo><msub><mi>J</mi><mrow><mi mathvariant=\"normal\">∇</mi><mi>f</mi></mrow></msub><mspace width=\"2em\"/><mo stretchy=\"false\">(</mo><mi>f</mi><mo>∈</mo><msup><mi>C</mi><mn>2</mn></msup><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">H_f=J_{\\nabla f}\\qquad(f\\in C^2)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.08125em;\">H</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3361em;\"><span style=\"top:-2.55em;margin-left:-0.0813em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.10764em;\">f</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.0361em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.09618em;\">J</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3361em;\"><span style=\"top:-2.55em;margin-left:-0.0962em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">∇</span><span class=\"mord mathnormal mtight\" style=\"margin-right:0.10764em;\">f</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.10764em;\">f</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">∈</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.1141em;vertical-align:-0.25em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">C</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mclose\">)</span></span></span></span></span>","jacC":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>det</mi><mo>⁡</mo><mi>J</mi><mo>=</mo><msub><mi>σ</mi><mn>1</mn></msub><msub><mi>σ</mi><mn>2</mn></msub></mrow><annotation encoding=\"application/x-tex\">\\det J=\\sigma_1\\sigma_2</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6944em;\"></span><span class=\"mop\">det</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.09618em;\">J</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.5806em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">σ</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">σ</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span></span></span>","phA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mover accent=\"true\"><mi>x</mi><mo>˙</mo></mover><mo>=</mo><mi>A</mi><mtext> </mtext><mi>x</mi></mrow><annotation encoding=\"application/x-tex\">\\dot{x}=A\\,x</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6679em;\"></span><span class=\"mord accent\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.6679em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\">x</span></span><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.1111em;\"><span class=\"mord\">˙</span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord mathnormal\">A</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">x</span></span></span></span></span>","phB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msup><mi>λ</mi><mn>2</mn></msup><mo>−</mo><mi mathvariant=\"normal\">tr</mi><mo>⁡</mo><mi>A</mi><mtext> </mtext><mi>λ</mi><mo>+</mo><mi>det</mi><mo>⁡</mo><mi>A</mi><mo>=</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">\\lambda^2-\\operatorname{tr}A\\,\\lambda+\\det A=0</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.9474em;vertical-align:-0.0833em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">λ</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.7778em;vertical-align:-0.0833em;\"></span><span class=\"mop\"><span class=\"mord mathrm\">tr</span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">A</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">λ</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6944em;\"></span><span class=\"mop\">det</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">A</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">0</span></span></span></span></span>","kdA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mover accent=\"true\"><mi>f</mi><mo>^</mo></mover><mi>h</mi></msub><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mn>1</mn><mrow><mi>n</mi><mtext> </mtext><msup><mi>h</mi><mn>2</mn></msup></mrow></mfrac><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><mi>K</mi><mtext> ⁣</mtext><mrow><mo fence=\"true\">(</mo><mfrac><mrow><mi>x</mi><mo>−</mo><msub><mi>x</mi><mi>i</mi></msub></mrow><mi>h</mi></mfrac><mo fence=\"true\">)</mo></mrow></mrow><annotation encoding=\"application/x-tex\">\\hat f_h(x)=\\frac{1}{n\\,h^{2}}\\sum_{i=1}^{n}K\\!\\left(\\frac{x-x_i}{h}\\right)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1.2079em;vertical-align:-0.25em;\"></span><span class=\"mord\"><span class=\"mord accent\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.9579em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.10764em;\">f</span></span><span style=\"top:-3.2634em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.0833em;\"><span class=\"mord\">^</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1944em;\"><span></span></span></span></span></span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3361em;\"><span style=\"top:-2.55em;margin-left:-0.1076em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">h</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">x</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.9291em;vertical-align:-1.2777em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3214em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">n</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">h</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7401em;\"><span style=\"top:-2.989em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop op-limits\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.6514em;\"><span style=\"top:-1.8723em;margin-left:0em;\"><span class=\"pstrut\" style=\"height:3.05em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\">i</span><span class=\"mrel mtight\">=</span><span class=\"mord mtight\">1</span></span></span></span><span style=\"top:-3.05em;\"><span class=\"pstrut\" style=\"height:3.05em;\"></span><span><span class=\"mop op-symbol large-op\">∑</span></span></span><span style=\"top:-4.3em;margin-left:0em;\"><span class=\"pstrut\" style=\"height:3.05em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\">n</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.2777em;\"><span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">K</span><span class=\"mspace\" style=\"margin-right:-0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"minner\"><span class=\"mopen delimcenter\" style=\"top:0em;\"><span class=\"delimsizing size3\">(</span></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.2603em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">h</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">x</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mclose delimcenter\" style=\"top:0em;\"><span class=\"delimsizing size3\">)</span></span></span></span></span></span></span>","kdB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>K</mi><mo stretchy=\"false\">(</mo><mi>z</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><mrow><mn>2</mn><mi>π</mi></mrow></mfrac></mstyle><mtext> </mtext><msup><mi>e</mi><mrow><mo>−</mo><mi mathvariant=\"normal\">∣</mi><mi>z</mi><msup><mi mathvariant=\"normal\">∣</mi><mn>2</mn></msup><mi mathvariant=\"normal\">/</mi><mn>2</mn></mrow></msup><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msup><mi>h</mi><mo lspace=\"0em\" rspace=\"0em\">∗</mo></msup><mo>=</mo><mover accent=\"true\"><mi>σ</mi><mo>ˉ</mo></mover><mtext> </mtext><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi mathvariant=\"normal\">/</mi><mn>6</mn></mrow></msup></mrow><annotation encoding=\"application/x-tex\">K(z)=\\tfrac{1}{2\\pi}\\,e^{-|z|^{2}/2},\\qquad h^{*}=\\bar\\sigma\\,n^{-1/6}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">K</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.04398em;\">z</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.3819em;vertical-align:-0.345em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8451em;\"><span style=\"top:-2.655em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span><span class=\"mord mathnormal mtight\" style=\"margin-right:0.03588em;\">π</span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.394em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">1</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.345em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">e</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.0369em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">−</span><span class=\"mord mtight\">∣</span><span class=\"mord mathnormal mtight\" style=\"margin-right:0.04398em;\">z</span><span class=\"mord mtight\"><span class=\"mord mtight\">∣</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8913em;\"><span style=\"top:-2.931em;margin-right:0.0714em;\"><span class=\"pstrut\" style=\"height:2.5em;\"></span><span class=\"sizing reset-size3 size1 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span></span><span class=\"mord mtight\">/2</span></span></span></span></span></span></span></span></span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">h</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7387em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">∗</span></span></span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.938em;\"></span><span class=\"mord accent\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.5678em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">σ</span></span><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.25em;\"><span class=\"mord\">ˉ</span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">n</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.938em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">−</span><span class=\"mord mtight\">1/6</span></span></span></span></span></span></span></span></span></span></span></span></span>","hfA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>P</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mfrac><mrow><msubsup><mi>S</mi><mi>j</mi><mi>α</mi></msubsup><mtext> </mtext><msubsup><mi>d</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo>−</mo><mi>β</mi></mrow></msubsup></mrow><mrow><munder><mo>∑</mo><mi>k</mi></munder><msubsup><mi>S</mi><mi>k</mi><mi>α</mi></msubsup><mtext> </mtext><msubsup><mi>d</mi><mrow><mi>i</mi><mi>k</mi></mrow><mrow><mo>−</mo><mi>β</mi></mrow></msubsup></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">P_{ij}=\\frac{S_j^{\\alpha}\\,d_{ij}^{-\\beta}}{\\sum_{k}S_k^{\\alpha}\\,d_{ik}^{-\\beta}}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.13889em;\">P</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.1389em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">ij</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.9283em;vertical-align:-1.1583em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.77em;\"><span style=\"top:-2.143em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mop\"><span class=\"mop op-symbol small-op\" style=\"position:relative;top:0em;\">∑</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1864em;\"><span style=\"top:-2.4003em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.03148em;\">k</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2997em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">S</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.6462em;\"><span style=\"top:-2.3987em;margin-left:-0.0576em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.03148em;\">k</span></span></span><span style=\"top:-3.0448em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.0037em;\">α</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3013em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.967em;\"><span style=\"top:-2.3987em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.03148em;\">ik</span></span></span></span><span style=\"top:-3.1809em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">−</span><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05278em;\">β</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3013em;\"><span></span></span></span></span></span></span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.803em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">S</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.6644em;\"><span style=\"top:-2.4413em;margin-left:-0.0576em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.0037em;\">α</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3948em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.967em;\"><span style=\"top:-2.4231em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">ij</span></span></span></span><span style=\"top:-3.1809em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">−</span><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05278em;\">β</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.413em;\"><span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.1583em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","hfB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>E</mi><mi>j</mi></msub><mo>=</mo><munder><mo>∑</mo><mi>i</mi></munder><msub><mi>P</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mtext> </mtext><msub><mi>D</mi><mi>i</mi></msub></mrow><annotation encoding=\"application/x-tex\">E_j=\\sum_i P_{ij}\\,D_i</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">E</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.0576em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.3277em;vertical-align:-1.2777em;\"></span><span class=\"mop op-limits\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.05em;\"><span style=\"top:-1.8723em;margin-left:0em;\"><span class=\"pstrut\" style=\"height:3.05em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span><span style=\"top:-3.05em;\"><span class=\"pstrut\" style=\"height:3.05em;\"></span><span><span class=\"mop op-symbol large-op\">∑</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.2777em;\"><span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.13889em;\">P</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.1389em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">ij</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">D</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span></span></span>","lsA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>I</mi><mi>i</mi></msub><mo>=</mo><msub><mi>z</mi><mi>i</mi></msub><munder><mo>∑</mo><mi>j</mi></munder><msub><mi>w</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mtext> </mtext><msub><mi>z</mi><mi>j</mi></msub></mrow><annotation encoding=\"application/x-tex\">I_i=z_i\\sum_{j}w_{ij}\\,z_j</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.8333em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.07847em;\">I</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.0785em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.4638em;vertical-align:-1.4138em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.04398em;\">z</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.044em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop op-limits\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.05em;\"><span style=\"top:-1.8723em;margin-left:0em;\"><span class=\"pstrut\" style=\"height:3.05em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span></span><span style=\"top:-3.05em;\"><span class=\"pstrut\" style=\"height:3.05em;\"></span><span><span class=\"mop op-symbol large-op\">∑</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.4138em;\"><span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02691em;\">w</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.0269em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">ij</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.04398em;\">z</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.044em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span></span></span></span></span>","lsB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>p</mi><mi>i</mi></msub><mo>=</mo><mfrac><mrow><mn>1</mn><mo>+</mo><mi mathvariant=\"normal\">#</mi><mo stretchy=\"false\">{</mo><mtext> </mtext><mi mathvariant=\"normal\">∣</mi><msubsup><mi>I</mi><mi>i</mi><mo lspace=\"0em\" rspace=\"0em\">∗</mo></msubsup><mi mathvariant=\"normal\">∣</mi><mo>≥</mo><mi mathvariant=\"normal\">∣</mi><msub><mi>I</mi><mi>i</mi></msub><mi mathvariant=\"normal\">∣</mi><mtext> </mtext><mo stretchy=\"false\">}</mo></mrow><mrow><mn>1</mn><mo>+</mo><mn>99</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">p_i=\\frac{1+\\#\\{\\,|I_i^{*}|\\ge|I_i|\\,\\}}{1+99}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.625em;vertical-align:-0.1944em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">p</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.1963em;vertical-align:-0.7693em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.427em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">1</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\">99</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">1</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\">#</span><span class=\"mopen\">{</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\">∣</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.07847em;\">I</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.6887em;\"><span style=\"top:-2.4413em;margin-left:-0.0785em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span><span style=\"top:-3.063em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">∗</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2587em;\"><span></span></span></span></span></span></span><span class=\"mord\">∣</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≥</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mord\">∣</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.07847em;\">I</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:-0.0785em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">i</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord\">∣</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mclose\">}</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.7693em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","lpA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msup><mi mathvariant=\"normal\">∇</mi><mn>2</mn></msup><mi>f</mi><mo>=</mo><mi mathvariant=\"normal\">tr</mi><mo>⁡</mo><msub><mi>H</mi><mi>f</mi></msub><mo>=</mo><msub><mi>λ</mi><mn>1</mn></msub><mo>+</mo><msub><mi>λ</mi><mn>2</mn></msub></mrow><annotation encoding=\"application/x-tex\">\\nabla^2 f=\\operatorname{tr}H_f=\\lambda_1+\\lambda_2</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1.0585em;vertical-align:-0.1944em;\"></span><span class=\"mord\"><span class=\"mord\">∇</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord mathnormal\" style=\"margin-right:0.10764em;\">f</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.9694em;vertical-align:-0.2861em;\"></span><span class=\"mop\"><span class=\"mord mathrm\">tr</span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.08125em;\">H</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3361em;\"><span style=\"top:-2.55em;margin-left:-0.0813em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.10764em;\">f</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8444em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">λ</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8444em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">λ</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span></span></span>","lpB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><mi>u</mi></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>t</mi></mrow></mfrac><mo>=</mo><mi>D</mi><mtext> </mtext><msup><mi mathvariant=\"normal\">∇</mi><mn>2</mn></msup><mi>u</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\partial u}{\\partial t}=D\\,\\nabla^2 u</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:2.0574em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">t</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">u</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8641em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">D</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord\">∇</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8641em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span></span></span></span></span><span class=\"mord mathnormal\">u</span></span></span></span></span>","dvA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">∇</mi><mo>⋅</mo><mi>v</mi><mo>=</mo><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><msub><mi>v</mi><mi>x</mi></msub></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>x</mi></mrow></mfrac><mo>+</mo><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><msub><mi>v</mi><mi>y</mi></msub></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>y</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\nabla\\cdot v=\\frac{\\partial v_x}{\\partial x}+\\frac{\\partial v_y}{\\partial y}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord\">∇</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">⋅</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.4306em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.0574em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">x</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">x</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.2519em;vertical-align:-0.8804em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.03588em;\">y</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8804em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","dvB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">∇</mi><mo>×</mo><mi>v</mi><mo>=</mo><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><msub><mi>v</mi><mi>y</mi></msub></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>x</mi></mrow></mfrac><mo>−</mo><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><msub><mi>v</mi><mi>x</mi></msub></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>y</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\nabla\\times v=\\frac{\\partial v_y}{\\partial x}-\\frac{\\partial v_x}{\\partial y}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.7667em;vertical-align:-0.0833em;\"></span><span class=\"mord\">∇</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">×</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.4306em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.0574em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\">x</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.03588em;\">y</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.2519em;vertical-align:-0.8804em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\" style=\"margin-right:0.05556em;\">∂</span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">v</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\">x</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8804em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span></span></span></span></span>","rpA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mover accent=\"true\"><mi>K</mi><mo>^</mo></mover><mo stretchy=\"false\">(</mo><mi>r</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mi>A</mi><mrow><mi>n</mi><mo stretchy=\"false\">(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo stretchy=\"false\">)</mo></mrow></mfrac><munder><mo>∑</mo><mrow><mi>i</mi><mo mathvariant=\"normal\">≠</mo><mi>j</mi></mrow></munder><mi>I</mi><mo stretchy=\"false\">(</mo><msub><mi>d</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>≤</mo><mi>r</mi><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">\\hat K(r)=\\frac{A}{n(n-1)}\\sum_{i\\neq j} I(d_{ij}\\le r)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1.1968em;vertical-align:-0.25em;\"></span><span class=\"mord accent\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.9468em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">K</span></span><span style=\"top:-3.2523em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.1944em;\"><span class=\"mord\">^</span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.7986em;vertical-align:-1.4382em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3603em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">n</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\">n</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\">1</span><span class=\"mclose\">)</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\">A</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.936em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop op-limits\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.05em;\"><span style=\"top:-1.8479em;margin-left:0em;\"><span class=\"pstrut\" style=\"height:3.05em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\">i</span><span class=\"mrel mtight\"><span class=\"mrel mtight\"><span class=\"mord vbox mtight\"><span class=\"thinbox mtight\"><span class=\"rlap mtight\"><span class=\"strut\" style=\"height:0.8889em;vertical-align:-0.1944em;\"></span><span class=\"inner\"><span class=\"mord mtight\"><span class=\"mrel mtight\"></span></span></span><span class=\"fix\"></span></span></span></span></span><span class=\"mrel mtight\">=</span></span><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">j</span></span></span></span><span style=\"top:-3.05em;\"><span class=\"pstrut\" style=\"height:3.05em;\"></span><span><span class=\"mop op-symbol large-op\">∑</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.4382em;\"><span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07847em;\">I</span><span class=\"mopen\">(</span><span class=\"mord\"><span class=\"mord mathnormal\">d</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3117em;\"><span style=\"top:-2.55em;margin-left:0em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.05724em;\">ij</span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.2861em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≤</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mclose\">)</span></span></span></span></span>","rpB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mover accent=\"true\"><mi>L</mi><mo>^</mo></mover><mo stretchy=\"false\">(</mo><mi>r</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msqrt><mrow><mover accent=\"true\"><mi>K</mi><mo>^</mo></mover><mo stretchy=\"false\">(</mo><mi>r</mi><mo stretchy=\"false\">)</mo><mi mathvariant=\"normal\">/</mi><mi>π</mi></mrow></msqrt><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>L</mi><mo stretchy=\"false\">(</mo><mi>r</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>r</mi><mtext> under CSR</mtext></mrow><annotation encoding=\"application/x-tex\">\\hat L(r)=\\sqrt{\\hat K(r)/\\pi},\\qquad L(r)=r\\ \\text{under CSR}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:1.1968em;vertical-align:-0.25em;\"></span><span class=\"mord accent\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.9468em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\">L</span></span><span style=\"top:-3.2523em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.2222em;\"><span class=\"mord\">^</span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.84em;vertical-align:-0.4577em;\"></span><span class=\"mord sqrt\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3823em;\"><span class=\"svg-align\" style=\"top:-3.8em;\"><span class=\"pstrut\" style=\"height:3.8em;\"></span><span class=\"mord\" style=\"padding-left:1em;\"><span class=\"mord accent\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.9468em;\"><span style=\"top:-3em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">K</span></span><span style=\"top:-3.2523em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"accent-body\" style=\"left:-0.1944em;\"><span class=\"mord\">^</span></span></span></span></span></span></span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mclose\">)</span><span class=\"mord\">/</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">π</span></span></span><span style=\"top:-3.3423em;\"><span class=\"pstrut\" style=\"height:3.8em;\"></span><span class=\"hide-tail\" style=\"min-width:1.02em;height:1.88em;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width='400em' height='1.88em' viewBox='0 0 400000 1944' preserveAspectRatio='xMinYMin slice'><path d='M983 90\nl0 -0\nc4,-6.7,10,-10,18,-10 H400000v40\nH1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7\ns-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744\nc-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30\nc26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722\nc56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5\nc53.7,-170.3,84.5,-266.8,92.5,-289.5z\nM1001 80h400000v40h-400000z'/></svg></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.4577em;\"><span></span></span></span></span></span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\">L</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6944em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"mspace\"> </span><span class=\"mord text\"><span class=\"mord\">under CSR</span></span></span></span></span></span>","zfA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>S</mi><mi>r</mi></msub><mo>=</mo><msub><mi>S</mi><mn>1</mn></msub><mtext> </mtext><msup><mi>r</mi><mrow><mo>−</mo><mi>ζ</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">S_r=S_1\\,r^{-\\zeta}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.8333em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">S</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0576em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.02778em;\">r</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1.0491em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">S</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0576em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span><span class=\"msupsub\"><span class=\"vlist-t\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.8991em;\"><span style=\"top:-3.113em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\"><span class=\"mord mtight\">−</span><span class=\"mord mathnormal mtight\" style=\"margin-right:0.07378em;\">ζ</span></span></span></span></span></span></span></span></span></span></span></span></span>","zfB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>log</mi><mo>⁡</mo><msub><mi>S</mi><mi>r</mi></msub><mo>=</mo><mi>log</mi><mo>⁡</mo><msub><mi>S</mi><mn>1</mn></msub><mo>−</mo><mi>ζ</mi><mtext> </mtext><mi>log</mi><mo>⁡</mo><mi>r</mi></mrow><annotation encoding=\"application/x-tex\">\\log S_r=\\log S_1-\\zeta\\,\\log r</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.8889em;vertical-align:-0.1944em;\"></span><span class=\"mop\">lo<span style=\"margin-right:0.01389em;\">g</span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">S</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0576em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.02778em;\">r</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8889em;vertical-align:-0.1944em;\"></span><span class=\"mop\">lo<span style=\"margin-right:0.01389em;\">g</span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">S</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0576em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">−</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8889em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07378em;\">ζ</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">lo<span style=\"margin-right:0.01389em;\">g</span></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02778em;\">r</span></span></span></span></span>","chlA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>w</mi><mo>=</mo><mi>cos</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mi>m</mi><mi>π</mi><mi>x</mi><mo stretchy=\"false\">)</mo><mi>cos</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mi>n</mi><mi>π</mi><mi>y</mi><mo stretchy=\"false\">)</mo><mo>±</mo><mi>cos</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mi>n</mi><mi>π</mi><mi>x</mi><mo stretchy=\"false\">)</mo><mi>cos</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mi>m</mi><mi>π</mi><mi>y</mi><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">w=\\cos(m\\pi x)\\cos(n\\pi y)\\pm\\cos(n\\pi x)\\cos(m\\pi y)</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.4306em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02691em;\">w</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mop\">cos</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">mπ</span><span class=\"mord mathnormal\">x</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">nπ</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">±</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mop\">cos</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">nπ</span><span class=\"mord mathnormal\">x</span><span class=\"mclose\">)</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mopen\">(</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">mπ</span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">y</span><span class=\"mclose\">)</span></span></span></span></span>","chlB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>w</mi><mo>=</mo><mn>0</mn><mtext>  </mtext><mo>⇒</mo><mtext>  </mtext><mtext>nodal lines</mtext></mrow><annotation encoding=\"application/x-tex\">w=0\\;\\Rightarrow\\;\\text{nodal lines}</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.4306em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.02691em;\">w</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">0</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">⇒</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6944em;\"></span><span class=\"mord text\"><span class=\"mord\">nodal lines</span></span></span></span></span></span>","minA":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>H</mi><mo>=</mo><mfrac><mrow><msub><mi>k</mi><mn>1</mn></msub><mo>+</mo><msub><mi>k</mi><mn>2</mn></msub></mrow><mn>2</mn></mfrac><mo>=</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">H=\\frac{k_1+k_2}{2}=0</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.08125em;\">H</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:2.0574em;vertical-align:-0.686em;\"></span><span class=\"mord\"><span class=\"mopen nulldelimiter\"></span><span class=\"mfrac\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:1.3714em;\"><span style=\"top:-2.314em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\">2</span></span></span><span style=\"top:-3.23em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"frac-line\" style=\"border-bottom-width:0.04em;\"></span></span><span style=\"top:-3.677em;\"><span class=\"pstrut\" style=\"height:3em;\"></span><span class=\"mord\"><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.686em;\"><span></span></span></span></span></span><span class=\"mclose nulldelimiter\"></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">0</span></span></span></span></span>","minB":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>X</mi><mi>α</mi></msub><mo>=</mo><mi>C</mi><mi>cos</mi><mo>⁡</mo><mi>α</mi><mo>+</mo><mi>S</mi><mi>sin</mi><mo>⁡</mo><mi>α</mi><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mn>0</mn><mo>≤</mo><mi>α</mi><mo>≤</mo><mi>π</mi><mi mathvariant=\"normal\">/</mi><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">X_\\alpha=C\\cos\\alpha+S\\sin\\alpha,\\qquad 0\\le\\alpha\\le\\pi/2</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.8333em;vertical-align:-0.15em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.07847em;\">X</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.1514em;\"><span style=\"top:-2.55em;margin-left:-0.0785em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mathnormal mtight\" style=\"margin-right:0.0037em;\">α</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.7667em;vertical-align:-0.0833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">C</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">cos</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.0037em;\">α</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span><span class=\"mbin\">+</span><span class=\"mspace\" style=\"margin-right:0.2222em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8778em;vertical-align:-0.1944em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.05764em;\">S</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mop\">sin</span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.0037em;\">α</span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord\">0</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≤</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.7719em;vertical-align:-0.136em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.0037em;\">α</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≤</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:1em;vertical-align:-0.25em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.03588em;\">π</span><span class=\"mord\">/2</span></span></span></span></span>","minC":"<span class=\"katex-display\"><span class=\"katex\"><span class=\"katex-mathml\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>K</mi><mo>=</mo><msub><mi>k</mi><mn>1</mn></msub><msub><mi>k</mi><mn>2</mn></msub><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>K</mi><mo>≤</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">K=k_1k_2,\\qquad K\\le0</annotation></semantics></math></span><span class=\"katex-html\" aria-hidden=\"true\"><span class=\"base\"><span class=\"strut\" style=\"height:0.6833em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">K</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">=</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.8889em;vertical-align:-0.1944em;\"></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">1</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mord\"><span class=\"mord mathnormal\" style=\"margin-right:0.03148em;\">k</span><span class=\"msupsub\"><span class=\"vlist-t vlist-t2\"><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.3011em;\"><span style=\"top:-2.55em;margin-left:-0.0315em;margin-right:0.05em;\"><span class=\"pstrut\" style=\"height:2.7em;\"></span><span class=\"sizing reset-size6 size3 mtight\"><span class=\"mord mtight\">2</span></span></span></span><span class=\"vlist-s\">​</span></span><span class=\"vlist-r\"><span class=\"vlist\" style=\"height:0.15em;\"><span></span></span></span></span></span></span><span class=\"mpunct\">,</span><span class=\"mspace\" style=\"margin-right:2em;\"></span><span class=\"mspace\" style=\"margin-right:0.1667em;\"></span><span class=\"mord mathnormal\" style=\"margin-right:0.07153em;\">K</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span><span class=\"mrel\">≤</span><span class=\"mspace\" style=\"margin-right:0.2778em;\"></span></span><span class=\"base\"><span class=\"strut\" style=\"height:0.6444em;\"></span><span class=\"mord\">0</span></span></span></span></span>"};
const META = {"eq-class":{"title":["Three-class target (δ = 0.1)","Üç sınıflı hedef (δ = 0.1)","Dreiklassen-Ziel (δ = 0.1)"],"src":"LUP-D-26-02193 · eq. class"},"eq-clip":{"title":["Normalisation to the unit interval","Birim aralığa normalizasyon","Normierung auf das Einheitsintervall"],"src":"LUP-D-26-02193 · eq. xu"},"eq-form-base":{"title":["Governing form — no potential fields","Ana form — potansiyel alan yok","Grundform — ohne Potenzialfelder"],"src":"LUP-D-26-02193 · eq. Form Base"},"eq-form-a":{"title":["Governing form A — source and saturation","Ana form A — kaynak ve doygunlaşma","Grundform A — Quelle und Sättigung"],"src":"LUP-D-26-02193 · eq. Form A"},"eq-form-b":{"title":["Governing form B — drift and advection","Ana form B — sürüklenme ve taşınım","Grundform B — Drift und Advektion"],"src":"LUP-D-26-02193 · eq. Form B"},"eq-inv-residual":{"title":["Inverse step — residual and regressor","Ters adım — artık ve regresör","Inverser Schritt — Residuum und Regressor"],"src":"LUP-D-26-02193 · eq. inverse residual"},"eq-inv-raw":{"title":["Raw potential field","Ham potansiyel alanı","Rohes Potenzialfeld"],"src":"LUP-D-26-02193 · eq. inverse raw"},"eq-tikhonov":{"title":["Regularised objective","Düzenlileştirilmiş amaç işlevi","Regularisiertes Zielfunktional"],"src":"LUP-D-26-02193 · eq. tikhonov"},"eq-jacobi":{"title":["Jacobi sweep","Jacobi taraması","Jacobi-Sweep"],"src":"LUP-D-26-02193 · eq. inverse jacobi"},"eq-forward":{"title":["Linearised forward evaluation","Doğrusallaştırılmış ileri değerlendirme","Linearisierte Vorwärtsauswertung"],"src":"LUP-D-26-02193 · eq. forward evaluation"},"eq-bal-acc":{"title":["Balanced accuracy","Dengeli doğruluk","Balancierte Genauigkeit"],"src":"LUP-D-26-02193 · eq. balanced accuracy, §scoring"},"eq-moran":{"title":["Moran's I","Moran I","Morans I"],"src":"LUP-D-26-02193 · eq. residual moran's i, §evaluation"},"eq-einstein":{"title":["Einstein field equations","Einstein alan denklemleri","Einstein-Feldgleichungen"],"src":"horizon-quantum-gravity-atlas · eq. einstein field equations"},"eq-geodesic":{"title":["Geodesic equation","Jeodezik denklemi","Geodätengleichung"],"src":"horizon-quantum-gravity-atlas · eq. geodesic equation"},"eq-eh-action":{"title":["Einstein–Hilbert action","Einstein–Hilbert etkisi","Einstein–Hilbert-Wirkung"],"src":"horizon-quantum-gravity-atlas · eq. einstein hilbert action"},"eq-schwarzschild":{"title":["Schwarzschild radius","Schwarzschild yarıçapı","Schwarzschild-Radius"],"src":"horizon-quantum-gravity-atlas · eq. schwarzschild radius"},"eq-hawking":{"title":["Hawking temperature","Hawking sıcaklığı","Hawking-Temperatur"],"src":"horizon-quantum-gravity-atlas · eq. bh hawking temperature"},"eq-bh-entropy":{"title":["Bekenstein–Hawking entropy","Bekenstein–Hawking entropisi","Bekenstein–Hawking-Entropie"],"src":"horizon-quantum-gravity-atlas · eq. bh entropy area law"},"eq-planck-length":{"title":["Planck length","Planck uzunluğu","Planck-Länge"],"src":"horizon-quantum-gravity-atlas · eq. planck length"},"eq-ryu-takayanagi":{"title":["Ryu–Takayanagi formula","Ryu–Takayanagi formülü","Ryu–Takayanagi-Formel"],"src":"horizon-quantum-gravity-atlas · eq. bh ryu takayanagi"}};
const CITY = {"name":"Ankara","source":"Microsoft Global ML Building Footprints","licence":"ODbL 1.0","release":"global-buildings.geojsonl","km":[19.21,11.942],"nx":72,"ny":45,"n":88457,"cca_m":25,"clusters":11652,"area":[59105,12168,19742,36,859,0,21,10349,836,0,0,0,0,0,0,0,20,0,0,0,16,0,26037,14919,23003,24099,14773,10369,23349,14519,23992,14806,1337,1971,11698,19512,20322,12424,23651,16683,11685,4983,32,1263,239,0,1188,73,0,0,0,17,0,0,0,0,0,0,0,0,0,0,792,655,0,1362,0,0,30,40,0,952,33518,4903,11957,86,5483,0,3846,6783,0,0,55,93,0,0,0,0,0,0,0,0,0,0,12616,13289,23462,14877,16140,25809,22133,11021,19905,20746,22063,1321,13048,16265,21577,17151,14681,25239,16654,7231,2458,0,0,0,168,61,0,0,12,0,0,0,0,243,0,0,0,0,0,0,0,0,2368,1281,599,30,35,0,427,54,20196,14011,9391,2647,159,0,9249,7115,0,0,0,0,0,0,0,0,0,0,0,37,1119,0,8759,32182,24390,21699,23504,24080,16654,27085,17886,32557,14504,2844,3127,17526,22742,22057,17884,24807,9208,5025,13644,4208,0,0,3253,97,0,0,252,251,0,293,0,0,82,0,13,0,86,10,0,0,2445,195,10,0,0,0,0,0,687,1373,10878,10234,2945,0,13233,12280,0,0,0,0,0,0,0,403,40,0,0,0,5562,545,14190,18593,22719,26597,27120,26419,26380,24983,26711,31029,28723,25526,3353,18882,24431,16735,22710,18480,12676,7462,13201,13962,13698,3336,0,4336,0,49,1753,475,47,562,41,38,0,1176,87,0,0,17,0,0,0,0,0,0,113,0,32,0,0,3921,2879,3219,95,221,15487,4181,0,0,0,0,0,0,37,0,0,0,0,2894,9549,1268,10940,26010,22871,22590,25724,27207,15389,30036,28146,26270,28692,30258,9051,12094,16563,18978,18072,18807,8742,6408,18553,19601,19092,10919,1577,3484,3171,334,727,0,0,0,0,0,0,162,1168,0,50,20,72,387,0,0,0,21,0,0,37,0,32,2364,1757,2303,8272,13095,5650,0,0,0,0,0,0,0,0,0,145,8562,10893,10295,9050,3305,10886,29748,28582,27000,27996,27269,24340,30253,27257,25993,13065,15469,4314,9767,13162,17686,12142,9428,10366,15258,21506,16008,16563,15393,21702,7873,420,578,25,0,0,0,282,0,0,399,187,44,0,50,0,39,6116,0,0,0,0,0,0,0,104,727,10857,7992,10937,1385,12053,106,0,0,0,0,0,0,0,0,418,11305,8407,15343,13023,9912,12732,27745,22235,24614,23579,27198,25493,28079,30789,26728,6320,5177,23446,21886,14119,8898,14936,7469,15612,13556,20903,18654,19876,22725,20208,12618,81,20222,0,60,0,0,624,0,48,0,86,4746,11117,4403,21,21,1928,0,0,0,99,116,82,0,15,119,3585,7902,12788,30353,11909,1352,0,0,219,11289,181,25,0,0,0,7882,12832,12469,14827,3346,10303,24628,32263,24028,23980,21849,16849,27537,22701,29435,3606,12618,28734,24764,23008,17141,4665,5994,21396,25534,21132,24361,16275,12420,12042,21337,1536,169,71,0,3118,4620,0,0,1938,1131,0,208,19468,1190,3768,0,0,0,0,0,0,2001,10,0,1138,75,0,281,204,516,3837,0,2087,0,0,13593,9076,10153,0,0,21,12495,14093,10484,9684,1337,14220,14624,20200,16042,11477,26262,25612,22345,27870,29584,5774,18635,22951,18728,12261,17604,6700,13035,5829,17649,12223,18233,19120,22468,23278,16166,9825,7116,2434,0,1164,2025,0,0,0,4960,1619,1275,544,306,3926,0,0,0,0,40,0,0,16,0,2043,1204,70,0,152,94,93,29,0,342,10253,5072,12223,7407,9454,10781,5594,13412,6123,12947,10293,9751,29229,17761,19610,10619,26414,27029,19701,23823,30997,18302,4966,25993,10963,22907,4407,7974,5639,4579,14258,26475,12892,6547,17184,21042,19768,27738,8986,100,180,0,600,13985,3872,388,0,1798,3578,1320,5186,67958,3072,0,0,0,0,0,0,25,31,0,3092,4271,570,2061,3310,11019,1228,5500,134,2847,7777,8880,11501,11477,7298,7682,4075,10758,13423,6027,7658,11036,6702,17343,23928,10541,24108,24774,19379,26047,32541,29075,8115,22708,18548,27739,19943,12588,3776,5323,21054,25944,25127,14246,7609,20865,25699,11413,28,0,1878,2566,3466,5861,3250,0,0,9340,5144,3905,25544,10882,6417,4833,0,0,0,0,0,0,112,0,163,8900,0,387,30503,7733,346,240,670,4354,2024,10546,8758,8137,11070,1682,7806,16151,18346,11699,11493,15977,16310,26917,21922,19250,23254,25919,13478,28330,33076,33197,6662,24514,24034,15750,27755,28140,6157,5711,20674,23326,27174,27163,10978,12671,19042,0,0,0,5913,4606,2312,2299,0,142,4414,5663,1351,15131,12634,14725,5374,5731,0,0,0,0,2493,1766,1354,0,62,0,136,2799,4325,9715,3383,7498,0,5360,7107,6543,8851,3642,0,147,12236,17448,19437,12902,21781,17649,16418,25051,16045,6748,15042,4318,453,15492,21476,16389,6888,17565,27095,27224,25755,25438,6844,16961,26364,25983,24992,29667,17645,10329,17862,0,0,150,1409,146,2809,5291,310,13544,18836,15146,29359,29195,13117,11480,13237,0,0,0,0,229,990,4928,0,1989,5815,173,337,11445,7242,21609,17112,1574,101,5150,14446,8011,9447,699,10,76,9911,16065,15196,13873,12382,14182,12118,13980,21726,17145,10999,7114,5928,2841,0,226,11926,23353,28918,29461,28093,19333,12071,28245,23448,25061,22296,26155,20212,5442,9550,0,0,0,695,2808,2967,9462,9913,18596,18001,26956,35039,25610,17150,31736,16305,0,0,0,0,2924,2207,6664,1514,7097,12477,10131,5280,6247,8911,1899,21160,909,230,3360,7038,4887,4310,45,0,53,11486,9888,15296,20748,21005,14690,19836,22969,23028,12477,23391,6384,1603,1707,0,114,2770,25166,30832,29601,19947,11811,14836,26967,26354,24377,29641,29614,20267,8461,2123,485,1659,5122,2528,5121,6471,5692,19620,13966,24890,32708,26587,28275,29348,27795,26444,3218,18,0,450,9489,20132,10743,5618,6827,6155,10777,1818,14757,12564,18518,26017,892,24048,4944,278,0,0,0,20,1595,13321,8830,14188,11227,15072,13927,17380,18939,26886,20123,11382,428,3022,3069,5840,13310,1533,24421,29748,29011,15446,14838,26066,23554,25807,27516,29424,33935,25141,14468,9240,6709,3911,10493,15988,16943,14238,4214,1128,10090,24389,26584,26626,29650,22056,23295,17537,4361,141,0,2228,13059,10784,14238,25034,27802,6914,15140,5422,16913,16945,8269,20950,2861,18236,7251,0,0,0,0,3620,6365,5292,14340,12698,16340,13843,8747,12963,14673,22833,27056,7229,1028,3450,11526,7263,18937,9058,8303,9775,25337,11382,21941,24902,24188,19256,29007,29353,30428,28033,24082,17310,11886,8024,13702,20827,21651,30106,30721,14399,4027,20112,25659,18311,29494,15694,17082,19602,5758,112,1140,7883,16900,9332,29679,24443,23814,9611,7041,5310,14788,13926,10100,7341,7379,2075,7274,2982,295,1575,4187,6448,1048,11640,3465,12546,19859,13388,14304,19327,16219,28417,24539,1041,3697,11970,3449,5389,18370,1267,2014,513,17300,19258,24368,25036,27830,30615,27356,28791,25749,25143,21677,9742,17991,25084,17777,28727,31319,31782,16943,9200,11511,20983,24147,11943,15460,22732,27471,9577,108,131,951,6946,9412,9177,27398,23760,24075,4786,749,11924,18418,7331,16428,13141,20996,21862,12224,24210,33575,14745,18993,8620,13302,14361,13992,3449,22834,7229,19630,18051,6303,22687,23679,4427,4903,15613,6806,7310,15420,15327,17161,10050,7506,13460,27984,29048,26663,27326,25722,22397,16903,22783,20648,15041,23164,19736,22645,21991,22119,22400,13026,21973,12958,18909,27593,21174,19067,25139,31393,7723,0,176,528,345,6122,16955,17392,9634,5384,0,16,2586,12582,7289,15403,11279,20487,21032,23651,33306,1560,11452,9057,8279,11255,8967,8673,2673,6017,24225,25057,1860,3368,9541,26609,13434,5805,15658,23169,13482,13164,10475,30399,16020,3169,25225,29547,29177,26837,28845,23308,19524,22736,17311,14931,27918,19646,25326,27706,28907,29533,29460,23466,22718,27197,30905,26921,16847,18391,25725,31550,9812,181,965,3370,2775,8843,13511,6305,1888,6784,0,0,0,2892,1052,0,0,79,22052,20556,8646,0,12037,6496,3376,14904,5617,2156,3560,11836,5268,20201,1946,9025,14758,10338,14401,18727,4925,7866,7637,9316,14111,10681,23793,13323,27937,29627,26129,25455,23449,13247,15196,15258,13121,9272,22247,18055,27380,30290,25278,28754,30321,27690,24817,22941,27068,29194,19060,17415,22101,9660,4871,4303,9892,18742,10814,12365,12686,11947,21838,19655,0,0,0,0,0,0,0,0,669,918,0,0,6960,7072,6079,11449,2102,5889,5108,21400,1645,2637,24663,20734,28991,15777,13117,14367,11282,15954,3732,21668,22061,18354,14262,19613,30915,31522,26546,23954,18685,19937,18157,14259,13895,19001,27909,22578,23427,26579,27362,28619,23000,26331,23940,33055,28048,9405,9581,11428,12123,5862,3987,4666,3145,3924,7611,10622,6812,8405,1722,779,40,0,0,0,0,0,0,0,0,0,0,2085,0,0,4638,2377,2173,27764,3059,10132,1328,254,3430,21034,31227,21181,32269,30196,28030,16358,3368,14425,21737,15284,23446,14123,29126,27510,23324,27729,33011,29423,15165,21615,9124,12345,24969,27225,29296,27639,28521,26824,22226,27680,32689,29872,24291,3196,3569,3838,1150,2759,3587,8030,5077,5817,6595,8554,8589,8440,4283,2140,0,0,0,0,0,0,0,0,0,0,0,116,0,0,936,1219,0,482,15051,20738,12210,8896,15810,18081,27586,27687,31126,30399,30150,11103,3574,29787,20863,24757,32353,25492,30914,25729,22408,30857,29163,27893,3947,3938,8007,15461,29564,28612,28861,29125,24803,22819,29733,25664,23166,27037,29171,4003,4195,4843,1272,4293,4516,6216,3746,3733,5891,7411,8215,9655,3480,0,18,0,12,0,0,12,12,25,0,877,75,0,331,104,0,101,1780,17,23000,19688,13384,1741,21131,12957,30879,31424,30425,33085,29151,952,15463,7690,17627,22977,26282,34121,25640,28381,12706,25579,29875,26166,12965,5860,24405,24428,26124,25777,26456,26332,30206,25009,27846,22109,21024,27490,14425,4207,2400,6529,4575,884,1091,1396,4159,12681,5043,9143,6697,8122,8314,1556,1230,130,5238,18,2383,1204,0,0,0,1540,24,0,137,235,1289,5742,42,3939,11877,6577,2403,0,13600,14230,21452,29165,25579,29017,18709,1213,1284,7519,28626,25629,15928,35236,8496,24536,10090,6085,22129,29920,20145,26417,24128,23641,28104,30904,23199,26268,12127,11795,30023,31945,17851,18201,10924,1974,1766,2078,173,4274,2307,3750,8861,3056,4661,7612,7920,6480,5733,6258,6651,8073,941,560,13025,15660,4913,0,0,0,0,84,0,5687,1993,314,0,12221,5970,9109,27,0,8447,22507,15014,24297,29021,28533,16554,5323,432,20568,28294,21527,14091,21871,21400,13269,28599,10669,16014,15133,37702,31361,29038,20376,28326,28694,27868,26915,25317,24140,17167,17374,22640,16599,17845,4988,1884,19695,3132,3189,2871,140,46,0,0,783,4105,7456,4361,1001,2169,4329,4432,2880,4627,3878,5671,2658,4042,77,71,476,3788,10532,17535,0,197,14632,8983,2847,0,0,11569,19783,3490,12074,23234,17655,20249,29582,18281,29850,19231,18845,35248,5094,22375,19197,20188,21238,27494,13659,24196,27870,24823,19518,28239,26869,29230,22602,17187,7959,1267,12935,17005,27591,16802,3708,587,77,168,41,0,1786,0,0,0,0,154,64,0,0,676,9421,14735,3382,339,9310,11583,1453,24108,3236,3344,4823,630,2043,9302,112,302,1001,3199,0,53,798,3049,2842,15566,10182,23866,17118,19653,15845,16098,11050,49671,10318,8422,9126,23860,16536,20631,28005,24988,25361,28102,20701,26134,22459,20672,19719,28164,13975,10497,8179,17951,28886,15864,18878,23462,1667,9854,10285,1120,0,0,0,0,0,0,0,0,0,0,0,0,0,28,9417,640,4939,2348,229,1474,9288,24952,9287,66744,11133,2767,6905,5332,7991,3940,0,11107,5486,0,3461,16217,18326,17861,12608,12346,21465,14422,14262,15572,13061,6038,5779,14435,26395,33736,30052,27267,15165,23581,18672,25645,30741,23109,15101,20066,21468,19912,13599,19154,24569,19530,17108,17986,15099,6201,5292,6846,0,307,0,0,0,0,0,0,0,595,0,0,3191,4398,1679,0,779,9483,17221,35406,22524,8455,5620,28548,20042,23762,16734,14064,6184,11200,887,4662,525,491,15110,34427,11247,11402,13119,10936,13622,12117,5137,12530,30559,13494,20462,35781,30535,15146,28676,34469,20606,18615,11040,21070,30598,20991,23481,17148,23203,24308,13630,16400,8610,14256,21913,17046,20921,6144,2621,1550,135,26,0,0,14,0,0,0,0,0,0,34603,8982,10631,3947,2184,0,12093,12647,8380,8943,3069,25937,8348,7533,7372,2335,5516,119,1611,6505,23386,22232,20389,19568,28193,18504,23126,3052,5471,8908,9283,6794,15683,17190,13886,22011,27177,30432,8035,13343,10602,17777,11282,19373,17833,17996,11862,21927,28835,28251,29483,15651,16102,1690,639,2534,14128,29754,5606,2046,3628,3556,0,0,0,0,0,0,0,0,0,0,6208,7227,7234,6089,54,22269,8166,8367,3597,1396,6528,4218,9371,21780,8454,3286,6134,7534,1654,1421,0,3371,12029,22303,23155,23977,13738,4332,4482,5201,1286,11836,12422,15089,36927,30759,15806,20636,3882,2013,4167,4734,2639,8951,12725,8010,478,15296,25239,27758,22101,16959,5327,5963,151,2414,6680,29215,2119,495,4560,11059,5790,339,351,0,0,0,0,0,0,0,37293,9985,6243,9407,15789,22960,29544,22506,24485,2907,2938,5509,11776,9735,3774,7387,4800,1801,309,0,0,0,0,0,823,5813,69,15252,3681,3793,619,2591,29805,13428,12716,4757,12735,14197,3177,3276,5129,5148,8137,4890,6520,12189,2843,4085,13065,10726,13670,15908,1626,3979,8930,14107,1131,4716,3371,45,5369,5163,1778,167,329,0,34,54,0,0,1110,17,0,1389,0,118,493,10549,26323,20846,22551,26286,6038,14099,8831,5323,12587,2929,1031,5099,7456,0,0,0,0,0,0,106,311,6064,19232,233,5230,28351,19589,3432,14340,28436,17782,8173,5542,9489,4983,9486,16497,10468,12774,16571,6160,2503,13170,14202,11108,20704,8231,3969,9617,9976,832,699,8446,8164,305,267,192,0,69,0,0,0,0,0,0,0,2678,0,0,8872,15368,5895,25751,32653,24657,19096,11817,5218,7930,17821,14716,2681,5660,6489,0,0,0,0,707,30,398,263,13436,11908,29282,3769,25743,37984,23526,15797,8155,17614,10189,10892,9501,10544,21257,20427,26521,16565,13539,14700,10680,0,8650,13365,15402,15374,13090,1594,6026,11442,12784,0,1987,8565,359,112,0,19,0,0,0,49,17,0,0,0,17287,8105,0,10022,26363,45543,27548,18421,30966,6540,25313,11115,6249,7752,6256,6733,17871,17520,10219,14141,10849,3758,4389,3566,1603,3339,14602,23143,5482,13003,10999,23374,28780,25373,21842,13320,2022,17332,23593,19414,13398,10485,19391,13667,17401,22686,6711,2318,635,22417,15072,10013,18552,31032,13876,17804,26031,0,16,0,1439,0,12,0,0,0,0,0,655,0,0,4441,12036,2614,0,15847,21083,11207,16948,32334,25857,8314,5932,19066,8082,6686,22709,10091,14483,12025,5860,11757,5638,18002,12284,11317,6388,16817,9472,12223,9638,18896,12070,7604,18022,17399,21641,16066,26677,5600,21033,19698,14489,11979,19796,8705,19630,17737,15045,27857,14674,27788,24106,39927,39099,31474,29735,34857,21909,5051,7606,849,0,72,0,0,1690,5860,39,0,190,310,3609,5879,0,0,18970,27636,16143,13488,13263,29926,34135,9592,23909,14288,2250,2355,7853,24401,21677,11676,3872,11293,14753,17397,3947,18340,20217,6326,6017,10521,9398,21736,22358,10386,11854,12237,9191,13197,11949,8348,13056,17913,13177,10563,14456,19807,16522,15708,14588,15113,47353,36008,47345,32621,29930,46636,16425,14495,13216,18080,9695,2130,782,3373,5240,8948,18966,17978,4799,0,4278,14958,15819,4392,18692,19153,11357,23255,11002,15226,9718,2248,25396,11460,17332,7774,5736,13477,21030,37645,31578,20034,4964,9668,12913,18429,11908,24690,17194,5748,6573,2994,28212,16067,9386,18687,15247,7139,16553,13697,22122,17138,5136,12339,27422,29129,31525,31814,30526,21763,15361,28509,37384,43134,23936,41571,19376,18308,20414,11979,18815,23204,17154,20550,17216,22257,20745,20684,24467,24000,23649,15333,18620,16572,24193,11101,16726,15449,10396,21200,9329,6096,42,15536,31676,11580,13226,9705,14071,20765,19165,32119,31352,27446,17964,9567,23857,20963,29108,31511,13633,7139,1386,14689,8920,11575,11225,5093,5722,16392,9969,17613,22610,9968,14486,4451,14384,28155,30614,24217,11097,9100,18841,30453,37605,24602,33602,30396,18135,18177,11637,21880,20170,23679,16778,14574,13421,18152,25922,24748,24281,27172,24127,21471,15803,25571,17931,22741,38362,26643,29667,21815,18540,7411,21032,20313,6694,7694,12675,12412,17122,34866,25190,33973,30044,10966,28250,30581,28410,26208,24777,25348,9384,24170,1300,26238,65853,4431,46,21972,23041,5874,10639,13131,15503,3030,6034,14244,20276,22542,13304,2358,2824,8028,18989,29766,25551,19354,16559,18437,9016,16984,19962,24631,23545,29267,15620,11942,25383,18946,21910,18414,19230,23598,23550,28734,26288,27151,19102,21507,36540,30946,11674,25653,37743,5732,854,31807,38217,13734,10223,14610,7972,31258,31114,31717,22210,9930,23681,33251,37178,28151,32133,24943,5290,8120,8402,1810,10725,1339,9959,9206,21257,986,25984,23881,28247,27604,4395,14450,27913,31414,21766,5240,5138,22584,26480,26321,25317,14036,17526,20519,13649,9533,6937,8655,21859,15737,21487,29730,31013,22170,26646,26491,22712,28606,19740,27337,30053,22604,14258,19335,39076,23542,29866,9493,18962,8680,10847,1675,11051,9274,7454,6785,11069,30658,26326,33818,28709,22828,26625,20788,20543,23090,24632,20796,9952,49929,24002,17308,26711,17065,24880,25780,16973,3143,10562,30336,23451,23278,14263,7553,25494,23511,25421,7955,22987,25196,24838,23182,10888,14843,12071,20751,18820,15123,10001,3670,12610,19861,17647,23228,20493,28455,19856,23078,26155,25059,30097,21878,19609,23389,16713,25542,27123,18265,31552,12123,18743,9911,9636,15205,7669,13406,8929,11140,34659,33630,21640,21052,31789,28099,28687,24675,25750,22483,23183,21009,13673,18357,20647,19848,29939,30370,35435,26441,26670,25391,20222,26080,17639,22556,19517,8179,17186,22379,14005,20447,23950,24827,21610,21869,25940,23193,20286,19087,17591,23110,20719,10624,5095,9625,13167,15909,21429,17221,22394,21082,24262,23203,25206,10738,18099,24258,12185,18041],"zipf":[2582231,2541444,984515,692863,627655,606535,543306,496635,350709,341195,333786,332471,297141,285343,283852,258800,257503,242728,240725,240322,195436,195272,189689,188405,176054,159265,159256,157833,157719,155750,150754,148075,133668,126557,121962,119608,107473,105543,96490,91471,90990,89296,83281,82754,80711,78743,78698,76072,72450,68715,68564,68066,68013,67129,64254,63617,61906,61360,61341,61007,61007,59634,57961,54492,54323,53611,53330,53228,51788,50299,50033,48304,48219,48180,47181,46607,45905,44962,44335,42962,41762,39886,39811,39803,38844,38230,38224,37411,37316,36914,36764,33957,33837,32435,31792,31504,31095,30660,30517,29993,29748,29560,29442,29194,29184,28592,28589,28231,28060,27584,27289,26937,26517,26515,26482,26089,25809,25607,25003,25001,25000,24945,24868,24427,23930,23857,23754,23403,23158,23109,22964,22964,22727,22653,22172,22152,22051,21315,21234,21179,21048,20828,20737,20631,20360,19869,19805,19201,19176,19096,19036,18859,18710,18192,18186,18064,17910,17730,17565,17493,17363,17239,17212,17116,17079,17073,17004,16896,16824,16809,16656,16639,16499,16486,16422,16356,16251,16248,16186,16166,16051,15918,15918,15885,15854,15854,15838,15833,15764,15672,15651,15574,15375,15187,15090,14974,14925,14866,14782,14765,14749,14687,14563,14539,14484,14470,14420,14414,14402,14379,14352,14326,14156,14148,14035,13985,13962,13921,13896,13742,13704,13699,13646,13639,13490,13378,13354,13334,13324,13305,13304,13186,13092,13090,13041,12977,12930,12924,12877,12736,12598,12593,12558,12545,12543,12505,12493,12436,12395,12371,12348,12307,12236,12173,12168,12165,12122,12114,12114,12107,12092,12045,12044,11999,11987,11897,11838,11829,11821,11769,11737,11582,11565,11559,11537,11495,11495,11482,11389,11293,11255,11208,11132,11117,11115,11113,11086,11064,11061,11048,11044,11041,10975,10939,10939,10860,10830,10785,10766,10734,10724,10709,10656,10607,10602,10564,10558,10533,10530,10527,10501,10501,10498,10494,10398,10388,10354,10298,10297,10284,10279,10271,10262,10254,10227,10176,10166,10150,10128,10108,10099,10098,10052,9989,9967,9949,9908,9905,9874,9843,9834,9830,9811,9798,9751,9739,9738,9727,9725,9716,9659,9644,9638,9627,9624,9603,9601,9502,9490,9486,9441,9420,9339,9337,9321,9315,9305,9300,9292,9283,9278,9266,9210,9204,9179,9173,9167,9142,9126,9049,9041,9039,9011,9002,8985,8983,8973,8969,8964,8956,8946,8936,8936,8933,8930,8920,8913,8912,8888,8882],"box":[[25,74517],[50,42126],[100,15741],[200,4715],[400,1325],[800,361],[1600,101],[3200,27]],"count":[20,18,13,1,13,0,1,18,1,0,0,0,0,0,0,0,1,0,0,0,1,0,32,20,35,34,33,20,56,41,67,19,13,7,27,42,39,20,59,38,24,10,1,8,3,0,9,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,6,4,0,15,0,0,2,1,0,6,18,12,12,2,2,0,6,8,0,0,1,3,0,0,0,0,0,0,0,0,0,0,20,20,36,32,27,51,63,59,54,57,53,11,25,39,49,31,35,59,33,24,3,0,0,0,3,1,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,29,15,4,1,1,0,5,3,22,15,10,8,1,0,7,5,0,0,0,0,0,0,0,0,0,0,0,1,4,0,11,44,40,51,42,66,36,69,40,73,37,9,13,41,56,50,40,61,14,17,17,5,0,0,11,1,0,0,3,4,0,5,0,0,1,0,1,0,3,1,0,0,22,4,1,0,0,0,0,0,1,2,23,16,2,0,12,7,0,0,0,0,0,0,0,8,1,0,0,0,8,1,17,28,49,69,55,67,58,51,64,57,83,70,11,25,52,32,46,60,14,16,22,17,27,19,0,7,0,1,9,1,1,12,1,1,0,9,3,0,0,1,0,0,0,0,0,0,1,0,1,0,0,4,9,11,2,4,17,8,0,0,0,0,0,0,1,0,0,0,0,8,13,3,18,44,45,60,43,54,41,73,56,53,67,62,20,17,30,34,26,36,11,18,39,31,29,21,7,31,20,3,5,0,0,0,0,0,0,1,2,0,3,1,3,4,0,0,0,1,0,0,2,0,1,6,4,5,24,8,10,0,0,0,0,0,0,0,0,0,2,42,16,12,18,8,16,41,59,69,48,43,64,73,59,60,26,29,14,14,23,30,10,18,14,35,54,32,20,27,51,43,3,4,1,0,0,0,8,0,0,9,2,1,0,2,0,1,6,0,0,0,0,0,0,0,3,10,17,20,11,5,16,3,0,0,0,0,0,0,0,0,2,50,19,21,12,21,17,39,39,61,43,44,54,62,67,60,13,11,30,40,31,13,14,10,22,38,47,49,41,52,41,40,1,23,0,2,0,0,12,0,1,0,2,16,16,6,1,1,2,0,0,0,3,1,4,0,1,5,15,22,12,19,15,4,0,0,2,14,1,1,0,0,0,47,15,18,14,9,15,34,61,50,40,37,34,63,47,55,7,16,69,76,67,39,13,7,48,61,57,66,46,35,17,41,12,3,1,0,10,14,0,0,9,4,0,5,22,9,5,0,0,0,0,0,0,2,1,0,4,3,0,1,2,5,10,0,2,0,0,10,14,11,0,0,1,30,22,15,16,2,11,19,36,26,29,71,50,63,59,58,23,45,54,37,29,38,21,13,17,35,25,54,55,42,50,33,24,50,22,0,9,13,0,0,0,45,17,3,4,4,9,0,0,0,0,2,0,0,1,0,7,49,1,0,3,1,1,1,0,1,20,5,20,9,12,19,13,69,10,14,15,17,14,20,32,32,56,64,48,59,58,40,31,56,16,56,17,23,22,9,36,71,17,19,46,38,44,53,21,2,2,0,11,17,31,4,0,9,43,10,8,11,3,0,0,0,0,0,0,2,2,0,16,26,1,7,3,23,7,15,6,12,32,8,19,14,13,29,12,22,22,6,13,13,8,21,39,23,56,72,36,61,55,47,14,46,41,55,43,24,11,23,54,62,72,26,17,68,61,40,1,0,12,16,27,33,20,0,0,18,33,18,10,19,65,57,0,0,0,0,0,0,3,0,3,14,0,4,11,12,4,3,6,10,4,13,9,17,6,12,16,33,23,25,24,18,15,17,42,31,52,57,30,66,52,75,13,50,65,46,71,58,12,19,67,63,76,62,19,35,68,0,0,0,49,29,18,17,0,2,1,8,8,10,16,16,53,60,0,0,0,0,24,17,14,0,2,0,1,8,10,19,7,7,0,13,7,8,17,3,0,3,19,30,41,18,27,12,15,16,35,18,26,13,2,38,41,33,14,34,51,72,79,54,14,42,87,80,68,76,23,34,53,0,0,3,16,4,15,21,4,13,16,24,37,45,14,20,44,0,0,0,0,1,12,57,0,20,7,1,5,33,11,11,8,3,2,9,16,5,6,1,1,1,17,26,20,13,18,16,16,32,35,19,23,14,8,3,0,2,20,44,55,65,64,45,37,84,80,77,58,73,35,28,26,0,0,0,11,26,19,38,45,21,28,40,45,39,23,37,34,0,0,0,0,18,26,70,9,56,17,23,22,28,13,14,10,10,2,11,8,7,4,2,0,1,9,14,19,18,16,17,17,47,51,36,16,21,7,5,0,2,5,48,52,58,51,30,26,49,72,65,65,85,52,31,22,4,9,32,26,51,65,32,23,30,32,46,38,54,42,20,54,34,1,0,5,31,46,78,51,40,20,9,11,6,11,13,7,3,12,17,4,0,0,0,1,7,15,9,17,21,17,21,20,34,69,57,24,5,3,7,13,14,3,39,52,57,43,41,69,50,63,63,66,84,82,55,66,59,29,104,160,161,123,22,2,14,44,38,35,64,25,29,37,45,2,0,24,51,85,48,51,75,14,14,12,8,15,9,12,11,24,25,0,0,0,0,8,24,16,19,19,27,16,10,28,33,56,75,15,2,4,11,14,12,8,17,18,57,34,45,64,58,39,56,81,86,74,72,134,104,27,146,137,102,83,66,42,9,31,40,39,42,22,28,51,54,1,8,25,61,42,74,49,55,14,16,7,4,12,9,16,18,6,11,4,5,6,10,11,6,13,6,35,18,15,23,21,37,77,73,5,11,16,10,11,18,5,7,6,27,35,66,62,76,57,58,72,72,58,70,54,48,77,144,96,104,65,36,20,19,45,44,59,25,34,48,22,1,2,10,20,69,48,70,62,53,7,3,18,22,61,110,76,26,30,29,22,12,13,25,16,23,17,20,11,11,7,21,22,19,49,62,10,11,23,18,9,12,21,13,4,15,27,61,77,78,76,67,66,40,59,65,46,44,57,90,70,70,57,43,54,33,36,60,73,38,42,57,50,0,3,5,4,49,54,56,43,40,0,1,4,24,46,79,73,20,34,40,22,8,21,24,10,10,13,9,3,12,21,16,3,3,11,15,10,6,25,33,10,15,14,24,3,8,39,72,94,86,97,61,47,55,58,48,63,41,58,62,65,78,74,77,64,62,78,74,42,51,50,49,46,3,6,17,23,34,29,22,20,21,0,0,0,7,2,0,0,1,50,46,23,0,14,12,8,13,15,12,8,16,11,5,7,17,27,12,12,18,11,17,11,15,18,13,14,14,54,52,77,85,74,59,62,53,50,50,48,30,52,65,55,64,80,62,74,58,70,74,36,54,57,60,44,19,13,18,20,19,20,48,52,64,0,0,0,0,0,0,0,0,4,3,0,0,5,5,8,11,7,4,8,11,8,14,10,55,59,41,37,22,27,17,6,17,27,18,25,13,56,59,78,69,63,92,55,66,59,60,79,58,60,66,58,75,52,72,68,101,76,38,15,23,40,26,22,13,20,38,61,47,59,60,16,6,1,0,0,0,0,0,0,0,0,0,0,17,0,0,15,4,8,23,8,17,6,5,9,17,79,52,103,99,82,36,9,26,28,35,53,29,65,68,66,84,110,97,65,92,62,63,57,72,74,68,71,69,52,55,90,78,76,24,24,25,11,18,30,67,63,53,65,63,70,77,32,11,0,0,0,0,0,0,0,0,0,0,0,2,0,0,5,4,0,3,15,20,22,18,36,52,82,75,97,97,91,29,12,80,53,57,65,48,60,59,53,88,103,101,27,28,37,87,83,72,59,63,62,56,66,75,69,75,72,24,22,9,12,16,20,30,35,33,63,55,70,80,31,0,1,0,1,0,0,1,1,1,0,7,3,0,1,3,0,3,9,1,13,20,12,9,47,31,91,103,94,97,77,6,3,20,44,47,50,45,33,85,15,62,100,84,49,30,80,75,73,56,57,56,63,49,59,52,65,73,51,31,17,10,11,10,9,6,18,11,32,76,56,61,67,17,17,4,23,1,12,3,0,0,0,6,1,0,1,3,5,10,1,10,19,13,13,0,32,25,54,102,69,86,45,4,7,17,69,72,15,48,18,33,16,10,53,86,38,95,75,70,86,74,49,52,48,36,67,66,42,40,35,5,3,14,5,10,4,9,17,9,13,68,63,62,53,61,22,17,8,3,28,26,19,0,0,0,0,2,0,40,10,5,0,6,7,14,1,0,17,47,25,53,72,89,43,19,1,56,79,29,23,16,16,16,23,14,55,55,93,102,88,58,78,73,92,87,68,50,43,49,53,36,38,6,3,11,10,6,5,3,1,0,0,6,44,70,43,11,9,22,27,7,19,13,13,8,7,1,1,10,20,17,9,0,2,8,11,5,0,0,24,25,8,13,55,57,59,97,62,92,35,13,11,10,16,21,24,48,66,31,73,76,50,23,72,80,84,69,49,22,13,24,31,46,26,8,3,1,3,1,0,3,0,0,0,0,2,2,0,0,5,10,16,10,6,24,20,14,13,8,17,21,5,7,13,1,2,15,7,0,1,1,6,9,30,13,26,14,17,44,35,25,13,27,19,13,51,63,46,65,101,78,63,57,58,36,63,52,79,36,27,51,77,67,31,27,39,8,10,9,8,0,0,0,0,0,0,0,0,0,0,0,0,0,1,4,7,23,12,4,8,14,12,9,11,16,11,17,35,22,20,0,5,6,0,15,22,11,20,18,24,29,17,12,4,25,22,17,40,53,67,99,105,37,37,32,77,84,61,31,51,63,53,41,81,71,38,27,20,39,5,9,8,0,2,0,0,0,0,0,0,0,3,0,0,1,1,4,0,2,6,6,11,32,11,10,9,17,20,21,9,36,28,7,17,5,4,16,20,5,12,27,22,29,25,10,16,19,17,23,46,82,60,198,199,116,44,20,62,73,56,44,38,59,62,27,24,23,40,27,33,50,24,4,2,3,2,0,0,1,0,0,0,0,0,0,11,11,13,3,5,0,11,15,9,22,9,10,6,9,3,11,23,2,9,33,96,91,93,92,20,12,13,10,15,18,18,22,15,24,26,23,22,37,25,89,92,59,15,31,23,38,31,38,70,72,68,33,30,5,4,8,38,58,12,6,6,13,0,0,0,0,0,0,0,0,0,0,22,13,14,6,3,18,16,13,7,3,11,10,15,14,16,21,16,6,5,7,0,11,50,90,78,49,30,9,24,14,6,5,33,24,26,33,26,34,37,25,38,42,9,42,33,21,5,37,60,74,58,49,23,15,3,7,16,49,7,2,7,19,7,4,4,0,0,0,0,0,0,0,16,30,20,6,15,25,7,20,7,3,13,18,19,19,32,56,19,6,3,0,0,0,0,0,3,19,1,17,13,9,6,17,51,15,19,19,31,40,38,43,41,54,46,41,33,15,5,15,22,32,29,31,7,9,15,24,6,6,14,1,25,12,5,2,6,0,1,1,0,0,18,1,0,5,0,4,3,19,14,18,9,17,15,27,56,17,8,14,6,4,11,0,0,0,0,0,0,1,3,23,27,3,9,31,20,11,10,31,41,59,47,87,45,80,61,67,53,17,13,2,28,27,31,23,12,10,21,15,6,2,12,13,5,4,2,0,5,0,0,0,0,0,0,0,14,0,0,10,11,17,32,20,33,21,13,15,42,20,26,3,15,25,0,0,0,0,3,1,4,6,14,15,13,14,31,22,69,39,19,18,19,29,75,54,85,55,86,65,80,29,15,0,12,25,25,26,17,10,14,38,24,0,4,12,5,1,0,1,0,0,0,2,1,0,0,0,82,24,0,7,7,23,22,12,15,9,11,10,9,17,10,5,17,15,19,11,14,15,8,16,6,12,22,28,11,36,25,34,116,93,59,28,9,27,37,58,32,38,34,29,65,66,16,5,2,19,30,19,10,15,26,26,34,0,1,0,6,0,1,0,0,0,0,0,6,0,0,38,73,5,0,11,30,12,19,19,14,17,12,6,18,12,19,8,20,10,9,16,19,28,22,21,15,13,13,13,28,66,50,21,43,44,45,18,63,9,21,47,27,40,51,25,60,62,40,33,19,18,13,17,18,17,18,29,24,13,35,7,0,2,0,0,14,41,1,0,1,2,29,46,0,0,23,19,23,17,8,22,20,13,18,19,3,4,28,51,47,17,8,12,14,24,20,24,59,15,5,10,27,55,66,15,25,25,12,22,26,19,22,36,22,27,42,37,49,43,42,11,13,18,16,19,12,17,34,33,48,87,60,11,4,11,22,56,61,64,32,0,46,58,91,24,118,64,19,17,22,32,15,13,5,7,8,5,13,35,56,92,67,38,15,26,25,15,24,62,44,6,14,7,34,21,19,15,18,18,37,24,63,55,11,25,71,84,104,98,75,63,37,27,20,14,17,18,29,99,95,39,42,94,76,50,61,60,70,76,62,67,93,49,65,40,62,38,66,96,29,19,21,20,1,12,12,13,21,24,16,47,52,97,69,51,21,19,44,79,100,105,26,8,9,21,10,10,8,14,6,22,12,24,37,12,19,19,39,75,98,83,28,23,31,35,36,26,21,31,51,68,51,86,90,100,72,43,41,55,49,53,63,64,52,53,40,53,43,40,19,20,20,21,23,28,7,17,17,13,18,14,32,54,63,116,57,23,80,67,83,103,95,81,16,8,5,7,16,19,2,12,23,15,10,27,29,12,19,41,59,65,39,19,6,15,34,40,49,34,34,74,45,65,66,101,90,82,50,32,65,38,42,39,40,51,58,55,48,51,42,54,21,20,24,17,22,15,5,15,18,19,22,16,12,72,74,96,71,19,68,77,79,86,100,79,21,10,16,7,3,9,20,23,30,4,16,47,92,62,8,43,87,99,53,15,14,49,61,60,52,29,20,38,38,47,34,32,49,47,64,63,68,56,50,61,56,54,52,49,42,51,29,55,15,10,14,28,25,7,14,20,15,20,21,11,18,72,90,161,109,67,51,59,47,62,74,76,15,10,13,30,65,35,60,58,14,14,25,79,88,56,33,19,76,60,63,32,59,52,55,32,15,19,15,18,34,56,43,26,36,57,46,38,34,30,27,34,61,44,59,52,43,49,42,52,11,12,11,19,13,20,6,16,9,13,13,21,68,101,51,73,130,70,92,87,75,77,73,69,36,36,42,36,63,68,65,50,47,37,46,72,34,72,56,17,46,52,36,57,81,46,41,33,35,48,32,44,32,63,43,69,21,50,58,28,23,21,35,30,52,47,56,26,38,53,31,40],"pts":[[0.329,0.6109],[0.5163,0.7589],[0.109,0.0028],[0.6474,0.1204],[0.5612,0.6855],[0.5163,0.5285],[0.6921,0.6845],[0.6018,0.4235],[0.5823,0.5923],[0.6427,0.6468],[0.9113,0.8322],[0.5203,0.9818],[0.8643,0.9109],[0.7791,0.485],[0.6435,0.5979],[0.5708,0.8146],[0.8045,0.3425],[0.5131,0.5029],[0.9856,0.4652],[0.3751,0.2544],[0.8733,0.5037],[0.6405,0.2728],[0.58,0.2186],[0.1787,0.9222],[0.4366,0.6143],[0.5304,0.0867],[0.3577,0.9904],[0.792,0.6587],[0.3867,0.512],[0.9614,0.5173],[0.824,0.9265],[0.566,0.2644],[0.8115,0.408],[0.7988,0.9064],[0.0895,0.623],[0.4752,0.0855],[0.6326,0.4712],[0.4728,0.0818],[0.2505,0.3538],[0.0667,0.126],[0.783,0.523],[0.8849,0.5527],[0.5427,0.1536],[0.612,0.2472],[0.3906,0.5069],[0.8827,0.2573],[0.3934,0.9888],[0.6924,0.1963],[0.599,0.6162],[0.9141,0.4997],[0.0957,0.2922],[0.6132,0.4481],[0.794,0.5419],[0.8548,0.885],[0.6119,0.8906],[0.4579,0.9809],[0.8548,0.3504],[0.0792,0.4134],[0.9583,0.3374],[0.8077,0.2318],[0.2554,0.923],[0.0896,0.433],[0.7477,0.4231],[0.5053,0.0523],[0.5623,0.737],[0.3309,0.8962],[0.8514,0.4524],[0.4282,0.9481],[0.0255,0.1535],[0.9584,0.5288],[0.4283,0.2481],[0.9287,0.4832],[0.1271,0.8716],[0.0238,0.246],[0.7168,0.5753],[0.3757,0.0429],[0.3154,0.8402],[0.9711,0.3283],[0.1555,0.7689],[0.1077,0.9492],[0.9399,0.5341],[0.9852,0.8535],[0.3558,0.1043],[0.4762,0.1619],[0.3089,0.9708],[0.7684,0.4679],[0.9605,0.3366],[0.3579,0.5861],[0.5372,0.4502],[0.5546,0.7192],[0.9801,0.5365],[0.5393,0.848],[0.5358,0.6708],[0.3652,0.2564],[0.9994,0.2798],[0.1445,0.7666],[0.5758,0.8965],[0.5139,0.7547],[0.4808,0.181],[0.7104,0.7104],[0.6473,0.4865],[0.7168,0.9028],[0.9466,0.5583],[0.4126,0.0343],[0.4058,0.5996],[0.6181,0.2366],[0.2782,0.6966],[0.6197,0.1569],[0.4745,0.8807],[0.4643,0.2096],[0.7341,0.338],[0.3289,0.1472],[0.7175,0.7193],[0.7224,0.9989],[0.7421,0.6207],[0.7558,0.5607],[0.7498,0.8804],[0.6713,0.657],[0.3711,0.1148],[0.3806,0.0579],[0.6108,0.5885],[0.602,0.0871],[0.8733,0.3719],[0.6844,0.8944],[0.3859,0.2444],[0.2504,0.8266],[0.5997,0.5707],[0.5395,0.0167],[0.7833,0.6209],[0.3424,0.2936],[0.669,0.6941],[0.4216,0.8405],[0.443,0.5081],[0.7628,0.4458],[0.4777,0.2551],[0.9671,0.9714],[0.514,0.9989],[0.5506,0.4881],[0.3613,0.5413],[0.7329,0.1685]],"crank":[124,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,199,191,191,0,8,8,81,81,8,0,0,151,151,40,0,31,31,31,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,20,20,0,8,8,8,8,8,8,0,151,40,40,40,31,31,31,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,242,94,20,20,20,8,8,8,8,8,8,8,0,40,40,40,31,31,31,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,0,0,0,0,0,0,0,0,0,0,0,0,0,0,242,94,20,20,20,44,8,8,8,8,8,8,8,0,0,40,31,31,0,0,144,144,130,130,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,152,150,20,20,20,44,11,8,8,8,8,8,8,0,0,0,0,31,0,115,115,115,130,130,91,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,160,20,20,20,62,11,11,8,8,8,8,0,0,0,0,0,0,0,17,17,17,87,87,91,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,218,20,20,20,169,11,11,11,8,8,49,49,82,82,0,0,0,17,17,17,17,17,87,84,84,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,218,218,123,20,20,30,11,11,11,11,0,49,49,49,77,77,0,0,17,17,17,17,17,87,21,84,84,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,214,0,0,0,0,0,0,123,0,30,30,11,11,11,97,45,45,45,9,9,77,0,0,17,17,17,17,17,17,21,21,84,0,0,0,0,0,0,0,0,0,0,0,0,57,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,214,214,0,0,0,0,178,247,247,0,30,30,11,11,19,19,45,45,9,9,9,77,0,0,2,2,2,0,17,17,21,21,21,0,0,0,0,215,215,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,214,214,0,0,0,0,0,247,247,30,30,30,11,19,19,19,45,45,9,9,9,9,0,2,2,2,2,2,21,21,21,21,0,0,220,220,215,215,215,0,0,0,0,0,230,0,177,177,0,0,0,0,0,0,0,0,0,0,0,0,113,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,129,0,0,30,19,19,19,19,0,45,9,9,9,9,0,2,2,2,2,2,2,21,21,0,0,0,220,220,0,0,0,0,0,0,61,0,0,0,0,177,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,225,0,0,0,0,129,128,128,0,0,0,111,19,19,0,9,9,9,9,9,9,2,2,2,2,2,2,21,21,0,0,0,0,0,0,0,0,0,0,61,61,136,0,0,245,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,207,0,0,0,0,0,0,0,0,0,0,0,225,0,0,0,0,14,14,128,0,0,0,0,0,0,0,9,9,47,9,9,2,2,2,2,2,2,2,21,21,0,0,0,0,0,0,0,0,0,0,61,33,33,222,222,85,0,0,0,0,18,18,18,18,0,0,0,0,0,0,0,174,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,14,14,14,0,0,0,0,0,0,0,90,66,47,9,9,2,2,2,2,2,2,2,0,0,0,1,1,1,1,1,0,0,0,79,79,33,33,33,222,85,85,0,0,18,18,18,18,18,56,0,0,0,251,0,0,140,0,0,205,0,0,0,0,0,0,0,0,0,0,0,0,0,14,14,14,0,0,0,0,0,0,0,90,66,66,47,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,0,110,79,33,33,33,226,85,85,0,0,18,18,18,18,56,56,0,0,0,0,0,0,0,0,205,205,0,0,0,0,0,0,0,0,0,0,0,0,0,14,14,14,0,0,0,0,0,156,0,90,66,66,164,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,0,0,6,193,33,33,118,85,85,0,0,80,80,18,18,18,18,0,0,0,0,95,0,138,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,14,14,14,0,0,0,0,0,0,0,0,0,0,2,2,2,2,2,2,2,2,2,2,2,67,1,1,1,1,1,1,1,185,6,6,193,0,107,107,34,85,0,0,80,80,18,18,18,18,0,0,0,0,95,95,138,179,179,96,96,117,0,0,0,0,0,0,0,238,0,231,0,0,14,14,0,0,0,0,0,0,0,0,0,0,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,185,6,6,6,6,107,34,34,0,0,0,0,80,18,18,18,18,0,0,0,0,95,95,138,179,96,73,73,0,0,0,0,0,0,0,0,0,0,0,0,0,14,14,0,0,0,0,0,0,0,0,186,0,2,2,2,2,2,2,2,2,2,2,89,1,1,1,1,1,1,1,1,6,6,6,6,6,34,34,34,0,0,0,0,0,0,18,18,71,0,0,0,0,0,0,0,0,73,73,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,4,0,0,0,0,0,0,0,0,158,0,2,2,2,2,2,2,2,2,2,2,74,88,1,1,1,1,1,1,1,6,6,6,6,34,34,34,34,0,0,0,0,0,121,71,71,71,0,0,0,0,0,0,0,0,73,73,0,0,0,0,0,0,0,0,0,154,0,0,134,4,4,4,4,4,0,0,0,0,0,0,27,0,2,2,2,2,2,2,2,2,2,54,74,1,1,1,1,1,1,1,1,6,6,6,34,34,34,34,34,0,24,24,24,24,24,121,71,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,4,4,4,4,4,4,0,53,114,27,27,2,2,2,2,2,2,2,2,54,54,1,1,1,1,1,1,1,1,1,6,6,6,6,0,0,0,0,24,24,24,24,24,24,24,24,121,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,86,86,83,4,4,4,4,4,4,53,53,53,27,27,27,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,6,6,6,6,6,0,0,0,0,0,24,24,24,24,24,24,24,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,170,180,0,0,86,83,4,4,4,4,4,4,221,53,29,27,27,27,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,6,6,6,0,0,0,0,0,0,0,0,24,24,24,24,24,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,157,103,4,4,4,4,4,0,0,53,29,29,0,184,2,2,0,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,6,0,0,0,0,0,0,0,0,0,0,0,24,24,24,24,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,103,103,4,4,4,4,4,43,29,29,29,29,0,203,0,0,211,23,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,70,0,0,0,0,0,0,0,0,0,0,0,24,24,24,24,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,216,0,0,0,0,0,0,0,0,0,0,0,4,4,4,43,29,29,29,0,0,0,0,0,0,23,23,23,1,1,1,1,1,1,1,1,1,1,0,1,1,70,70,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,153,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,43,43,29,29,75,0,104,0,98,12,12,12,23,23,23,1,1,1,1,1,1,1,13,35,35,35,0,70,70,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,58,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,201,0,0,0,12,12,12,12,12,12,23,1,1,1,1,1,1,13,13,13,35,35,35,0,0,37,37,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,195,106,0,0,0,0,0,0,0,0,0,0,25,25,0,25,0,0,0,0,0,0,0,0,0,0,112,0,0,12,12,12,12,12,12,12,1,1,1,1,52,13,13,13,13,35,35,35,0,37,37,37,0,0,0,0,0,0,0,0,0,0,0,0,0,148,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,25,25,25,25,25,25,0,0,0,0,0,0,0,0,182,182,0,12,12,12,12,12,12,0,0,0,1,1,13,13,13,13,13,237,0,0,0,37,37,37,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,210,0,0,0,0,0,0,0,0,246,0,0,0,0,0,0,25,25,25,25,25,0,0,0,0,0,0,159,159,0,0,217,217,0,0,12,12,0,0,0,0,0,13,13,13,13,13,0,0,0,0,0,37,37,0,0,0,0,0,0,0,0,0,0,0,0,0,181,0,0,0,0,0,198,0,167,0,0,0,0,0,246,246,0,0,0,0,0,0,0,0,0,25,0,0,0,0,0,159,159,159,0,0,133,133,0,0,16,16,16,16,16,0,0,0,0,13,13,13,0,0,0,0,0,37,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,246,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,28,0,0,0,133,133,16,16,16,16,16,16,16,0,0,0,0,0,0,0,0,0,0,249,249,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,147,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,125,0,165,0,28,28,0,0,0,16,16,16,16,16,16,16,16,16,0,0,0,0,0,0,0,0,0,249,249,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,143,143,0,0,126,122,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,219,165,28,28,28,28,0,0,16,16,68,16,208,0,16,16,16,16,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,227,227,0,0,0,0,0,0,145,0,0,171,0,0,0,0,0,0,0,0,0,0,0,0,7,0,0,0,51,51,51,0,28,28,28,0,93,93,68,68,208,208,0,0,16,16,16,0,0,0,223,0,0,0,0,0,0,135,135,135,0,0,0,0,42,42,0,0,0,0,101,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,3,3,3,0,0,0,0,0,7,7,0,0,0,51,51,51,0,0,0,0,0,93,93,0,68,10,10,10,10,10,10,10,10,248,0,223,0,0,5,5,5,175,5,5,0,5,5,5,5,5,42,42,0,69,69,101,235,59,59,0,0,0,0,0,0,0,0,0,0,3,3,3,3,3,3,0,0,0,0,7,7,7,0,0,0,155,155,0,0,0,0,0,0,137,137,0,10,10,10,10,10,10,10,10,0,183,183,0,0,5,5,5,5,5,5,5,5,5,5,5,5,5,5,42,42,69,69,101,235,59,59,0,0,0,0,0,0,109,0,0,0,3,3,3,3,3,3,7,7,7,7,7,7,7,0,0,0,0,0,0,0,0,0,0,0,137,0,0,0,10,10,10,10,10,0,0,233,22,22,244,63,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,42,69,69,65,65,0,0,0,0,0,0,146,0,0,0,0,0,3,3,3,3,3,3,7,7,7,7,7,7,7,132,0,197,60,0,0,212,176,0,0,39,39,46,0,15,15,10,10,0,0,0,22,22,22,22,63,63,63,119,5,5,5,5,5,32,32,32,32,32,99,5,5,50,50,108,65,65,0,0,0,0,0,0,0,0,192,0,0,0,3,3,3,3,3,0,7,7,7,7,7,7,0,0,0,0,0,0,26,26,0,0,0,39,39,39,0,15,15,15,15,0,0,22,22,22,22,22,63,63,63,119,5,5,5,5,32,32,32,32,32,32,36,36,36,41,50,92,65,65,250,0,0,0,0,0,0,0,0,0,0,0,3,3,3,3,3,3,3,3,3,3,7,7,7,76,209,64,64,26,26,26,0,0,39,39,39,46,46,15,15,15,15,15,48,22,22,22,22,22,0,0,239,131,131,243,78,78,32,32,0,0,187,36,36,36,41,41,41,92,92,142,0,0,0,0,0,0,0,0,0,0,0,3,3,3,3,3,3,3,3,3,3,3,3,72,0,0,0,64,26,26,26,26,188,188,55,55,46,46,46,15,15,15,15,15,15,22,22,22,0,0,116,116,116,131,131,0,0,141,141,202,0,0,0,36,36,36,41,41,196,0,142,142]};   /* the real city (tools/data/ankara.json) or null */
const CITY2 = {"name":"İzmir","source":"Microsoft Global ML Building Footprints","licence":"ODbL 1.0","release":"global-buildings.geojsonl","km":[19.184,11.942],"nx":72,"ny":45,"n":111157,"cca_m":25,"clusters":7101,"area":[0,891,142,0,604,28,0,17,19500,20531,8850,1576,2254,0,0,0,0,44,0,45,2794,20638,19523,18625,15035,16122,26336,23595,29835,24816,24037,34161,34046,44701,24559,33008,13416,29837,8394,3092,20453,12559,16610,21331,33043,32340,28835,33345,23427,19097,16032,16142,13489,3241,14,0,0,0,310,1933,0,0,77,2922,0,0,0,15009,4006,1370,0,0,834,0,0,0,0,0,0,17691,24636,20515,10379,477,0,1119,1044,0,809,263,361,137,11763,22231,18175,18417,12821,16426,31083,24495,19086,24036,28642,39869,40468,37570,27901,32181,23824,31899,16365,466,28079,3903,5865,13880,25146,20220,27249,20007,8755,13125,34984,25645,23268,4813,0,50,0,0,0,0,116,0,60,99,125,28,0,11579,314,0,0,0,11594,6403,2825,6844,2200,41,3533,33258,34098,38660,15974,4882,4572,11769,4934,14363,10093,9649,150,2706,30403,13530,16790,16742,8966,14972,17727,32301,32225,42169,36403,34204,37791,33235,28174,34903,30137,30674,14346,2753,26012,15014,19971,28028,12736,13818,24022,22551,25621,17495,24072,18679,24330,7835,66,0,0,0,0,0,733,270,0,22,0,0,21,7955,0,0,0,0,9926,9056,11677,7700,19866,16854,31614,36057,45312,27004,5522,253,4855,11771,14429,25899,21694,1583,17497,28475,27884,17345,9965,12220,7598,23861,32044,36358,37598,32387,40383,31617,40863,27283,28698,22381,23743,22924,26253,12560,34225,27049,22064,26627,26995,24914,20324,25770,33627,25880,27446,25806,2556,4298,4936,0,0,0,0,0,15,0,0,0,42,46,0,10864,183,0,0,0,4614,5747,7571,24404,31818,26460,32907,34784,38839,34676,9233,13050,6141,20142,18251,27982,27731,6127,12110,21539,33480,35316,17953,23330,19178,25594,20505,33249,34054,38622,36493,42739,35640,27094,29489,13469,23490,15752,28563,18875,34978,33169,30631,16596,25257,29160,21052,31109,27016,24414,12933,12412,4504,2282,12688,9273,131,0,0,49,32,0,0,0,27,19,0,5448,103,0,0,0,18474,10460,16319,23931,18724,21854,20873,17352,36408,34573,23637,34174,16922,23964,29584,24200,29693,32758,26532,22927,24338,22897,19186,19579,16246,20678,21439,38502,32399,35466,28361,35122,35829,25192,9197,9473,22629,30714,27217,32403,33453,31426,28369,33776,25311,28076,30319,30781,33249,12361,12747,9944,5956,12705,124,11489,9908,0,1806,71,976,0,0,0,0,0,3470,10268,0,0,0,0,15905,24567,12167,8169,11288,9486,21998,20279,9370,14283,22574,29947,30771,30423,23948,34848,29860,33992,30903,13571,25550,20087,19801,24631,30858,34997,40805,36505,41958,33432,38195,36214,31875,27518,9405,3754,33340,39045,34957,37256,29625,32507,25554,35659,26443,20401,16350,19096,31146,9433,13894,6809,9171,11615,6501,0,2964,18969,22094,8085,264,0,0,0,0,0,1775,133,0,0,0,0,3853,7879,5865,4475,3909,7836,4536,7962,1446,0,2855,5678,43945,12870,17007,28388,42216,24797,22478,32456,35581,18240,27353,19742,35182,36019,32682,30652,31479,29308,26344,21193,18708,24522,8566,980,3370,27419,32317,38561,29503,34189,29191,32672,29083,25916,10866,16731,15773,14904,5176,10988,8137,11863,13382,16624,12012,12639,5595,1217,0,0,53,0,0,0,8185,938,0,0,0,0,472,5542,20085,4114,7727,24510,20207,3303,1830,7432,15906,957,5669,7857,11157,7274,1178,1146,0,952,14127,19725,30231,31674,32847,33709,29275,22808,16648,25606,30921,24164,19310,34852,14517,237,2459,1133,20673,24195,18743,28742,30120,37096,24732,20335,2961,4017,14590,8338,11543,4973,10712,22397,10446,13014,9378,10278,8125,1510,1610,0,0,0,0,118,1996,3904,0,0,0,53,2495,10704,9155,26151,15204,9209,23995,13524,1411,2877,24928,1053,704,2469,459,0,0,0,0,0,2522,16671,23503,26609,38650,34463,26827,28450,21244,32437,20163,23315,30224,38052,30787,21642,2143,4890,24412,9398,28392,31003,37000,33844,36467,30578,4599,0,0,0,1990,407,2645,10195,18848,11388,880,1605,65,0,1001,0,41,0,0,0,4934,12714,0,0,0,0,3623,3139,6891,6254,9325,12647,8406,2192,2791,2972,2926,3266,4798,4463,0,0,0,0,0,0,0,94,20227,33183,40207,36289,29571,30628,32819,28889,29503,42098,32987,36159,33438,31875,26953,11809,19808,22457,29058,31396,30141,19933,33322,23720,0,1746,0,0,0,15,6420,2278,3186,14968,20054,1698,6771,0,21,0,0,0,0,0,1642,17857,0,0,0,0,3303,9312,6565,7546,1271,1819,745,0,0,81,380,1304,3270,0,0,0,0,0,0,0,0,0,246,4602,28047,17573,36585,34972,34836,41200,34012,34704,32152,37102,35523,33981,35774,10702,12838,16783,15668,21569,26033,30177,30492,16676,9029,4770,2562,23243,27960,15365,3788,437,167,91,1544,2490,356,0,0,0,0,0,0,0,34,12116,3132,1363,41,0,4728,7435,5613,327,2792,0,0,0,0,18,66,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4796,8399,9750,13247,21050,28217,33997,20535,30135,33219,35461,17579,0,187,3236,8281,13877,19912,29004,33617,30245,28246,33236,25449,20923,2803,0,2851,206,0,0,0,0,0,0,0,0,0,0,0,0,0,249,2210,428,112,0,7763,2479,213,385,0,0,0,15,0,117,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4114,21392,26903,11288,17335,30008,28388,10841,756,2879,13114,28880,6315,19549,24945,36375,30658,30359,32472,29759,28018,20299,19054,12510,5081,4541,0,0,0,0,0,0,0,204,0,0,0,0,18760,1860,9312,33579,16020,43,131,0,0,0,0,0,0,0,25,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,7789,9253,28029,28056,33188,27098,7113,9043,20599,30500,22425,15279,17034,30050,35547,35143,36083,33430,31155,29145,29895,34640,15710,5945,18253,11482,16298,8647,124,0,0,0,0,0,0,0,0,26730,24734,22532,21906,27751,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1074,1481,43936,40137,31941,28104,28632,27588,30902,30932,23685,20407,25803,31618,34910,30514,33095,32512,33016,28602,22661,19337,7934,2035,5361,17604,18776,8456,0,0,0,0,0,0,0,0,7214,23420,15269,4713,36485,12312,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,316,5880,20950,39439,32391,21774,29984,28784,24469,25103,10090,25557,26432,27222,27957,30031,23769,9307,11811,8070,7713,15874,13779,9248,24581,21607,11081,10338,0,65,303,0,0,0,50,101,3231,20200,5017,5647,10315,10594,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,19829,30014,33412,35655,38369,27994,26085,21187,16227,13532,33540,23248,18943,32001,22028,2847,1596,13471,19807,13116,20423,31246,33499,28962,34673,25206,695,0,0,0,0,374,3981,1556,16114,7326,5675,20664,25144,17746,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2445,24064,36966,33601,14493,42861,27366,14844,17832,35108,24451,15829,18515,26079,21359,12583,10071,19054,22156,19514,15641,12400,23362,41910,39140,16115,2765,0,86,6612,7117,2469,12314,27917,22940,9822,9507,12066,8907,22722,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,15154,18858,32830,12628,9824,11481,27666,4666,22688,30950,39559,23904,27847,29103,11184,16132,23235,28236,28369,31547,23749,28042,35090,28249,21900,14327,7477,13824,19968,0,6545,3712,29550,21264,12917,19739,19300,9097,7565,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2385,16475,21399,9692,4845,9329,31146,20651,14495,21213,11115,30657,25864,11809,11879,26233,33691,34487,28491,35009,37500,39676,37993,31894,21688,13813,11019,2911,6800,12761,39553,16467,13800,11964,17016,16261,25690,4204,4297,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,6426,28331,29420,13536,20393,25528,17613,13603,8602,18062,34697,12705,23593,47221,35271,31009,30217,40041,29632,34184,30088,33350,35861,35455,19809,28565,26074,18345,13677,23230,9016,11045,10062,34669,18447,13420,7226,12135,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,37,21025,30060,30468,28237,18353,11060,11965,4829,14940,6778,11712,5205,10764,55955,22902,35099,30095,36070,33265,25314,31076,34855,23954,24207,6558,269,1255,28887,26705,33566,19559,26041,56209,23175,5376,13453,13887,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2589,31625,38495,21862,34467,7671,26928,10350,3698,80,12395,18204,29208,10618,27981,33157,30180,37204,37018,13148,25853,32812,35098,27501,14726,6347,3563,27100,26879,18201,12757,33034,12663,12252,15274,31627,9968,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,25988,33308,26380,13067,40784,21790,30451,7798,2481,13777,24636,16129,27383,32650,42639,40239,37572,41853,38825,31621,35952,37927,32058,12481,7238,1453,25624,24241,16343,16438,9892,14113,41309,13939,21846,31243,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2864,26823,9006,7267,10754,3031,3384,6689,139,377,23359,18692,19839,23655,27341,34723,34360,26588,39056,39136,34359,28792,20634,10712,7507,0,0,5601,6568,25874,22375,22691,1742,2630,12891,14995,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1812,3098,866,6941,3758,8061,1526,0,3795,8625,7590,21547,12154,27221,31376,39756,39466,27915,16332,17357,31207,20484,9230,1669,0,0,146,12744,20033,15910,14944,2028,4420,9363,11493,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,14587,0,2442,1285,599,142,175,546,3217,9565,17200,57587,34952,18597,16939,20004,19101,16506,18278,22863,6576,9139,12840,15881,7467,10291,18288,20660,25962,16819,4780,10710,31899,36992,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1509,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,8359,44532,19802,9421,27017,22923,22064,19327,15562,8958,504,12376,8917,14720,17081,13255,9799,8006,10960,35995,36685,41390,26731,7712,38871,34508,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,8230,19854,12327,10168,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,23762,30080,27356,28724,19563,23540,17582,18788,9989,9568,22890,3489,21947,12580,5562,4165,6143,2035,9203,21238,30531,30959,35895,18183,30602,33501,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,164,850,2024,17177,25396,29482,19547,29874,11881,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1005,20658,23914,25434,22271,16506,23052,8006,12969,30380,12105,17657,11758,10823,15967,24069,5250,4152,5000,7452,13114,13879,17684,16170,20293,20383,38980,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,120,12894,16417,32068,30404,27137,34010,35966,39638,21224,13276,737,0,0,0,0,0,0,0,0,0,0,0,0,0,15728,8203,17972,17585,20781,13802,15388,15574,21158,26565,18009,14729,6643,32332,26065,8857,11161,6813,12852,20048,8838,15578,20996,14164,12916,37873,22015,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,519,3271,15179,27656,32820,31692,28163,28292,31687,27433,39530,41756,48490,5642,0,0,0,0,0,0,0,0,0,0,0,0,8395,5846,31909,30010,29868,36155,27983,9339,11147,18063,19240,25873,22265,11425,12256,14699,6660,9109,2837,8569,13083,15264,16935,20944,3251,8623,3274,12141,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,108,32913,30885,23330,31989,24405,33855,28186,28831,27533,32355,29326,41485,22078,4537,44,0,0,0,0,0,0,0,0,0,0,4600,14315,7987,13578,29557,32639,13993,15333,14865,11767,18511,25526,20905,19511,26920,24714,24803,6932,2654,13041,5786,9289,9100,3252,2616,22144,24758,6498,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2201,8211,17014,25766,25436,22547,25690,34571,29102,22799,24122,33826,29403,34375,28020,26235,6975,1661,0,0,0,0,0,0,0,0,5881,21609,22021,1745,21321,19648,14047,16952,15642,18029,11867,15544,15763,16790,17844,15415,22355,27062,12664,13946,15483,10154,4510,952,11,9237,21373,17663,17376,0,0,0,0,0,0,0,0,0,0,0,0,1126,0,0,0,904,2435,15679,21637,26629,15901,19657,32007,37200,36814,29438,29768,27855,33056,30255,26973,8519,10823,6629,558,0,2637,7218,4221,185,0,622,16215,34597,6553,16071,31314,22170,18493,10340,3910,14041,13469,14567,15112,13875,17897,17438,25314,29376,25374,31469,36807,15432,9212,0,2135,8138,18342,14910,16231,0,0,0,0,0,0,0,0,0,0,0,547,12030,7946,3027,3029,15090,13034,10696,30106,36043,26934,39424,31786,40902,28033,16658,20195,9415,15430,21599,20078,21362,31221,31265,30785,13952,2551,7669,7619,6434,6245,14624,35196,34977,31959,41128,37457,31249,17021,17176,10347,15632,11427,10373,3793,219,32,1488,6831,22481,31618,31760,27094,18736,19193,11955,16952,17721,13940,10797,17097,0,0,41,0,0,0,0,0,0,0,0,4039,13196,11454,18348,19514,21853,25591,14533,31084,40796,34024,26979,26870,30399,25119,1616,13127,15492,16732,28809,28726,31841,30440,29649,31426,8539,0,11655,3841,1995,17929,27260,27585,32705,24603,37712,31322,36187,29288,30182,18625,26827,17328,9044,4464,26,3278,4806,6498,26194,27025,20025,23878,3647,16921,9455,20778,7634,11032,8461,18219,0,537,15931,23004,18579,540,439,0,4204,338,0,381,12920,10389,11422,14577,7712,10621,24034,30595,28818,37975,33014,35364,36806,25103,17494,12416,13349,22081,28228,20946,29406,30985,31904,35674,10794,0,209,0,7274,23985,28296,33359,32682,30285,34119,31488,35014,37710,30482,25894,25067,12355,10252,15468,18476,25404,19505,13276,24056,28982,28851,10636,3791,5424,9199,9739,8957,11150,10773,14632,27431,38308,40299,17429,17982,1199,977,541,310,0,0,6677,11443,18281,21066,8940,1944,13485,23408,16072,35038,32899,31817,37464,21857,18426,24626,20936,9873,4968,16319,33265,23108,29931,29432,30159,16806,0,224,0,1179,11476,30060,31607,34929,33529,35833,35418,35827,34500,18626,26104,16069,20907,22155,23968,22822,25451,22773,22802,23021,22110,34127,12364,6613,3843,3841,28,137,13506,7880,14126,32694,11350,17880,37868,25419,45299,31895,197,103,1372,1181,1666,18522,9622,7461,13971,23486,18199,17705,18859,23934,33689,22417,23797,26602,35023,32912,33853,12589,14347,14819,32799,34941,31204,24147,22606,25662,0,30,517,0,863,7348,12248,10107,17568,29306,32054,33406,28480,30032,7520,19746,23761,17898,21483,24883,27901,22877,15418,29502,14112,23637,14657,8325,4213,59,1737,120,5819,420,17029,11015,1718,1434,29914,81393,38167,20724,10546,243,22,324,1718,15840,10191,56294,10792,8941,15677,17454,14623,19303,27138,26608,26157,18892,20965,33162,26776,14289,10122,17875,23612,27872,25460,21005,6061,7765,330,0,0,0,732,560,2736,11218,1219,9074,21707,38529,11564,6457,3508,11439,13624,16987,19499,19849,20739,22791,23482,24688,21791,4439,5194,3535,639,74,308,171,0,0,14,3012,9081,18238,29683,19456,59055,12682,30448,35469,12853,648,504,18638,4900,5170,6244,7136,8152,14244,33015,14665,22748,24694,26232,19552,8783,24952,25866,24846,20853,25243,17834,23626,20054,22532,12578,494,79,443,0,0,5508,6251,5298,1236,1756,2623,2129,5090,903,3622,39,1947,15145,19653,18464,14331,23290,23703,20062,21529,22396,1310,16,615,355,62,641,0,983,166,120,15546,87060,33077,45424,58670,45584,43139,7431,13976,19596,10896,16788,16920,6089,7936,0,63,1848,18029,11734,19570,22890,27008,12451,16583,11420,14326,6459,11846,21279,13574,17269,26661,24499,19305,15552,4896,1026,1448,0,0,2667,10823,2883,3872,4132,19775,13173,32682,6593,0,315,105,2448,15800,18151,21126,20598,21307,14743,20912,13945,158,0,86,0,0,0,0,8031,6715,2213,51600,40159,30815,36499,25220,33652,27492,15058,15979,11589,13378,27860,16648,12890,5919,4819,17901,6008,10679,19002,11304,9342,32975,6527,8455,9684,6717,0,262,149,54,333,2276,2876,10071,20487,16877,0,0,415,0,1498,8968,3778,5394,4667,2377,862,9495,2441,7579,7299,4792,531,2847,14195,19761,18609,18694,21629,18299,7096,466,0,44,0,0,0,0,0,2198,3781],"zipf":[4998098,4828241,2565899,1413794,1330266,1184464,927747,783128,475536,368209,347436,304982,299122,292061,232698,224512,217078,213163,210304,209173,140505,118958,112092,104102,102124,90306,90070,87073,85374,82296,79678,78124,73036,70419,70221,68041,59686,57731,54896,54377,52754,52068,51169,50572,49433,48867,48106,47407,44864,44000,43353,42340,41897,41407,40123,39504,37207,36502,35766,35606,35126,35038,34881,34699,34388,34274,33896,33211,33097,32305,31950,31706,31268,30950,30927,30538,30002,29782,29760,29496,28978,28693,28464,28273,27046,26855,26847,26832,26792,26767,26471,25241,25194,24801,24571,24113,23740,23707,23332,23231,22877,22734,22674,22602,22473,22145,22124,22085,21974,21816,21473,21462,21446,21344,21291,21119,20968,20908,20878,20876,20733,20716,20701,20516,20487,20427,20068,19865,19830,19641,19583,19520,19335,19304,19231,18906,18798,18746,18651,18638,18623,18609,18601,18533,18427,18422,18398,18332,17943,17845,17502,17496,17450,17318,17261,17204,17201,17059,16857,16845,16790,16680,16470,16384,16306,16297,16206,16166,16097,15991,15919,15839,15817,15781,15763,15652,15501,15379,15220,15206,15189,15127,15077,14896,14887,14786,14723,14723,14663,14634,14533,14510,14399,14378,14363,14347,14325,14261,14213,14048,13994,13831,13781,13682,13541,13337,13292,13275,13263,13235,13205,13114,13052,13044,13037,12994,12989,12836,12802,12728,12705,12694,12671,12636,12585,12466,12452,12419,12256,12202,12126,12105,12083,12080,12071,12069,11979,11878,11876,11837,11814,11743,11668,11646,11642,11626,11571,11538,11532,11490,11419,11393,11385,11362,11267,11219,11109,11067,11066,11018,10998,10973,10958,10949,10892,10884,10823,10806,10798,10763,10762,10745,10659,10545,10542,10461,10432,10387,10379,10351,10324,10285,10219,10172,10162,10118,10092,10026,9993,9989,9985,9920,9915,9910,9889,9872,9786,9755,9723,9717,9706,9700,9604,9563,9549,9538,9518,9492,9474,9409,9379,9370,9367,9348,9334,9312,9309,9296,9293,9288,9240,9204,9111,9078,9027,9027,9025,9024,9018,8991,8930,8905,8866,8854,8851,8832,8822,8812,8755,8754,8750,8738,8705,8681,8613,8604,8598,8583,8571,8560,8513,8498,8495,8492,8438,8427,8419,8406,8406,8379,8376,8362,8336,8310,8310,8305,8283,8256,8190,8125,8096,8079,8075,8039,8001,8000,8000,7993,7987,7950,7945,7943,7937,7929,7925,7917,7917,7916,7907,7896,7891,7875,7874,7873,7845,7836,7802,7794,7753,7749],"box":[[25,78797],[50,36919],[100,12723],[200,3712],[400,1047],[800,287],[1600,83],[3200,22]]}; /* the second city for the comparison (tools/data/izmir.json) or null */
const done = () => html.classList.add("genesis-done");
const LANG = Math.max(0, ["en", "tr", "de"].indexOf(html.lang));
const L3 = (en, tr, de) => [en, tr, de][LANG];
const G0 = window.__genesis || { DEEP: null, setDeep: () => {} }, DEEP = G0.DEEP, force_ = !!G0.force;
let onDeep = null; const setDeep = f => { onDeep = f; G0.setDeep(f); };
const qs = new URLSearchParams(location.search);
const AT = parseFloat(qs.get("gxat"));

/* ---------------- timeline (s) ---------------- */
const T = {
  planck: 0, horizon: 2.2, einstein: 5.4, rt: 8.8, base: 11.8, drum: 14.8, chl: 18.1, minimal: 24.5, mobius: 26.3, torus: 28.1,
  jac: 30.0, phase: 33.3, hes: 36.6, kde: 40.4, rip: 44.2, huff: 48.0, zipf: 51.8, cities: 55.6, lap: 59.4, div: 63.2, lisa: 67.0, cls: 70.8,
  fractal: 75.4, m0: 77.6, m1: 78.6, formb: 79.1, r1: 80.5, c0: 80.8, fly: 82.2, flip0: 83.3, spk0: 82.3, spk1: 83.25,
  sweep0: 84.3, sweep1: 85.1, end: 85.5
};

/* ---------------- the trailer: the same film, cut ----------------
   A first visit plays ~27 s of it: these spans of the timeline, in order. Between two spans the models are run
   forward unseen (the frame holds), so every number on screen is still computed for the frame it describes;
   the cut itself is carried by the relief's mosaic. The replay button, ?genesis and deep links play the full
   film, and so does any hand on the transport (scroll, arrows, the timeline, the chapters). */
let TRAILER = (!force_ || !!G0.trailer) && !G0.DEEP && !/[?&]gxfull\b/.test(location.search) && isNaN(parseFloat(new URLSearchParams(location.search).get("gxat")));
const CUTS = () => [[0, 4.5], [T.chl + .9, T.chl + 3.0], [T.hes + .4, T.hes + 3.0], [T.zipf + .5, T.zipf + 3.1], [T.cities + .6, T.cities + 3.4], [T.lisa + .6, T.lisa + 3.4], [T.fractal, T.end + 5]];
const trailerLen = () => CUTS().reduce((a, [x, y]) => a + Math.min(y, T.end) - x, 0);

/* ---------------- the acts: five movements of the film (also the film page's sections) ---------------- */
const ACTS = [
  { from: "planck", n: "I", name: ["Cosmos", "Kozmos", "Kosmos"], q: ["How small can space be?", "Uzay ne kadar küçük olabilir?", "Wie klein kann Raum sein?"] },
  { from: "base", n: "II", name: ["Form", "Form", "Form"], q: ["How does a form grow?", "Bir form nasıl büyür?", "Wie wächst eine Form?"] },
  { from: "jac", n: "III", name: ["Fields", "Alanlar", "Felder"], q: ["How does a map stretch and flow?", "Bir harita nasıl gerilir ve akar?", "Wie dehnt und strömt eine Karte?"] },
  { from: "hes", n: "IV", name: ["City", "Kent", "Stadt"], q: ["How does a city take shape?", "Bir kent nasıl biçimlenir?", "Wie nimmt eine Stadt Gestalt an?"] },
  { from: "fractal", n: "V", name: ["Coda", "Koda", "Coda"], q: ["Measured, then signed", "Ölçülür, sonra imzalanır", "Gemessen, dann signiert"] }
];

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
    <div class="gx-tr"><span class="gx-clock"></span><span class="gx-scale"></span><span class="gx-honest"></span><span class="gx-credit"></span></div>
    <div class="gx-params"></div>
    <div class="gx-bl"></div>
    <div class="gx-coord"><span class="gx-lat"></span> · <span class="gx-lon"></span><small class="gx-coord-note"></small></div>
  </div>
</div>
<div class="gx-eq" aria-live="off"></div>
<p class="gx-sr" aria-live="polite" aria-atomic="true"></p>
<i class="gx-lb t" aria-hidden="true"></i><i class="gx-lb b" aria-hidden="true"></i>
<div class="gx-act" aria-hidden="true"><b></b><span></span></div>
<div class="gx-card" aria-hidden="true"><p class="gx-k">MRS · Instrument 01</p><h2>Genesis</h2><p class="gx-s"></p><p class="gx-by"></p></div>
<div class="gx-exp" role="group" hidden><label><span class="gx-exp-n"></span><output class="gx-exp-v"></output></label><input type="range" min="0" max="1000" step="1"><p class="gx-exp-h"></p></div>
<div class="gx-menu" role="dialog" aria-modal="false" aria-label="${L3("Chapters", "Bölümler", "Kapitel")}" hidden><div class="gx-menu-in"><header><h2>${L3("Chapters", "Bölümler", "Kapitel")}</h2><a class="gx-page" href="genesis.html">${L3("All scenes as a page", "Tüm sahneler bir sayfada", "Alle Szenen als Seite")}</a><button type="button" class="gx-copy">${L3("Copy link to this scene", "Bu sahnenin bağlantısını kopyala", "Link zu dieser Szene kopieren")}</button><button type="button" class="gx-x" aria-label="${L3("Close", "Kapat", "Schließen")}">×</button></header><ol></ol></div></div>
<div class="gx-help" role="dialog" aria-modal="false" aria-label="${L3("Keyboard shortcuts", "Klavye kısayolları", "Tastenkürzel")}" hidden><div class="gx-help-in"><h2>${L3("Keyboard shortcuts", "Klavye kısayolları", "Tastenkürzel")}</h2><dl></dl><p class="gx-text"><a href="genesis.html">${L3("Read every scene as text", "Her sahneyi metin olarak oku", "Jede Szene als Text lesen")} →</a></p><p>${L3("Drag to turn the camera · scroll to move through the film", "Kamerayı döndürmek için sürükleyin · filmde ilerlemek için kaydırın", "Ziehen dreht die Kamera · Scrollen bewegt durch den Film")}</p></div></div>
<nav class="gx-end" aria-label="${L3("Sources", "Kaynaklar", "Quellen")}"></nav>
<canvas class="gx-top"></canvas>
<div class="gx-spark"></div>
<div class="gx-ctl">
  <div class="gx-theme" role="group" aria-label="${L3("Theme", "Tema", "Farbschema")}">${["light", "dark", "forge"].map(k => `<button type="button" data-t="${k}">${{ light: L3("Light", "Açık", "Hell"), dark: L3("Dark", "Koyu", "Dunkel"), forge: L3("Doomsday", "Doomsday", "Doomsday") }[k]}</button>`).join("")}</div>
  <div class="gx-tp" role="group" aria-label="${L3("Playback", "Oynatma", "Wiedergabe")}">
    <button class="gx-play" type="button" aria-label="${L3("Pause", "Duraklat", "Pause")}" title="${L3("Pause / play · space", "Duraklat / oynat · boşluk", "Pause / Wiedergabe · Leertaste")}"><svg viewBox="0 0 12 12" aria-hidden="true"><path class="gx-i-pause" d="M3 2h2v8H3zM7 2h2v8H7z"/><path class="gx-i-play" d="M3 1.5v9l7.5-4.5z"/></svg></button>
    <button class="gx-mode" type="button" aria-pressed="false" title="${L3("Scroll to move through the film · ← → jump scenes", "Filmde kaydırarak ilerle · ← → sahne atla", "Durch den Film scrollen · ← → Szenen springen")}">${L3("Scroll", "Kaydır", "Scrollen")}</button>
    <button class="gx-chap" type="button" aria-haspopup="dialog" aria-expanded="false" title="${L3("Chapters · c", "Bölümler · c", "Kapitel · c")}" aria-label="${L3("Chapters", "Bölümler", "Kapitel")}"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1h4v4H1zM7 1h4v4H7zM1 7h4v4H1zM7 7h4v4H7z"/></svg></button>
    <button class="gx-snd" type="button" aria-pressed="false" title="${L3("Sound · m", "Ses · m", "Ton · m")}"><svg viewBox="0 0 14 12" aria-hidden="true"><path d="M1 4h3l4-3v10L4 8H1z"/><path class="gx-i-wave" d="M10 3.5c1.2 1.4 1.2 3.6 0 5M11.8 1.8c2.2 2.4 2.2 6 0 8.4" fill="none" stroke="currentColor" stroke-width="1.2"/></svg></button>
  </div>
  <button class="gx-full" type="button">${L3("Full film", "Tam film", "Ganzer Film")}</button>
  <button class="gx-skip" type="button">${L3("Skip intro", "Girişi geç", "Intro überspringen")}<kbd>esc</kbd></button>
</div>`;
const $ = s => dlg.querySelector(s);
const card = $(".gx-card"), endCard = $(".gx-end"), lbs = [...dlg.querySelectorAll(".gx-lb")];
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
dlg.addEventListener("cancel", e => { e.preventDefault(); if (typeof closeOverlays === "function" && closeOverlays()) return; skip(); });
/* if the browser closes the dialog itself (its close-watcher can skip the cancel event), finish the hand-off anyway */
dlg.addEventListener("close", () => { if (closed) return; try { dlg.showModal(); } catch (e) {} skip(); });
skipBtn.addEventListener("click", skip);
/* the trailer: marked in the HUD; "Full film" starts the whole film from its first second */
const fullFilm = e => { if (e) { e.preventDefault(); e.stopPropagation(); } trailerOff(); seekTo(0); };
$(".gx-full").addEventListener("click", fullFilm);
$(".gx-tl b").dataset.tr = L3("Trailer", "Fragman", "Trailer");
if (TRAILER) dlg.classList.add("gx-trailer");
/* ?gxposter: the frame alone, without HUD, equations, plate or controls (the film page's poster frames) */
const POSTER = qs.has("gxposter"); if (POSTER) dlg.classList.add("gx-poster");
dlg.tabIndex = -1;
dlg.showModal();
dlg.focus();
html.classList.add("genesis-on");
$(".gx-honest").textContent = L3("equations verbatim from the formula sheet, the homepage chapters and standard definitions · synthetic fields labelled", "denklemler formül sayfasından, ana sayfa bölümlerinden ve standart tanımlardan aynen · sentetik alanlar belirtilmiştir", "Gleichungen wörtlich aus Formelblatt, Startseiten-Kapiteln und Standarddefinitionen · synthetische Felder gekennzeichnet") + (CITY ? (CITY2 ? L3(" · Ankara, İzmir: real building footprints", " · Ankara, İzmir: gerçek bina tabanları", " · Ankara, İzmir: reale Gebäudegrundrisse") : L3(" · Ankara: real building footprints", " · Ankara: gerçek bina tabanları", " · Ankara: reale Gebäudegrundrisse")) : "");
{ const h1 = document.querySelector(".hero h1"), nm = h1 ? h1.textContent.replace(/\s+/g, " ").trim() : "";
  queueMicrotask(() => { const NSC = ORDER.length; card.querySelector(".gx-s").textContent = L3(`From the Planck length to the city · ${NSC} scenes, computed live`, `Planck uzunluğundan kente · canlı hesaplanan ${NSC} sahne`, `Von der Planck-Länge zur Stadt · ${NSC} Szenen, live berechnet`); });   /* ORDER is defined further down */
  card.querySelector(".gx-by").textContent = nm;
  const ln = (href, txt, sub) => `<a href="${href}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ""}><b>${txt}</b><small>${sub}</small></a>`;
  endCard.innerHTML = `<p>${L3("Sources", "Kaynaklar", "Quellen")}</p>` + ln("math.html", L3("Formula sheet", "Formül sayfası", "Formelblatt"), L3("every equation, verbatim", "her denklem, aynen", "jede Gleichung, wörtlich"))
    + ln("work.html", L3("Papers & projects", "Makaleler ve projeler", "Artikel & Projekte"), L3("urban manuscript · fractal papers", "kent makalesi · fraktal makaleler", "Stadtmanuskript · Fraktalartikel"))
    + ln("https://github.com/mustafaras/horizon-quantum-gravity-atlas", L3("Horizon atlas", "Ufuk atlası", "Horizont-Atlas"), "GitHub")
    + (CITY ? ln("https://github.com/microsoft/GlobalMLBuildingFootprints", L3("Building footprints", "Bina tabanları", "Gebäudegrundrisse"), "© Microsoft · ODbL 1.0") : "")
    + `<button type="button" class="gx-endfull"><b>${L3("Watch the full film", "Tam filmi izle", "Ganzen Film ansehen")}</b><small class="gx-n"></small></button>`;
  endCard.querySelector(".gx-endfull").addEventListener("click", e => fullFilm(e));
  queueMicrotask(() => { endCard.querySelector(".gx-n").textContent = `${ORDER.length} ${L3("scenes", "sahne", "Szenen")} · ≈ ${Math.round(T.end)} s`; }); }
if (CITY) $(".gx-credit").textContent = `${[CITY, CITY2].filter(Boolean).map(c => `${c.name} · ${c.n.toLocaleString(["en-US", "tr-TR", "de-DE"][LANG])}`).join(" · ")} ${L3("buildings", "bina", "Gebäude")} · © Microsoft · ${CITY.source} · ${CITY.licence}`;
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
uniform float mzP, MZX, MZY;
out vec2 uv; out vec3 wp; out float depth; out float vw; out float vin; out vec3 mzv;
float MZL = 0.;
${JHGLSL}
${J0GLSL}
${COMMON}
${CITY_GLSL}
float funnel(float r){ return (2.*sqrt(rs*max(r-rs,0.)) - .62)*.85; }
void body(vec2 p){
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
  h += MZL;
  wp = vec3(Pm.x, h, Pm.y);
  gl_Position = mvp*vec4(wp, 1.);
  depth = gl_Position.w;
}
/* the scene change as a 3D mosaic: a wave travels out from the centre; inside its crest every tile is read at its
   own centre (so the relief, colour and all, becomes square blocks) and lifted like a key, then settles into the
   new scene's surface */
void main(){
  vec2 q = p; mzv = vec3(0.);
  if (mzP > 0. && mzP < 1.) {
    vec2 cell = floor(p*vec2(MZX, MZY)), tc = (cell + .5)/vec2(MZX, MZY);
    vec2 Pc = vec2((tc.x*2. - 1.)*ext*sa, (tc.y*2. - 1.)*ext);
    float z = clamp((mzP*2.1 - length(Pc)*.6 - hash(cell)*.05)/.5, 0., 1.), crest = sin(3.14159265*z);
    q = mix(p, tc, smoothstep(0., .18, crest));
    MZL = crest*(.07 + .025*hash(cell + 3.7));
    mzv = vec3(fract(p*vec2(MZX, MZY)), crest);
  }
  body(q);
}`;

const MESH_FS = `#version 300 es
precision highp float; precision highp sampler2D;
uniform sampler2D s, uT, aT, kT, lfT, lcT; uniform float sa, tilt, grid, gridN, paper, time, hgt;
uniform float wP, wS, wR, wU, wT, wB, wK, wC, pr, rs, Rd, TX, TY, sweep, wD, DX, DY, Da, wJ, wL, jk, jt, JX, JY, HX, HY, ext, wF, wCh, chT, chS, CX, CY;
uniform vec4 Aph, chA, chB; uniform float sunA, shQ, fogS;
uniform vec3 bg, ink, ca, cb, hot, cool;
in vec2 uv; in vec3 wp; in float depth; in float vw; in float vin; in vec3 mzv; out vec4 o;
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
    /* cast shadows: march towards the light over the tile heights; a taller tile in the way shades this one */
    if (shQ > 0. && tilt > .05) {
      vec2 dir = normalize(Ld.xz); float rise = Ld.y/length(Ld.xz), sh = 0.;
      for (int k = 1; k <= 12; k++) {
        float d = float(k)*.035; vec2 q = wp.xz + dir*d, qu = vec2(q.x/(ext*sa), q.y/ext)*.5 + .5;
        if (qu.x < 0. || qu.x > 1. || qu.y < 0. || qu.y > 1.) break;
        float hq = texture(lfT, (floor(qu*vec2(HX, HY)) + .5)/vec2(HX, HY)).x*wL;
        sh = max(sh, smoothstep(.0, .03, hq - (wp.y + d*rise))*(1. - float(k)/14.));
      }
      occ *= 1. - .5*sh*tilt;
    }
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
  /* the scene-change mosaic: calm blocks with a shaded groove between them and a thin lit bevel on top */
  if (mzv.z > .001) {
    vec2 f = mzv.xy; float ed = min(min(f.x, 1. - f.x), min(f.y, 1. - f.y));
    float groove = 1. - smoothstep(.015, .05, ed), rim = smoothstep(.04, .06, ed)*(1. - smoothstep(.06, .1, ed));
    vec3 face = c*(1. + .08*mzv.z*(1. - paper));
    face = mix(face, mix(face, ink, .35), rim*.35*mzv.z);
    c = mix(c, mix(face, mix(bg, c, .35), groove), smoothstep(0., .3, mzv.z));
  }
  float fog = smoothstep(3.*fogS, 5.6*fogS, depth)*tilt;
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
/* the hand-off to the page: the last frame is pushed gently towards the viewer while a soft iris opens from the
   centre of the relief onto the untouched page; a faint signal rim rides the opening's edge */
const REVEAL_FS = `#version 300 es
precision highp float;
uniform sampler2D s; uniform vec2 org; uniform float k, asp, paper; uniform vec3 sig;
in vec2 uv; out vec4 o;
void main(){
  float e = k*k*(3. - 2.*k);
  vec2 z = org + (uv - org)/(1. + .09*e);
  float d = length((uv - org)*vec2(asp, 1.)), R = mix(-.1, 2.05, pow(k, 1.3)), f = .26;
  float m = smoothstep(R - f, R, d);
  vec3 c = texture(s, z).rgb;
  float ring = exp(-pow((d - R + f*.3)/.03, 2.))*(1. - k)*mix(.5, .28, paper);
  float a = m*(1. - smoothstep(.92, 1., k));
  o = vec4((c*(1. - .15*e) + sig*ring)*a, a);
}`;

const DOWN_FS = `#version 300 es
precision highp float; uniform sampler2D s; uniform vec3 bg; in vec2 uv; out vec4 o;
void main(){ o = vec4(max(texture(s, uv).rgb - bg, 0.), 1.); }`;
const BLUR_FS = `#version 300 es
precision highp float; uniform sampler2D s; uniform vec2 dir; in vec2 uv; out vec4 o;
void main(){ vec3 c = texture(s, uv).rgb*.227 + (texture(s, uv+dir*1.385).rgb + texture(s, uv-dir*1.385).rgb)*.316 + (texture(s, uv+dir*3.231).rgb + texture(s, uv-dir*3.231).rgb)*.07; o = vec4(c, 1.); }`;
const COMP_FS = `#version 300 es
precision highp float;
uniform sampler2D s, b1, b2; uniform vec3 bg; uniform float glow, time, paper, dof, focus, grade, tm, gon; uniform vec2 px;
in vec2 uv; out vec4 o;
/* ACES filmic curve (Narkowicz fit), normalised so that white stays white */
vec3 aces(vec3 x){ return clamp((x*(2.51*x + .03))/(x*(2.43*x + .59) + .14), 0., 1.); }
/* per-theme grade: the ACES shoulder rolls off what the bloom pushes past white (mid-tones are left as drawn),
   then a light split tone, a gentle S-curve and saturation */
vec3 gradeC(vec3 c){
  /* hue-preserving: the curve acts on the largest channel, with white at 2 (bloom headroom), and only past ~0.85 */
  const float E = 1.6;
  float mc = max(max(c.r, c.g), max(c.b, 1e-4)), fm = aces(vec3(mc*E)).x/aces(vec3(2.*E)).x;
  vec3 t = c*mix(1., fm/mc, tm*smoothstep(.85, 1.6, mc));
  float l = dot(t, vec3(.2126, .7152, .0722));
  vec3 sh = grade < .5 ? vec3(-.005, .001, .009) : grade < 1.5 ? vec3(.005, .002, -.004) : vec3(-.003, .006, .002);
  vec3 hi = grade < .5 ? vec3(.012, .004, -.008) : grade < 1.5 ? vec3(.002, 0., -.005) : vec3(.014, .004, -.010);
  t += sh*(1. - smoothstep(0., .45, l)) + hi*smoothstep(.5, 1., l);
  vec3 s_ = clamp(t, 0., 1.); t = mix(t, s_*s_*(3. - 2.*s_), grade > .5 && grade < 1.5 ? .04 : .09);
  return mix(vec3(dot(t, vec3(.2126, .7152, .0722))), t, grade > .5 && grade < 1.5 ? .97 : 1.04);
}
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
  /* the grade moves every colour but the ground: the page's own --bg is kept exactly for the hand-off */
  c = mix(c, gradeC(c) + (bg - gradeC(bg)), gon);
  vec2 q = uv - .5;
  c = mix(c, bg, smoothstep(.3, .95, length(q*vec2(1.,.8)))*(1. - paper)*.7);
  /* paper: a faint fibre and tooth on the light theme */
  float fib = vn(gl_FragCoord.xy*vec2(.045, .9)) *.6 + vn(gl_FragCoord.xy*.12)*.4;
  c *= 1. - paper*(.035*fib + .02*smoothstep(.25, .9, length(q*vec2(1.,.8))));
  c += (h(gl_FragCoord.xy) - .5)*mix(.028, .02, paper);
  o = vec4(c, 1.);
}`;

const PR = { form: prog(QUAD_VS, FORM_FS), gs: prog(QUAD_VS, GS_FS), mesh: prog(MESH_VS, MESH_FS), surf: prog(SURF_VS, SURF_FS), reveal: prog(QUAD_VS, REVEAL_FS), down: prog(QUAD_VS, DOWN_FS), blur: prog(QUAD_VS, BLUR_FS), comp: prog(QUAD_VS, COMP_FS) };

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
const centresS = t => UC.map(([x, y, s, A, ph, w], k) => { const tt = t - T.hes; return [x + .06 * Math.sin(.45 * tt + ph), y + .05 * Math.cos(.38 * tt + ph), s, A * (k === 3 ? up(tt, 1.4, 1.2) : 1) * (1 + .32 * Math.sin(w * tt + ph))]; });
const densS = (C, x, y) => { let v = 0; for (const [cx, cy, s, A] of C) v += A * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / s); return v; };
const gradS = (C, x, y) => { let gx = 0, gy = 0; for (const [cx, cy, s, A] of C) { const e = A * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / s); gx -= 2 * (x - cx) / s * e; gy -= 2 * (y - cy) / s * e; } return [gx, gy]; };
const hessS = (C, x, y) => { const H = [0, 0, 0]; for (const [cx, cy, s, A] of C) { const dx = x - cx, dy = y - cy, e = A * Math.exp(-(dx * dx + dy * dy) / s); H[0] += e * (4 * dx * dx / (s * s) - 2 / s); H[1] += e * 4 * dx * dy / (s * s); H[2] += e * (4 * dy * dy / (s * s) - 2 / s); } return H; };
/* ---------------- the real city: Ankara building footprints (Microsoft Global ML Building Footprints, ODbL) ----------------
   tools/fetch_city.py reduces the footprints in a 19.2 × 11.9 km box to 72×45 tiles (built area, building count),
   140 buildings drawn at random and the settlement clusters; the film reads those grids. Without them it falls
   back to the synthetic city above. North is away from the camera at azimuth 0 (−y). */
const RC = (() => {
  if (!CITY) return null;
  const nx = CITY.nx, ny = CITY.ny, ratio = CITY.km[0] / CITY.km[1];
  /* the data box fitted inside the tile field (contain): outside it there is no data, density 0 */
  const RX = SA >= ratio ? EXT * ratio : EXT * SA, RY = RX / ratio, kmPer = CITY.km[0] / (2 * RX);
  const pct = (a, q) => { const b = Float32Array.from(a).sort(); return b[Math.min(b.length - 1, Math.floor(q * b.length))]; };
  const a99 = pct(CITY.area, .99), c99 = pct(CITY.count, .99);
  const cover = Float32Array.from(CITY.area, v => v / a99), cnt = Float32Array.from(CITY.count, v => v / c99);
  /* Gaussian scale space of the built area (σ in tiles), each level normalised to its maximum */
  const blur = (src, sg) => {
    const R = Math.ceil(sg * 3), K = []; let S = 0; for (let d = -R; d <= R; d++) { const w = Math.exp(-d * d / (2 * sg * sg)); K.push(w); S += w; }
    const tmp = new Float32Array(nx * ny), o = new Float32Array(nx * ny);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { let v = 0; for (let d = -R; d <= R; d++) { const ii = i + d; if (ii >= 0 && ii < nx) v += K[d + R] * src[j * nx + ii]; } tmp[j * nx + i] = v / S; }
    let mx = 0; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { let v = 0; for (let d = -R; d <= R; d++) { const jj = j + d; if (jj >= 0 && jj < ny) v += K[d + R] * tmp[jj * nx + i]; } o[j * nx + i] = v / S; mx = Math.max(mx, v / S); }
    for (let k = 0; k < o.length; k++) o[k] /= mx; return o;
  };
  const SIG = [4, 3, 2.2, 1.8], LV = SIG.map(sg => blur(cover, sg));
  const uv = (x, y) => [(x / RX + 1) / 2, (1 - y / RY) / 2];
  const world = (u, v) => [(2 * u - 1) * RX, (1 - 2 * v) * RY];
  const samp = (L, x, y) => {
    const [u, v] = uv(x, y); if (u < 0 || u > 1 || v < 0 || v > 1) return 0;
    const fx = clamp(u * nx - .5, 0, nx - 1), fy = clamp(v * ny - .5, 0, ny - 1), i = Math.min(nx - 2, Math.floor(fx)), j = Math.min(ny - 2, Math.floor(fy)), a = fx - i, b = fy - j;
    return (L[j * nx + i] * (1 - a) + L[j * nx + i + 1] * a) * (1 - b) + (L[(j + 1) * nx + i] * (1 - a) + L[(j + 1) * nx + i + 1] * a) * b;
  };
  const cell = (L, x, y) => { const [u, v] = uv(x, y); if (u < 0 || u >= 1 || v < 0 || v >= 1) return 0; return L[Math.floor(v * ny) * nx + Math.floor(u * nx)]; };
  /* the level in use: a position on the σ ladder, set per frame by cityAt(t) */
  let lev = 1;
  const dens = (x, y) => { const i = Math.min(SIG.length - 2, Math.floor(lev)), f = lev - i; return lerp(samp(LV[i], x, y), samp(LV[i + 1], x, y), f); };
  const h = 2 * RX / nx;   /* finite-difference step: one data tile */
  const grad = (x, y) => [(dens(x + h, y) - dens(x - h, y)) / (2 * h), (dens(x, y + h) - dens(x, y - h)) / (2 * h)];
  const hess = (x, y) => { const f0 = dens(x, y);
    return [(dens(x + h, y) - 2 * f0 + dens(x - h, y)) / (h * h), (dens(x + h, y + h) - dens(x + h, y - h) - dens(x - h, y + h) + dens(x - h, y - h)) / (4 * h * h), (dens(x, y + h) - 2 * f0 + dens(x, y - h)) / (h * h)]; };
  /* density peaks on a σ = 2.4 level: 3×3 maxima, strongest first, at least 0.42 apart */
  const L1 = blur(cover, 2.4), cand = [];
  for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const v = L1[j * nx + i]; let m = true; for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) if ((di || dj) && L1[(j + dj) * nx + i + di] > v) m = false; if (m && v > .2) cand.push([v, ...world((i + .5) / nx, (j + .5) / ny)]); }
  cand.sort((p, q) => q[0] - p[0]);
  /* the spacing scales with the box (it is smaller on a portrait screen), so the same centres are found */
  const sep = .42 * RX / (EXT * ratio), peaks = []; for (const c of cand) if (peaks.every(p => Math.hypot(p[1] - c[1], p[2] - c[2]) > sep)) peaks.push(c);
  const C = peaks.slice(0, 7).map(([v, x, y]) => [x, y, .05, v]);
  /* Hessian scale: |λ| at the 90th percentile on the middle level */
  lev = 1.5; const lam = []; for (let j = 0; j < ny; j += 2) for (let i = 0; i < nx; i += 2) { const [x, y] = world((i + .5) / nx, (j + .5) / ny), [a, b, c] = hess(x, y), tr = a + c, d = Math.sqrt(Math.max(tr * tr / 4 - (a * c - b * b), 0)); lam.push(Math.max(Math.abs(tr / 2 - d), Math.abs(tr / 2 + d))); }
  const hsc = Math.sqrt(pct(lam, .9)) * 1.1; lev = 1;
  /* the probe's path: from the lowest point within reach of the main peak, straight up to it */
  const P0 = C[0]; let lo = [1e9, P0[0], P0[1]];
  lev = 3; for (let k = 0; k < 400; k++) { const an = k * 2.39996, r = .25 + .55 * (k / 400); const x = P0[0] + r * Math.cos(an), y = P0[1] + r * Math.sin(an), [u, v] = uv(x, y); if (u > .05 && u < .95 && v > .05 && v < .95) { const f = dens(x, y); if (f < lo[0]) lo = [f, x, y]; } } lev = 1;
  const path = [[lo[1], lo[2]], [lerp(lo[1], P0[0], .45), lerp(lo[2], P0[1], .45)], [lerp(lo[1], P0[0], .8), lerp(lo[2], P0[1], .8)], [P0[0], P0[1]]];
  return { nx, ny, RX, RY, kmPer, uv, world, samp, cell, cover, cnt, dens, grad, hess, C, hsc, path, setLev: v => { lev = clamp(v, 0, SIG.length - 1); }, SIG, n: CITY.n };
})();
/* the Hessian scene walks the σ ladder from coarse to fine: a few broad caps split into the real centres */
const cityAt = t => { if (RC) RC.setLev(t < T.kde ? 3 * inout(span(t, T.hes + .6, T.hes + 3.0)) : 3); };
const centres = RC ? () => RC.C : centresS;
const densC = RC ? (C, x, y) => RC.dens(x, y) : densS, gradC = RC ? (C, x, y) => RC.grad(x, y) : gradS, hessC = RC ? (C, x, y) => RC.hess(x, y) : hessS;
const HSC = RC ? RC.hsc : 5.5;
const kmOf = w => RC ? w * RC.kmPer : null;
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
  const mag = clamp(Math.sqrt(Math.max(Math.abs(tr / 2 - d), Math.abs(tr / 2 + d))) / HSC);
  const col = dt < 0 ? mix3(LPAL.ink.map(v => v * .3), LPAL.hot, .35 + .65 * mag) : tr > 0 ? mix3(LPAL.ink.map(v => v * .25), LPAL.cool, .3 + .7 * mag) : mix3(LPAL.ink.map(v => v * .25), LPAL.a, .3 + .7 * mag);
  o[0] = f * .46 + .015; o[1] = f * 16; o[2] = smooth(.01, .08, Math.abs(f)); o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = mag;
}
/* 14 · kernel density: points drawn from that city, smoothed back with bandwidth h */
let KD = null;
function kdeInit() {
  const C = centresS(T.kde).filter(c => c[3] > 0), r = rng(77), pts = [];
  if (RC) for (const [u, v] of CITY.pts) pts.push(RC.world(u, v));   /* 140 real buildings */
  else {
    let fm = 0; for (let k = 0; k < 400; k++) fm = Math.max(fm, densS(C, (r() * 2 - 1) * 1.5, (r() * 2 - 1) * .9)); fm *= 1.2;
    while (pts.length < 140) { const x = (r() * 2 - 1) * 1.5, y = (r() * 2 - 1) * .9; if (r() * fm < densS(C, x, y)) pts.push([x, y]); }
  }
  const n = pts.length, mx = pts.reduce((a, p) => a + p[0], 0) / n, my = pts.reduce((a, p) => a + p[1], 0) / n;
  const sg = Math.sqrt((pts.reduce((a, p) => a + (p[0] - mx) ** 2 + (p[1] - my) ** 2, 0) / n) / 2), hs = sg * Math.pow(n, -1 / 6);
  /* integrated squared error against the true density on a coarse grid: one bandwidth per frame (kdeISE) */
  /* the truth: the synthetic density, or the count of all buildings per tile in the real city */
  const BX = RC ? RC.RX : 1.5, BY = RC ? RC.RY : .9, G = [], gx = 48, gy = 30, dA = (2 * BX / gx) * (2 * BY / gy); let Z = 0;
  for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) { const x = ((i + .5) / gx * 2 - 1) * BX, y = ((j + .5) / gy * 2 - 1) * BY, p = RC ? RC.cell(RC.cnt, x, y) : Math.max(densS(C, x, y), 0); G.push([x, y, p]); Z += p * dA; }
  KD = { pts, n, sg, hs, G, Z, dA, ise: [], hopt: hs, arr: pts.map((_, i) => .1 + .9 * i / n), iseAsync: !!WK };
  if (WK) WK.postMessage({ type: "ise", P: pts, G, Z, dA });
}
/* pure cores, shared by the main thread and the worker (the worker gets their source text) */
function kdeCore(P, Wt, h, XS, YS) {
  const h2 = 2 * h * h, cut = 9 * h * h, f = new Float32Array(XS.length * YS.length); let mx = 1e-9, k = 0;
  for (let j = 0; j < YS.length; j++) for (let i = 0; i < XS.length; i++, k++) {
    const x = XS[i], y = YS[j]; let v = 0;
    for (let q = 0; q < P.length; q++) { const w = Wt[q]; if (w <= 0) continue; const d2 = (x - P[q][0]) ** 2 + (y - P[q][1]) ** 2; if (d2 < cut) v += w * Math.exp(-d2 / h2); }
    f[k] = v; if (v > mx) mx = v;
  }
  return { f, mx };
}
function iseCore(P, G, Z, dA) {
  const n = P.length, out = [];
  for (let q = 0; q < 28; q++) { const h = .02 * Math.pow(20, q / 27); let e = 0;
    for (const [x, y, p] of G) { let f = 0; for (const [px, py] of P) f += Math.exp(-((x - px) ** 2 + (y - py) ** 2) / (2 * h * h)); f /= n * 2 * Math.PI * h * h; e += (f - p / Z) ** 2 * dA; }
    out.push([h, e]); }
  return out;
}
function kdeISE() {
  if (KD.iseAsync) return;
  const q = KD.ise.length; if (q >= 28) return;
  const h = .02 * Math.pow(20, q / 27); let e = 0;
  for (const [x, y, p] of KD.G) { let f = 0; for (const [px, py] of KD.pts) f += Math.exp(-((x - px) ** 2 + (y - py) ** 2) / (2 * h * h)); f /= KD.n * 2 * Math.PI * h * h; e += (f - p / KD.Z) ** 2 * KD.dA; }
  KD.ise.push([h, e]); if (KD.ise.length === 28) KD.hopt = KD.ise.reduce((a, b) => b[1] < a[1] ? b : a)[0];
}
/* explore overrides (null = the film's own choreography) */
const XP = { h: null, beta: null, delta: null };
const kdeH = t => XP.h !== null ? XP.h : KD ? keyAt([[0, .1], [1.1, .1], [1.8, .028], [2.7, .4], [3.4, KD.hopt]], t - T.kde) : .1;
const kdeW = (t, i) => popJ(((t - T.kde) - KD.arr[i]) / .25);
/* the KDE tiles: computed in the worker one frame behind (a pure function of h and the point weights), or here */
const XS = Float32Array.from({ length: HXN }, (_, i) => tileX(i)), YS = Float32Array.from({ length: HYN }, (_, j) => tileY(j));
function kdeField(t) {
  const h = kdeH(t), Wt = Float32Array.from(KD.pts, (_, q) => kdeW(t, q));
  if (WK) {
    if (!WQ.kdeBusy) { WQ.kdeBusy = true; WK.postMessage({ type: "kde", P: KD.pts, W: Wt, h, XS, YS }); }
    if (WQ.kde) { KTMP.set(WQ.kde.f); return WQ.kde.mx; }
  }
  const r = kdeCore(KD.pts, Wt, h, XS, YS); KTMP.set(r.f); return r.mx;
}
function kdeTile(k, mx, o) {
  const v = KTMP[k] / mx, col = v > .7 ? mix3(LPAL.a, LPAL.hot, (v - .7) / .3) : mix3(LPAL.ink.map(c => c * .25), LPAL.a, .3 + v);
  o[0] = v * .4 + .012; o[1] = v * 10; o[2] = smooth(.02, .1, v); o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = Math.sqrt(v);
}
/* 15 · Huff catchments: each tile splits its demand over the centres by size and distance */
const HUFFC = () => [LPAL.a, LPAL.cool, mix3(LPAL.a, LPAL.hot, .45), mix3(LPAL.cool, LPAL.ink, .3), mix3(LPAL.a, LPAL.cool, .5)];
const huffB = t => XP.beta !== null ? XP.beta : keyAt([[0, 1.1], [.6, 1.1], [2.0, 3.2], [2.8, 1.8], [3.8, 2.6]], t - T.huff);
function huffAt(C, beta, x, y) {
  let S = 0, best = 0, bi = 0; const P = [];
  for (let j = 0; j < Math.min(5, C.length); j++) { const v = Math.max(C[j][3], .02) * Math.pow(Math.hypot(x - C[j][0], y - C[j][1]) + .05, -beta); P.push(v); S += v; if (v > best) { best = v; bi = j; } }
  return [P.map(v => v / S), bi, best / S];
}
let SHARES = [0, 0, 0, 0, 0];
function huffTile(C, beta, x, y, o, pal, acc) {
  const [P, bi, pm] = huffAt(C, beta, x, y), D = Math.max(densC(C, x, y), 0);
  if (acc) for (let j = 0; j < P.length; j++) acc[j] += P[j] * D;
  const q = clamp((pm - .2) / .8), col = mix3(LPAL.ink.map(c => c * .25), pal[bi], .3 + .55 * q);
  o[0] = .02 + .32 * Math.pow(q, 1.3); o[1] = pm * 8; o[2] = .8; o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = .5 * q;
}
/* 16 · diffusion of a blocky density (the D∇²u of the governing form), explicit Euler, Neumann edges */
const LAP = { u: null, p: null, v: null, u0: null, steps: 0, acc: 0, added: 0, mass0: 0, sc: 0 };
const blockU = (C, i, j, seed) => { const bi = Math.floor(i / 2), bj = Math.floor(j / 2), hh = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7 + seed) * 43758.5453; return v - Math.floor(v); };
  const x = tileX(i), y = tileY(j); let d = 0; for (const [cx, cy, s, A] of C) if (A > 0) d += A * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (s * 3.2));
  return hh(bi, bj) < .22 ? 0 : clamp(d * 1.3) * (.3 + .95 * hh(bi + 7, bj + 3)); };
/* real city: new blocks are hashed lots (synthetic development, labelled) */
const blockR = (i, j, seed) => { const v = Math.sin(Math.floor(i / 2) * 127.1 + Math.floor(j / 2) * 311.7 + seed) * 43758.5453, h = v - Math.floor(v); return h < .22 ? 0 : .45 + .6 * h; };
function lapInit() {
  const C = centres(T.lap), u = new Float32Array(LN);
  /* the built area of each tile (real) or a blocky synthetic density */
  for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) u[k] = RC ? Math.min(RC.cell(RC.cover, tileX(i), tileY(j)), 1.3) : blockU(C, i, j, 1.7);
  LAP.u = u; LAP.p = u.slice(); LAP.v = u.slice(); LAP.u0 = u.slice(); LAP.mass0 = u.reduce((a, v) => a + v, 0);
}
const LAPNEW = { t: 2.3, c: RC ? RC.path[0] : [.95, .45], r: .36 };
function lapStep(t, dt) {
  if (!LAP.u) lapInit();
  const s = t - T.lap, u = LAP.u;
  /* new development: blocks drop onto one district at s = 1.9 and rise over 0.35 s */
  const want = popJ((s - LAPNEW.t) / .35);
  if (want > LAP.added) { const dk = want - LAP.added; LAP.added = want; const C = centres(T.lap);
    for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) { const d = Math.hypot(tileX(i) - LAPNEW.c[0], tileY(j) - LAPNEW.c[1]); if (d < LAPNEW.r) { const add = dk * (RC ? blockR(i, j, 9.3) : blockU(C, i, j, 9.3) * 1.4) * (1 - d / LAPNEW.r) ** .5; u[k] += add; LAP.p[k] += add; } } }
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
let HOMES = [[-.95, .45, .09, -.55], [-.6, -.55, .08, -.5], [.4, .62, .09, -.45], [.95, .05, .08, -.4]], JOBS = [[.05, .02, .06, .85], [.78, -.38, .05, .55]];
let RING = [[.05, .02, .32, .22], [-.7, .1, .08, -.18]];
/* real city: jobs on the two strongest density peaks, homes on the next four, the ring road round the first */
if (RC && RC.C.length >= 6) { const P = RC.C; JOBS = [[P[0][0], P[0][1], .06, .85], [P[1][0], P[1][1], .05, .55]];
  HOMES = [2, 3, 4, 5].map((q, k) => [P[q][0], P[q][1], .08 + .01 * (k & 1), -.55 + .05 * k]); RING = [[P[0][0], P[0][1], .32, .22], [P[2][0], P[2][1], .08, -.18]]; }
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
const divProbe = t => { if (probeOn()) return UP.w; const a = (t - T.div) * .9, c = RC ? RC.C[0] : [-.05, .05]; return [c[0] + .55 * Math.cos(a), c[1] + .38 * Math.sin(a)]; };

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

/* Ripley's K and L on the 140 points of scene 14: K̂(r) = A/(n(n−1)) Σ I(d ≤ r), L̂ = √(K̂/π); the envelope is the
   min/max of the same estimator over 99 patterns of complete spatial randomness in the same box (no edge
   correction on either side, so the comparison is fair) */
let RP = null;
/* L̂(r) at r = (b+1)/NB · RMAX, b = 0 … NB−1, without edge correction (pure; tested in tools/test_genesis.mjs) */
function ripleyL(P, A, NB, RMAX) {
  const n = P.length, c = new Float64Array(NB);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const d = Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]); if (d < RMAX) c[Math.floor(d / RMAX * NB)] += 2; }
  const L = new Float64Array(NB); let cum = 0; for (let b = 0; b < NB; b++) { cum += c[b]; L[b] = Math.sqrt(A * cum / (n * (n - 1)) / Math.PI); } return L;
}
function ripInit() {
  if (!KD) kdeInit();
  const BX = RC ? RC.RX : 1.5, BY = RC ? RC.RY : .9, A = 4 * BX * BY, n = KD.n, NB = 48, RMAX = .6;
  const Lof = P => ripleyL(P, A, NB, RMAX);
  const L = Lof(KD.pts), lo = new Float64Array(NB).fill(1e9), hi = new Float64Array(NB).fill(-1e9), r = rng(3141);
  for (let s = 0; s < 99; s++) { const P = Array.from({ length: n }, () => [(r() * 2 - 1) * BX, (r() * 2 - 1) * BY]), Ls = Lof(P); for (let b = 0; b < NB; b++) { lo[b] = Math.min(lo[b], Ls[b]); hi[b] = Math.max(hi[b], Ls[b]); } }
  let bs = 0; for (let b = 0; b < NB; b++) if (L[b] - (b + 1) / NB * RMAX > L[bs] - (bs + 1) / NB * RMAX) bs = b;
  const out = []; for (let b = 0; b < NB; b++) if (L[b] > hi[b]) out.push(b);
  RP = { A, n, NB, RMAX, L, lo, hi, rStar: (bs + 1) / NB * RMAX, lam: n / A, BX, BY, above: out.length, r: .04 };
}
const ripR = t => RP ? keyAt([[0, .04], [.9, .04], [2.5, .55], [3.3, RP.rStar]], t - T.rip) : .04;
const ripAt = (L, r) => { const q = clamp(r / RP.RMAX * RP.NB - 1, 0, RP.NB - 1), i = Math.min(RP.NB - 2, Math.floor(q)); return lerp(L[i], L[i + 1], q - i); };
/* each tile: the points within r of it against the CSR expectation λπr², as a Poisson z */
function ripTile(t, x, y, o) {
  const d = LPAL.ink.map(c => c * .25), r = RP.r, r2 = r * r, e = RP.lam * Math.PI * r2;
  if (Math.abs(x) > RP.BX || Math.abs(y) > RP.BY) { o[0] = .008; o[1] = 0; o[2] = 0; o[3] = d[0]; o[4] = d[1]; o[5] = d[2]; o[6] = .02; return; }
  let c = 0; for (const p of KD.pts) if ((p[0] - x) ** 2 + (p[1] - y) ** 2 <= r2) c++;
  const z = (c - e) / Math.sqrt(Math.max(e, .35)), q = clamp(Math.abs(z) / 5), col = mix3(d, z >= 0 ? (z > 4 ? mix3(LPAL.a, LPAL.hot, clamp((z - 4) / 4)) : LPAL.a) : LPAL.cool, .25 + .6 * q);
  o[0] = clamp(z, -1.5, 7) * .045 + .02; o[1] = z * 1.5; o[2] = .6; o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = .15 + .7 * q;
}
/* the rings of radius r round a few points */
function drawRip(t) {
  const a = W.L * up(t, T.rip, .5) * down(t, T.huff, .6); if (a <= .01 || !RP) return;
  const r = RP.r;
  for (let i = 0; i < KD.n; i += 9) { const [x, y] = KD.pts[i], gy = landY(t, x, y) + .015, ring = [];
    for (let k = 0; k <= 36; k++) { const an = k / 36 * 6.283; ring.push(project(MVP, x + r * Math.cos(an), gy, y + r * Math.sin(an))); }
    line(g, ring, PAL.cool, .55 * a, 1); }
}
/* rank–size: settlement clusters (buildings < 25 m apart join, City Clustering Algorithm) of the real city; without it,
   connected tiles of the synthetic density above 0.2 */
let ZP = null;
function zipfInit() {
  let S, RK = new Int32Array(LN);
  if (RC) { S = CITY.zipf; for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) RK[k] = RC.cell(CITY.crank, tileX(i), tileY(j)) | 0; }
  else {
    const C = centresS(T.zipf), D = new Float32Array(LN), lab = new Int32Array(LN).fill(-1), sz = [];
    for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) D[k] = densS(C, tileX(i), tileY(j));
    for (let k0 = 0; k0 < LN; k0++) { if (D[k0] <= .2 || lab[k0] >= 0) continue; const id = sz.length, st = [k0]; lab[k0] = id; let tot = 0;
      while (st.length) { const k = st.pop(), i = k % HXN, j = (k / HXN) | 0; tot += D[k]; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + di, jj = j + dj, kk = jj * HXN + ii; if (ii >= 0 && ii < HXN && jj >= 0 && jj < HYN && D[kk] > .2 && lab[kk] < 0) { lab[kk] = id; st.push(kk); } } }
      sz.push(tot); }
    const ord = sz.map((v, i) => i).sort((a, b) => sz[b] - sz[a]), rk = new Int32Array(sz.length); ord.forEach((c, r) => { rk[c] = r + 1; });
    S = ord.map(c => sz[c]); for (let k = 0; k < LN; k++) RK[k] = lab[k] >= 0 ? rk[lab[k]] : 0;
  }
  const N = S.length, X = S.map((_, r) => Math.log(r + 1)), Y = S.map(v => Math.log(v)), mx = X.reduce((a, v) => a + v, 0) / N, my = Y.reduce((a, v) => a + v, 0) / N;
  let sxy = 0, sxx = 0, syy = 0; for (let i = 0; i < N; i++) { sxy += (X[i] - mx) * (Y[i] - my); sxx += (X[i] - mx) ** 2; syy += (Y[i] - my) ** 2; }
  const zeta = -sxy / (sxx || 1), b0 = my + zeta * mx, r2 = sxy * sxy / ((sxx * syy) || 1);
  let rmax = 1; for (let k = 0; k < LN; k++) rmax = Math.max(rmax, RK[k]);
  ZP = { S, N, RK, zeta, b0, r2, lmax: Y[0], lmin: Y[N - 1], rmax, Y, zci: 1.96 * zeta * Math.sqrt(2 / N) };
}
/* settlements rise in rank order, each a plateau at log S_r; then the residual from the fitted line colours them */
const zipfRev = t => ZP ? Math.exp(Math.log(ZP.N) * clamp((t - T.zipf - .5) / 1.8)) : 1;
function zipfTile(t, k, o) {
  const d = LPAL.ink.map(c => c * .25), r = ZP.RK[k], s = t - T.zipf;
  if (!r) { o[0] = .008; o[1] = 0; o[2] = 0; o[3] = d[0]; o[4] = d[1]; o[5] = d[2]; o[6] = .02; return; }
  const ls = ZP.Y[r - 1], hq = (ls - ZP.lmin) / (ZP.lmax - ZP.lmin || 1), rise = popJ((s - .5 - 1.8 * Math.log(r) / Math.log(ZP.N)) / .4);
  const res = ls - (ZP.b0 - ZP.zeta * Math.log(r)), kr = smooth(2.3, 2.8, s);
  const c0 = r === 1 ? mix3(LPAL.a, LPAL.hot, .35) : mix3(d, r <= 10 ? LPAL.a : LPAL.ink, .3 + .5 * hq), c1 = mix3(d, res >= 0 ? LPAL.a : LPAL.cool, .3 + .6 * clamp(Math.abs(res) / .8)), col = mix3(c0, c1, kr);
  o[0] = .012 + (.02 + .42 * Math.pow(hq, 1.4)) * rise; o[1] = hq * 7; o[2] = .4; o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = (.15 + .5 * hq) * rise;
}

/* two cities on one ground: Ankara and İzmir in boxes of the same size (19.2 × 11.9 km), side by side as the
   camera sees them; each rises from its centre, then box grids from coarse to fine are laid over the tiles.
   The plate's N(ε) is counted on the occupied 25 m cells (tools/fetch_city.py); the tile boxes illustrate it.
   Without both cities the comparison is between two synthetic cities, counted on the tiles, and says so. */
let CP = null;
/* least squares with the slope's standard error and a 95 % interval (Student t, Cornish–Fisher for the quantile) */
const tq975 = df => { const z = 1.959964, z3 = z ** 3, z5 = z ** 5; return z + (z3 + z) / (4 * df) + (5 * z5 + 16 * z3 + 3 * z) / (96 * df * df); };
function olsFit(X, Y) {
  const n = X.length, mx = X.reduce((a, v) => a + v, 0) / n, my = Y.reduce((a, v) => a + v, 0) / n;
  let sxy = 0, sxx = 0, syy = 0; for (let i = 0; i < n; i++) { sxy += (X[i] - mx) * (Y[i] - my); sxx += (X[i] - mx) ** 2; syy += (Y[i] - my) ** 2; }
  const b = sxy / (sxx || 1), a = my - b * mx, ssr = Math.max(0, syy - b * sxy), se = n > 2 ? Math.sqrt(ssr / (n - 2) / (sxx || 1)) : NaN;
  return { b, a, se, ci: n > 2 ? tq975(n - 2) * se : NaN, r2: sxx && syy ? sxy * sxy / (sxx * syy) : 1, n };
}
const olsSlope = (X, Y) => { const n = X.length, mx = X.reduce((a, v) => a + v, 0) / n, my = Y.reduce((a, v) => a + v, 0) / n; let sxy = 0, sxx = 0; for (let i = 0; i < n; i++) { sxy += (X[i] - mx) * (Y[i] - my); sxx += (X[i] - mx) ** 2; } const b = sxy / (sxx || 1); return [b, my - b * mx]; };
function citiesInit() {
  const g = .16, ratio = 1.6, ry = Math.min((2 * EXT - g) / 4, EXT * SA / ratio * .96), rx = ry * ratio, real = !!(CITY && CITY2);
  const pct = (a, q) => { const b = Float32Array.from(a).sort(); return b[Math.min(b.length - 1, Math.floor(q * b.length))] || 1; };
  const mk = (cover, nx, ny, name, n, box, zipf, side, unit) => {
    /* occupancy of the tile boxes 8, 4, 2, 1 for the drawing */
    const occ = [8, 4, 2, 1].map(b => { const m = new Uint8Array(Math.ceil(nx / b) * Math.ceil(ny / b)), w = Math.ceil(nx / b); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (cover[j * nx + i] > .05) m[((j / b) | 0) * w + ((i / b) | 0)] = 1; return { b, w, m }; });
    const fd = olsFit(box.map(e => Math.log(1 / e[0])), box.map(e => Math.log(e[1]))), [zs] = olsSlope(zipf.map((_, r) => Math.log(r + 1)), zipf.map(v => Math.log(v)));
    /* D₀: OLS slope ± t·SE over the box sizes; ζ: ± 1.96·ζ√(2/n), the Gabaix–Ibragimov standard error (rank data are not independent) */
    return { cover, nx, ny, name, n, box, zipf, D0: fd.b, D0ci: fd.ci, zeta: -zs, zci: 1.96 * -zs * Math.sqrt(2 / zipf.length), c: [0, side ? ry + g / 2 : -(ry + g / 2)], side, occ, unit };
  };
  let A, B;
  if (real) {
    const cv = C => { const p = pct(C.area, .99); return Float32Array.from(C.area, v => Math.min(1.3, v / p)); };
    A = mk(cv(CITY), CITY.nx, CITY.ny, CITY.name, CITY.n, CITY.box, CITY.zipf, 0, "m");
    B = mk(cv(CITY2), CITY2.nx, CITY2.ny, CITY2.name, CITY2.n, CITY2.box, CITY2.zipf, 1, "m");
  } else {
    /* two synthetic cities: the polycentric one, and the same centres turned and rescaled */
    const nx = 72, ny = 45, syn = (rot, sc) => { const C = centresS(T.cities), o = new Float32Array(nx * ny);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = ((i + .5) / nx * 2 - 1) * 1.5, y = -((j + .5) / ny * 2 - 1) * .9, c = Math.cos(rot), s_ = Math.sin(rot), u = (x * c - y * s_) / sc, v = (x * s_ + y * c) / sc; o[j * nx + i] = clamp(densS(C, u, v) * 1.2, 0, 1.3); } return o; };
    const stats = cover => { const box = [1, 2, 4, 8, 16].map(b => { const S = new Set(); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (cover[j * nx + i] > .2) S.add(((j / b) | 0) * 1000 + ((i / b) | 0)); return [b, Math.max(1, S.size)]; });
      const lab = new Int32Array(nx * ny).fill(-1), sz = []; for (let k0 = 0; k0 < nx * ny; k0++) { if (cover[k0] <= .2 || lab[k0] >= 0) continue; const st = [k0], id = sz.length; lab[k0] = id; let tot = 0;
        while (st.length) { const k = st.pop(), i = k % nx, j = (k / nx) | 0; tot += cover[k]; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + di, jj = j + dj, kk = jj * nx + ii; if (ii >= 0 && ii < nx && jj >= 0 && jj < ny && cover[kk] > .2 && lab[kk] < 0) { lab[kk] = id; st.push(kk); } } } sz.push(tot); }
      sz.sort((a, b) => b - a); return { box, zipf: sz.length > 1 ? sz : [1, .5] }; };
    const ca = syn(0, 1), cb = syn(2.1, .8), sa = stats(ca), sb = stats(cb);
    A = mk(ca, nx, ny, L3("synthetic A", "sentetik A", "synthetisch A"), 0, sa.box, sa.zipf, 0, "tile");
    B = mk(cb, nx, ny, L3("synthetic B", "sentetik B", "synthetisch B"), 0, sb.box, sb.zipf, 1, "tile");
  }
  CP = { A, B, rx, ry, real };
}
const cityIdx = (C, x, y) => { const u = (x - C.c[0]) / (2 * CP.rx) + .5, v = .5 - (y - C.c[1]) / (2 * CP.ry); if (u < 0 || u >= 1 || v < 0 || v >= 1) return -1; return Math.floor(v * C.ny) * C.nx + Math.floor(u * C.nx); };
/* the box level on the tiles: −1 before, then 8, 4, 2, 1 tiles, half a second each */
const cityLevel = t => { const s = t - T.cities; return s < 1.45 ? -1 : Math.min(3, Math.floor((s - 1.45) / .5)); };
function citiesTile(t, x, y, o) {
  const d = LPAL.ink.map(c => c * .25), s = t - T.cities;
  let C = null, k = -1; for (const Q of [CP.A, CP.B]) { k = cityIdx(Q, x, y); if (k >= 0) { C = Q; break; } }
  if (!C) { o[0] = .006; o[1] = 0; o[2] = 0; o[3] = d[0]; o[4] = d[1]; o[5] = d[2]; o[6] = .02; return; }
  const v = C.cover[k], hue = C.side ? LPAL.cool : LPAL.a, rise = popJ((s * 1.15 - .3 * C.side - Math.hypot(x - C.c[0], y - C.c[1]) * 1.25 + .2) / .6);
  /* empty tiles (the gulf, parks, fields) stay dark and low */
  let col = v > .02 ? mix3(d, hue, .22 + .62 * Math.sqrt(Math.min(v, 1))) : d.map(c => c * .45), lift = 0;
  const lv = cityLevel(t);
  if (lv >= 0) {
    const L = C.occ[lv], i = k % C.nx, j = (k / C.nx) | 0, bi = (i / L.b) | 0, bj = (j / L.b) | 0, on = L.m[bj * L.w + bi], f = clamp((s - 1.45 - lv * .5) / .5);
    col = on ? mix3(col, mix3(hue, LPAL.hot, .25), .35 * ((bi + bj) & 1 ? .6 : 1) * (1 - .5 * f)) : mix3(col, d, .5);
    lift = on ? .025 * (1 - f) : 0;
  }
  const empty = v <= .02;
  o[0] = (.012 + .3 * Math.pow(Math.min(v, 1.3), .85)) * rise + lift; o[1] = empty ? 0 : v * 8; o[2] = empty ? 0 : .6; o[3] = col[0]; o[4] = col[1]; o[5] = col[2]; o[6] = empty ? .02 : (.12 + .5 * Math.min(v, 1)) * rise;
}
/* the names over the two boxes and a north arrow on each */
function drawCities(t) {
  const a = W.L * up(t, T.cities + .3, .5) * down(t, T.lap, .5); if (a <= .01 || !CP) return;
  g.save(); g.font = "500 11px " + getComputedStyle(html).getPropertyValue("--font-mono"); g.textAlign = "center";
  for (const C of [CP.A, CP.B]) {
    /* the name over the box's far edge (the camera looks along +x here), kept clear of the HUD lines */
    const q = project(MVP, C.c[0] + CP.rx + .08, .05, C.c[1]), p = [clamp(q[0], 120, VW - 120), clamp(q[1] - 10, 132, VH - 160)], col = C.side ? PAL.cool : PAL.a;
    g.fillStyle = rgba(col, a); g.fillText(C.name.toLocaleUpperCase(["en", "tr", "de"][LANG]), p[0], p[1]);
    if (C.n) { g.fillStyle = rgba(PAL.ink, .7 * a); g.fillText(`${C.n.toLocaleString(["en-US", "tr-TR", "de-DE"][LANG])} ${L3("buildings", "bina", "Gebäude")}`, p[0], p[1] + 14); }
    const n0 = project(MVP, C.c[0] + CP.rx - .12, .03, C.c[1] - CP.ry + .2), n1 = project(MVP, C.c[0] + CP.rx - .12, .03, C.c[1] - CP.ry + .06);
    line(g, [n0, n1], PAL.ink, .7 * a, 1.2); g.fillStyle = rgba(PAL.ink, .7 * a); g.fillText(L3("N", "K", "N"), n1[0] + (n1[0] - n0[0]) * .6, n1[1] + (n1[1] - n0[1]) * .6 + 4);
  }
  g.restore();
}

/* one frame of the land: the current reading, morphing from the previous one in a travelling wave of tiles */
const LSC = ["hes", "kde", "rip", "huff", "zipf", "cities", "lap", "div", "lisa"];
function landStep(t, dt) {
  if (t >= T.phase && !KD) kdeInit();
  if (t >= T.kde && !RP) ripInit();
  if (t >= T.rip && !ZP) zipfInit();
  if (t >= T.zipf && !CP) citiesInit();
  if (KD) kdeISE();
  if (t >= T.lap && t < T.cls + 1) lapStep(t, dt);
}
function landScene(id, t, pre) {
  const C = centres(t), o = [0, 0, 0, 0, 0, 0, 0], out = LBUF[pre ? 1 : 0];
  let mx = 0, sc = 0, pal = null, beta = 0, acc = null;
  if (id === "kde") { if (!KD) kdeInit(); mx = kdeField(t); }
  if (id === "rip") { if (!RP) ripInit(); RP.r = ripR(t); }
  if (id === "zipf" && !ZP) zipfInit();
  if (id === "cities" && !CP) citiesInit();
  if (id === "huff") { pal = HUFFC(); beta = huffB(t); acc = [0, 0, 0, 0, 0]; }
  if (id === "lap") { if (!LAP.u) lapInit(); for (let j = 0; j < HYN; j++) for (let i = 0; i < HXN; i++) sc = Math.max(sc, Math.abs(lapOf(LAP.v, i, j))); LAP.sc = LAP.sc ? lerp(LAP.sc, sc, .12) : sc; sc = Math.max(LAP.sc * .6, 1e-4); }
  for (let j = 0, k = 0; j < HYN; j++) for (let i = 0; i < HXN; i++, k++) {
    const x = tileX(i), y = tileY(j);
    if (id === "hes") hesTile(t, x, y, C, o); else if (id === "kde") kdeTile(k, mx, o); else if (id === "huff") huffTile(C, beta, x, y, o, pal, acc); else if (id === "lap") lapTile(i, j, k, sc, o); else if (id === "lisa") lisaTile(t, k, o); else if (id === "rip") ripTile(t, x, y, o); else if (id === "zipf") zipfTile(t, k, o); else if (id === "cities") citiesTile(t, x, y, o); else divTile(t, x, y, o);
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
  const HP = RC ? RC.path : HPATH, C = centres(t), q = inout(span(t, T.hes + 1.1, T.kde - .2)) * (HP.length - 1), i = Math.min(HP.length - 2, Math.floor(q)), f = q - i;
  const [x, y] = probeOn() ? UP.w : [lerp(HP[i][0], HP[i + 1][0], f), lerp(HP[i][1], HP[i + 1][1], f)];
  const H = hessC(C, x, y), h = RC ? 2 * RC.RX / RC.nx : 1e-4, gxp = gradC(C, x + h, y), gxm = gradC(C, x - h, y), gyp = gradC(C, x, y + h), gym = gradC(C, x, y - h);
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
let flipAt = null, flipOrigin = [VW / 2, VH / 2], flipRate = 1;
const flipProg = t => flipAt === null ? 0 : (t - flipAt) * flipRate;
const FLIP_TOTAL = 2.05;   /* seconds of the iris at rate 1 */
const surfAlpha = t => Math.PI / 2 * (1 - inout(span(t, T.minimal + .4, T.mobius - .3)));
/* the screen-sized targets; rebuilt when the resolution steps (dynamic DPR, see perfFrame) */
let scene, finalT, depthRB, bw, bh, cw, ch, bA, bB, cA, cB, curDPR = 0;
function buildTargets(dpr) {
  for (const q of [scene, finalT, bA, bB, cA, cB]) if (q) { gl.deleteTexture(q.tex); gl.deleteFramebuffer(q.fb); }
  if (depthRB) gl.deleteRenderbuffer(depthRB);
  curDPR = dpr; cv.width = Math.round(VW * dpr); cv.height = Math.round(VH * dpr);
  const RT = (w, h) => target(w, h, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE);
  scene = RT(cv.width, cv.height); finalT = RT(cv.width, cv.height);
  depthRB = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, depthRB);
  gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, cv.width, cv.height);
  gl.bindFramebuffer(gl.FRAMEBUFFER, scene.fb); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depthRB);
  bw = Math.max(2, cv.width >> 2); bh = Math.max(2, cv.height >> 2); cw = Math.max(2, cv.width >> 3); ch = Math.max(2, cv.height >> 3);
  bA = RT(bw, bh); bB = RT(bw, bh); cA = RT(cw, ch); cB = RT(cw, ch);
}
/* scene changes outside the land's own morphs: the relief turns into a 3D mosaic that travels out from the centre */
const MOS = { at: -1e9, si: -1 };
const LANDI = () => [ORDER.indexOf("kde"), ORDER.indexOf("lisa")];
buildTargets(DPR);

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
/* the change classes for a threshold δ (0.1 in the manuscript; the explore slider can move it) */
let CLSRC = null;
function classesFor(delta) {
  if (!CLSRC || !CL) return;
  const { U1, dlt } = CLSRC, K = new Float32Array(UW * UH * 4); let nd = 0, ns = 0, ng = 0;
  for (let i = 0; i < UW * UH; i++) {
    const d = dlt[i], settled = U0[i] > .02 || U1[i] > .02, c = d < -delta ? 0 : d > delta ? 1 : .5;
    K[i * 4] = c; K[i * 4 + 1] = settled ? 1 : 0; K[i * 4 + 2] = d; K[i * 4 + 3] = U1[i];
    if (settled) { if (c === 0) nd++; else if (c === 1) ng++; else ns++; }
  }
  gl.bindTexture(gl.TEXTURE_2D, kTex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, UW, UH, gl.RGBA, gl.FLOAT, K);
  const tot = nd + ns + ng || 1; Object.assign(CL, { d: nd / tot, s: ns / tot, g: ng / tot, n: tot, delta });
}
function classify() {
  const U1 = readU();
  const dlt = new Float32Array(UW * UH);
  for (let i = 0; i < UW * UH; i++) dlt[i] = U1[i] - U0[i];
  CLSRC = { U1, dlt };
  /* Moran's I with rook contiguity on a 2× decimated grid */
  const w = UW >> 1, h = UH >> 1, x = new Float32Array(w * h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) x[j * w + i] = dlt[(j * 2) * UW + i * 2];
  const n = w * h; let mean = 0; for (const v of x) mean += v; mean /= n;
  let num = 0, den = 0, S0 = 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const a = x[j * w + i] - mean; den += a * a;
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= w || jj >= h) continue; num += a * (x[jj * w + ii] - mean); S0++; }
  }
  CL = { I: n / S0 * num / (den || 1), d: 0, s: 0, g: 0, n: 0, delta: .1 };
  classesFor(XP.delta ?? .1);
  if (WK) { WQ.lisa = { id: ++WQ.lisaId, dlt, U0, U1 }; WK.postMessage({ type: "lisa", id: WQ.lisaId, dlt, U0, U1 }); }
  else LISA = lisaFrom(dlt, U0, U1);
}
/* local Moran on the tile grid: z of Δu over settled tiles, rook W row-standardised, 99 conditional permutations */
let LISA = null;
/* ---------------- the worker: KDE tiles, the ISE sweep and the LISA permutations off the main thread ---------------- */
let WK = null;
const WQ = { kde: null, kdeBusy: false, lisaId: 0, lisa: null };
function workerDown() {
  WK = null; WQ.kdeBusy = false;
  if (KD && KD.iseAsync && KD.ise.length < 28) { KD.iseAsync = false; KD.ise = []; }
  if (WQ.lisa && CL) { const q = WQ.lisa; WQ.lisa = null; LISA = lisaFrom(q.dlt, q.U0, q.U1); }
}
if (!qs.has("gxnoworker")) try {   /* ?gxnoworker keeps everything on the main thread (for comparison) */
  const src = `"use strict";const rng = ${rng};let LN, HXN, HYN, UW, UH;${kdeCore}${iseCore}${lisaFrom}
onmessage = e => { const m = e.data;
  if (m.type === "init") { ({ LN, HXN, HYN, UW, UH } = m); return; }
  if (m.type === "kde") { const r = kdeCore(m.P, m.W, m.h, m.XS, m.YS); postMessage({ type: "kde", f: r.f, mx: r.mx }, [r.f.buffer]); }
  else if (m.type === "ise") postMessage({ type: "ise", ise: iseCore(m.P, m.G, m.Z, m.dA) });
  else if (m.type === "lisa") postMessage({ type: "lisa", id: m.id, L: lisaFrom(m.dlt, m.U0, m.U1) });
};`;
  const url = URL.createObjectURL(new Blob([src], { type: "text/javascript" }));
  WK = new Worker(url); URL.revokeObjectURL(url);
  WK.postMessage({ type: "init", LN, HXN, HYN, UW, UH });
  WK.onmessage = e => { const m = e.data;
    if (m.type === "kde") { WQ.kde = m; WQ.kdeBusy = false; }
    else if (m.type === "ise" && KD) { KD.ise = m.ise; KD.hopt = m.ise.reduce((a, b) => b[1] < a[1] ? b : a)[0]; }
    else if (m.type === "lisa" && WQ.lisa && m.id === WQ.lisa.id) { WQ.lisa = null; if (CL) LISA = m.L; } };
  WK.onerror = e => { e.preventDefault(); try { WK.terminate(); } catch (er) {} workerDown(); };
} catch (e) { WK = null; }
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
  /* Getis–Ord Gi*: the binary rook neighbourhood plus the tile itself, as a z score (Getis & Ord 1992, Ord & Getis 1995) */
  const xs = idx.map(k => x[k]), xb = xs.reduce((a, v) => a + v, 0) / n, S = Math.sqrt(xs.reduce((a, v) => a + v * v, 0) / n - xb * xb) || 1;
  let ghot = 0, gcold = 0; const gi = new Float32Array(LN).fill(NaN);
  for (const k of idx) {
    const i = k % HXN, j = (k / HXN) | 0; let sw = 1, sx = x[k];
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= HXN || jj >= HYN) continue; const kk = jj * HXN + ii; if (!isNaN(z[kk])) { sw++; sx += x[kk]; } }
    const g = (sx - xb * sw) / (S * Math.sqrt((n * sw - sw * sw) / (n - 1)));
    gi[k] = g; if (g > 1.96) ghot++; else if (g < -1.96) gcold++;
  }
  return { z, lag, I, p, quad, idx, n: nv, Ig: sI / (sZ || 1), cnts, pts: pts.slice(0, 900), I95, perm: Float32Array.from(idx.map(k => z[k])), gi, ghot, gcold };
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
  [T.hes + 1.6, 36, 4.05, 1.0, .05, .05, .16], [T.kde + 1.9, 48, 4.3, .98, .05, .04, .16], [T.rip + 1.9, 56, 4.45, 1.12, .05, .03, .16], [T.huff + 1.9, 52, 4.6, 1.26, .04, .03, .16],
  [T.zipf + 1.9, 32, 4.75, 1.06, .06, .07, .16], [T.cities + 1.9, 58, 4.82, 1.14, .02, .03, .16], [T.lap + 1.9, 40, 4.9, 1.1, .05, .05, .16], [T.div + 1.9, 50, 5.2, 1.06, .04, 0, .15], [T.lisa + 2.0, 60, 5.33, 1.22, .04, 0, .15],
  [T.cls + 1.0, 36, 5.45, 1.02, .04, 0, .14], [T.cls + 2.5, 26, 5.85, .9, .1, .02, .14], [T.cls + 3.9, 50, 6.1, 1.08, .04, 0, .1],
  [T.fractal + .9, 89.9, 6.2832, 1, 0], [T.formb, 89.9, 6.2832, 1, 0], [T.r1, 54, 5.86, .9, .12], [T.end + 4, 51, 5.66, .92, .1]
];
let MVP, EYE, TILT = 0, HGT = 0, camAz = 0, camEl = 0, camZoom = 1;
/* portrait screens: the field is taller than wide, so the camera steps back to keep it in frame */
const PORTRAIT = ASPECT < 1.2 ? Math.pow(1.2 / ASPECT, .25) : 1;
/* the camera rides a spline through the keys: cubic Hermite with Catmull–Rom tangents (non-uniform knots),
   limited Fritsch–Carlson style so a held key or a turning point never overshoots; velocity is continuous */
const KT = KEYS.map(k => k[0]), KV = KEYS.map(k => [k[1], k[2], k[3], k[4], k[5] || 0, k[6] || 0]);
const KM = KV.map((v, i) => v.map((_, c) => {
  if (i === 0 || i === KV.length - 1) return 0;
  const d0 = (KV[i][c] - KV[i - 1][c]) / (KT[i] - KT[i - 1] || 1e-6), d1 = (KV[i + 1][c] - KV[i][c]) / (KT[i + 1] - KT[i] || 1e-6);
  if (d0 * d1 <= 0) return 0;
  const m = (KV[i + 1][c] - KV[i - 1][c]) / (KT[i + 1] - KT[i - 1]);
  return Math.sign(m) * Math.min(Math.abs(m), 3 * Math.abs(d0), 3 * Math.abs(d1));
}));
function camAt(t) {
  let i = 0; while (i < KT.length - 2 && t >= KT[i + 1]) i++;
  const h = KT[i + 1] - KT[i] || 1e-6, u = clamp((t - KT[i]) / h), u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  return KV[i].map((a, c) => h00 * a + h10 * h * KM[i][c] + h01 * KV[i + 1][c] + h11 * h * KM[i + 1][c]);
}
function camera(t) {
  const [e0, a0, d_, tz, ty, sx] = camAt(t), held = e0 < 89;
  const elD = clamp(e0 + (held ? camEl : 0), 8, 89.9), el = elD * Math.PI / 180, az = a0 + camAz, d = D0 * d_ * camZoom * PORTRAIT;
  EYE = [d * Math.cos(el) * Math.sin(az), d * Math.sin(el) + ty, d * Math.cos(el) * Math.cos(az) + tz];
  MVP = mul(PROJ, lookAt(EYE, [0, ty, tz], [0, 1, 0]));
  if (sx) for (let c = 0; c < 4; c++) MVP[c * 4] += sx * MVP[c * 4 + 3];   /* lens shift */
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
  cityAt(t);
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
  f1("JX", JXN); f1("JY", JYN); f1("HX", HXN); f1("HY", HYN); f1("fogS", PORTRAIT * camZoom);
  /* the mosaic: started by a scene change that the land's own tile morph does not already carry */
  { const si = sceneAt(t), [l0, l1] = LANDI();
    if (si !== MOS.si) { const land = si >= l0 && si <= l1 && MOS.si >= l0 - 1 && MOS.si <= l1 && Math.abs(si - MOS.si) === 1;
      if (MOS.si >= 0 && !land && flipAt === null) MOS.at = t; MOS.si = si; }
    f1("mzP", clamp((t - MOS.at) / 1.35, 0, 1)); f1("MZX", 46); f1("MZY", Math.round(46 / SA)); }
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
  { const th = html.getAttribute("data-theme"); gl.uniform1f(cu.grade, th === "light" ? 1 : th === "forge" ? 2 : 0); gl.uniform1f(cu.tm, PAL.paper ? 0 : 1); gl.uniform1f(cu.gon, NOGRADE ? 0 : 1); }
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  gl.activeTexture(gl.TEXTURE0);
  if (flipping) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const ru = PR.reveal.u; gl.useProgram(PR.reveal.p);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, finalT.tex); gl.uniform1i(ru.s, 0);
    gl.uniform2f(ru.org, flipOrigin[0] / VW, 1 - flipOrigin[1] / VH); gl.uniform1f(ru.k, clamp(flipProg(t) / FLIP_TOTAL));
    gl.uniform1f(ru.asp, ASPECT); gl.uniform1f(ru.paper, PAL.paper); gl.uniform3fv(ru.sig, Cc.a);
    gl.bindVertexArray(quad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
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
  const aRing = a * down(t, T.rip, .4);
  g.save(); g.globalCompositeOperation = ADD();
  for (let i = 0; i < KD.n; i++) {
    const s = (t - T.kde) - KD.arr[i]; if (s < -.35) continue;
    const [x, y] = KD.pts[i], fall = Math.max(0, -s) / .35, gy = landY(t, x, y), p = project(MVP, x, gy + .01 + fall * fall * .6, y);
    if (s < 0) { const q = project(MVP, x, gy + .01 + (fall * fall + .12) * .6, y); line(g, [q, p], hot(), .5 * a * (1 - fall), 1); }
    g.fillStyle = rgba(s < .3 ? hot() : PAL.ink, a * (s < 0 ? 1 - fall : .85)); g.beginPath(); g.arc(p[0], p[1], s < .3 ? 2.6 : 1.7, 0, 6.283); g.fill();
  }
  /* the current bandwidth, drawn as a ring on the ground at the main centre */
  const h = kdeH(t), C0 = centres(t)[0], ring = []; for (let k = 0; k <= 48; k++) { const an = k / 48 * 6.283; ring.push(project(MVP, C0[0] + h * Math.cos(an), .01, C0[1] + h * Math.sin(an))); }
  if (aRing > .01) line(g, ring, PAL.cool, .8 * aRing, 1.2);
  drawRip(t);
  g.restore();
}
/* Huff: centre rings sized by S, shoppers flowing to the winning centre */
function drawHuff(t) {
  const a = W.L * up(t, T.huff, .5) * down(t, T.zipf, .6); if (a <= .01) return;
  const C = centres(t), pal = [PAL.a, PAL.cool, PAL.hot, PAL.cool, PAL.a];
  g.save(); g.globalCompositeOperation = ADD();
  for (let j = 0; j < Math.min(5, C.length); j++) { const [x, y, , S] = C[j], R = .03 + .07 * clamp(S), gy = landY(t, x, y) + .02, ring = [];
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
    read: t => KD ? [`h = ${kdeH(t).toFixed(3)}${RC ? ` ≈ ${Math.round(kmOf(kdeH(t)) * 1000)} m` : ""} · h_ISE = ${KD.hopt.toFixed(3)}`, `n = ${KD.n} · Silverman h* = ${KD.hs.toFixed(3)} ${L3("(too wide)", "(geniş)", "(zu breit)")}`] : ["", ""] },
  huff: { rows: () => { const pal = [PAL.a, PAL.cool, PAL.hot, PAL.cool, PAL.a], mx = Math.max(...SHARES, 1e-6); return SHARES.map((v, j) => [`S${"₁₂₃₄₅"[j]} · ${(v * 100).toFixed(1)}%`, v / mx, pal[j]]); },
    title: L3("share of demand E_j / ΣD", "talep payı E_j / ΣD", "Nachfrageanteil E_j / ΣD"),
    read: t => [`β = ${huffB(t).toFixed(2)} · α = 1`, RC ? L3("D = Ankara built area · S = peak height", "D = Ankara yapılı alanı · S = tepe yüksekliği", "D = bebaute Fläche Ankara · S = Gipfelhöhe") : L3("D = density of scene 13 · S = peak height", "D = 13. sahnenin yoğunluğu · S = tepe yüksekliği", "D = Dichte aus Szene 13 · S = Gipfelhöhe")] },
  rip: { title: L3("L(r) − r · envelope of 99 CSR", "L(r) − r · 99 CSR zarfı", "L(r) − r · Hülle aus 99 CSR"), ax: [RC ? `r · 0–${(.6 * RC.kmPer).toFixed(1)} km` : "r", "L − r"],
    draw: (t, B) => { if (!RP) return; const { NB, RMAX, L, lo, hi } = RP, rr = b => (b + 1) / NB * RMAX;
      let y0 = 0, y1 = 0; for (let b = 0; b < NB; b++) { y0 = Math.min(y0, lo[b] - rr(b)); y1 = Math.max(y1, L[b] - rr(b), hi[b] - rr(b)); }
      const X = r => B.X(r / RMAX), Y = v => B.Y(.06 + .88 * (v - y0) / (y1 - y0 || 1)), cut = RP.r;
      g.fillStyle = rgba(PAL.cool, .22); g.beginPath(); for (let b = 0; b < NB; b++) g.lineTo(X(rr(b)), Y(hi[b] - rr(b))); for (let b = NB - 1; b >= 0; b--) g.lineTo(X(rr(b)), Y(lo[b] - rr(b))); g.closePath(); g.fill();
      g.strokeStyle = PAL.css.rule; g.beginPath(); g.moveTo(X(0), Y(0)); g.lineTo(X(RMAX), Y(0)); g.stroke();
      g.strokeStyle = PAL.css.sig; g.lineWidth = 1.5; g.beginPath(); for (let b = 0; b < NB && rr(b) <= cut + RMAX / NB; b++) g.lineTo(X(rr(b)), Y(L[b] - rr(b))); g.stroke();
      const v = ripAt(L, cut) - cut; g.fillStyle = PAL.css.sig; g.beginPath(); g.arc(X(cut), Y(v), 3.2, 0, 6.283); g.fill();
    },
    read: t => { if (!RP) return ["", ""]; const r = RP.r, v = ripAt(RP.L, r) - r, hi = ripAt(RP.hi, r) - r, km = w => RC ? `${(w * RC.kmPer).toFixed(2)} km` : w.toFixed(3);
      return [`r = ${km(r)} · L − r = ${km(v)}`, `${v > hi ? L3("clustered", "kümelenmiş", "geclustert") : L3("within CSR", "CSR içinde", "innerhalb CSR")} · r* = ${km(RP.rStar)}`]; } },
  zipf: { title: L3("rank–size · log S_r against log r", "sıra–büyüklük · log S_r ve log r", "Rang–Größe · log S_r gegen log r"), ax: ["log r", "log S"],
    draw: (t, B) => { if (!ZP) return; const { N, Y: Ys, lmin, lmax } = ZP, X = r => B.X(Math.log(r) / Math.log(N)), Y = v => B.Y(.06 + .88 * (v - lmin) / (lmax - lmin || 1)), R = zipfRev(t);
      g.fillStyle = PAL.css.sig; for (let r = 1; r <= N && r <= R; r++) { const p = X(r), q = Y(Ys[r - 1]); g.fillRect(p - 1.2, q - 1.2, 2.4, 2.4); }
      const kl = span(t, T.zipf + 2.2, T.zipf + 2.8); if (kl > 0) { g.strokeStyle = rgba(PAL.cool, .95); g.lineWidth = 1.4; g.beginPath(); g.moveTo(X(1), Y(ZP.b0)); const re = Math.exp(Math.log(N) * kl); g.lineTo(X(re), Y(ZP.b0 - ZP.zeta * Math.log(re))); g.stroke(); } },
    read: t => { if (!ZP) return ["", ""]; const S1 = RC ? `${(ZP.S[0] / 1e6).toFixed(2)} km²` : ZP.S[0].toFixed(1);
      return [`ζ = ${ZP.zeta.toFixed(2)} ± ${ZP.zci.toFixed(2)} · S₁ = ${S1}`, `${L3("OLS", "EKK", "KQ")} · r² = ${ZP.r2.toFixed(3)} · n = ${ZP.N}${RC ? ` ${L3("of", "/", "von")} ${CITY.clusters.toLocaleString(["en-US", "tr-TR", "de-DE"][LANG])}` : ""}`]; } },
  cities: { title: L3("box counting · log N against log 1/ε", "kutu sayma · log N ve log 1/ε", "Box-Counting · log N gegen log 1/ε"), ax: ["log 1/ε", "log N"],
    draw: (t, B) => { if (!CP) return; const all = [...CP.A.box, ...CP.B.box], xs = all.map(e => Math.log(1 / e[0])), ys = all.map(e => Math.log(e[1]));
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), X = v => B.X(.04 + .92 * (v - x0) / (x1 - x0 || 1)), Y = v => B.Y(.06 + .88 * (v - y0) / (y1 - y0 || 1));
      const s = t - T.cities, nShow = Math.floor(clamp((s - 1.2) / 2.0) * CP.A.box.length + .001), kl = span(t, T.cities + 3.0, T.cities + 3.5);
      for (const C of [CP.A, CP.B]) { const col = C.side ? PAL.cool : PAL.a, bx = C.box.slice().reverse();   /* coarse first, as on the tiles */
        g.fillStyle = rgba(col, .95); bx.slice(0, Math.max(nShow, 0)).forEach(([e, N]) => { g.beginPath(); g.arc(X(Math.log(1 / e)), Y(Math.log(N)), 2.6, 0, 6.283); g.fill(); });
        if (kl > 0) { const [b, a0] = olsSlope(C.box.map(e => Math.log(1 / e[0])), C.box.map(e => Math.log(e[1]))); g.strokeStyle = rgba(col, .9 * kl); g.lineWidth = 1.3; g.beginPath(); g.moveTo(X(x0), Y(a0 + b * x0)); g.lineTo(X(x1), Y(a0 + b * x1)); g.stroke(); } }
      g.font = "500 10px " + getComputedStyle(html).getPropertyValue("--font-mono"); [CP.A, CP.B].forEach((C, i) => { g.fillStyle = rgba(C.side ? PAL.cool : PAL.a, 1); g.fillText(C.name, B.px0 + 8, B.py1 + 2 + i * 13); }); },
    read: () => CP ? [`D₀ ${CP.A.name} ${CP.A.D0.toFixed(2)} ± ${CP.A.D0ci.toFixed(2)} · ${CP.B.name} ${CP.B.D0.toFixed(2)} ± ${CP.B.D0ci.toFixed(2)}`, `ζ ${CP.A.zeta.toFixed(2)} ± ${CP.A.zci.toFixed(2)} · ${CP.B.zeta.toFixed(2)} ± ${CP.B.zci.toFixed(2)} · 95 % · ε ${CP.real ? "25 m → 3.2 km" : L3("1 → 16 tiles", "1 → 16 karo", "1 → 16 Kacheln")}`] : ["", ""] },
  lap: { title: L3("u along the middle row: now · t = 0", "orta satırda u: şimdi · t = 0", "u entlang der Mittelzeile: jetzt · t = 0"), ax: ["x", "u"],
    f: () => { const u = LAP.v, j = HYN >> 1; return curve(x => u ? .06 + Math.min(u[j * HXN + Math.round(x * (HXN - 1))], 1.4) / 1.6 : .06); },
    g: () => { const u = LAP.u0, j = HYN >> 1; return curve(x => u ? .06 + Math.min(u[j * HXN + Math.round(x * (HXN - 1))], 1.4) / 1.6 : .06); },
    read: () => { const dA = (2 * EXT * SA / HXN) * (2 * EXT / HYN), m = LAP.u ? LAP.u.reduce((a, v) => a + v, 0) * dA : 0;
      return [`∫u dA = ${m.toFixed(3)} · ${L3("kept by diffusion", "difüzyonla korunur", "durch Diffusion erhalten")}`, `${LAP.steps} ${L3("steps", "adım", "Schritte")} · D Δt/Δx² = 0.2${LAP.added > .5 ? " · " + (RC ? L3("+ synthetic new blocks", "+ sentetik yeni bloklar", "+ synthetische neue Blöcke") : L3("+ new blocks", "+ yeni bloklar", "+ neue Blöcke")) : ""}`]; } },
  div: { sbars: t => { const q = divProbe(t); return [["∇·v", divJ(t, ...q), 0, 30], ["∇×v", curlJ(...q), 0, 10]]; },
    title: L3("divergence and curl at the probe", "sondada diverjans ve rotasyonel", "Divergenz und Rotation an der Sonde"),
    read: t => { const q = divProbe(t), f = v => (v < 0 ? "−" : "") + Math.abs(v).toFixed(1), k = commK(t);
      return [`∇·v = ${f(divJ(t, ...q))} · ∇×v = ${f(curlJ(...q))}`, k > .2 ? L3("morning: homes → jobs", "sabah: konut → iş", "Morgen: Wohnen → Arbeit") : k < -.2 ? L3("evening: jobs → homes", "akşam: iş → konut", "Abend: Arbeit → Wohnen") : L3("the flow turns", "akış dönüyor", "der Fluss kehrt um")]; } },
  chl: { title: L3("w along one row of the plate", "plakanın bir satırında w", "w entlang einer Zeile der Platte"), ax: ["x", "w"],
    f: t => { const c = chlPair(t), tt = t - T.chl, om = M => 1.6 + .55 * Math.hypot(M[0], M[1]); return curve(x => .5 + .26 * (c.wA * chlJ(x, .3, c.A) * Math.cos(om(c.A) * tt) + c.wB * chlJ(x, .3, c.B) * Math.cos(om(c.B) * tt + 1))); },
    read: t => { const c = chlPair(t), M = c.wA >= c.wB ? c.A : c.B, i = c.wA >= c.wB ? c.i : c.i + 1; return [`(m, n) = (${M[0]}, ${M[1]}) · ${M[2] > 0 ? "+" : "−"} · ${L3("nodal lines: w = 0", "düğüm çizgileri: w = 0", "Knotenlinien: w = 0")}`, `${L3("mode", "mod", "Mode")} ${i + 1} / ${CHM.length} · ${L3("sand gathers on w = 0", "kum w = 0'da toplanır", "Sand sammelt sich auf w = 0")}`]; } },
  lisa: { scatter: true, title: L3("Moran scatterplot: Wz against z", "Moran saçılım grafiği: Wz ve z", "Moran-Streudiagramm: Wz gegen z"), ax: ["z", "Wz"],
    read: () => LISA ? [`I = ${LISA.Ig.toFixed(3)} · HH ${LISA.cnts[1]} · LL ${LISA.cnts[3]} · HL ${LISA.cnts[4]} · LH ${LISA.cnts[2]}`, `n = ${LISA.n} · 99 ${L3("perm.", "perm.", "Perm.")} · p ≤ 0.05 · Gi* ${L3("hot", "sıcak", "heiß")} ${LISA.ghot} / ${L3("cold", "soğuk", "kalt")} ${LISA.gcold}`] : ["", ""] },
  cls: { bars: true, title: L3("classes of Δu · settled cells", "Δu sınıfları · yerleşik hücreler", "Klassen von Δu · besiedelte Zellen"),
    read: () => CL ? [`Moran’s I = ${CL.I.toFixed(3)}`, `δ = ${CL.delta.toFixed(2)} · ${L3("rook contiguity", "kenar komşuluğu", "Rook-Nachbarschaft")} · n = ${CL.n}`] : ["", ""] },
  fractal: { title: L3("settlement front r(t)", "yerleşim cephesi r(t)", "Siedlungsfront r(t)"), ax: ["t", "r"],
    f: t => { const k = span(t, WAVE.t0, WAVE.t1); return curve(x => x <= k ? meas(x) : meas(k)); },
    read: () => [`${SW}×${SH} · ${steps.toLocaleString(["en-US", "tr-TR", "de-DE"][LANG])} ${L3("steps", "adım", "Schritte")}`, "Gray–Scott · F 0.0545 → 0.0367 · k 0.0620 → 0.0649"] }
};
const PLATE_ORDER = ["horizon", "einstein", "rt", "base", "drum", "chl", "minimal", "mobius", "torus", "jac", "phase", "hes", "kde", "rip", "huff", "zipf", "cities", "lap", "div", "lisa", "cls", "fractal"];
function drawPlate(t) {
  if (VW < 1000 || POSTER) return;
  const a = up(t, T.horizon + .3, .6) * (1 - span(t, T.formb, T.formb + .5));
  if (a <= 0) return;
  let si = 0; PLATE_ORDER.forEach((id, i) => { if (t >= T[id]) si = i; });
  const id = PLATE_ORDER[si], P = PLATES[id], prevP = si ? PLATES[PLATE_ORDER[si - 1]] : null;
  const k = si ? inout(span(t, T[id], T[id] + .8)) : 1;
  const Wd = 276, H = 180, HX = 64, x0 = VW - Wd - 40, y0 = VH / 2 - (H + HX) / 2;
  g.save(); g.globalAlpha = a;
  /* the plate: a rounded card like the site's own, a soft shadow off the relief, a hairline between chart and readout */
  const rr = (x, y, w, h, r) => { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); };
  g.save(); if (!PAL.paper) { g.shadowColor = "rgba(0,0,0,.45)"; g.shadowBlur = 24; g.shadowOffsetY = 6; }
  g.fillStyle = rgba(PAL.bg, PAL.paper ? .88 : .78); rr(x0, y0, Wd, H + HX, 12); g.fill(); g.restore();
  g.strokeStyle = PAL.css.rule; g.lineWidth = 1; rr(x0 + .5, y0 + .5, Wd - 1, H + HX - 1, 12); g.stroke();
  g.globalAlpha = a * .6; g.beginPath(); g.moveTo(x0 + 12, y0 + H + .5); g.lineTo(x0 + Wd - 12, y0 + H + .5); g.stroke(); g.globalAlpha = a;
  g.fillStyle = PAL.css.sig; g.beginPath(); g.arc(x0 + Wd - 14, y0 + 15, 2.2, 0, 6.283); g.fill();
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
  } else if (P.draw) {
    g.globalAlpha = a * (prevP ? k : 1); g.lineWidth = 1;
    P.draw(t, { X, Y, px0, px1, py0, py1 });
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
  { id: "hes", tex: ["hesA", "hesB"], title: RC ? L3("Hessian of Ankara", "Ankara'nın Hessian'ı", "Hesse-Matrix von Ankara") : L3("Hessian of a city", "Bir kentin Hessian'ı", "Hesse-Matrix einer Stadt"), src: RC ? L3("standard definition · Ankara building footprints (Microsoft, ODbL)", "standart tanım · Ankara bina tabanları (Microsoft, ODbL)", "Standarddefinition · Gebäudegrundrisse Ankara (Microsoft, ODbL)") : L3("standard definition · synthetic polycentric density", "standart tanım · sentetik çok merkezli yoğunluk", "Standarddefinition · synthetische polyzentrische Dichte"),
    note: RC ? L3("Curvature reads urban form: caps are centres, saddles the corridors between them, bowls the voids. The built area is smoothed from coarse to fine and the broad caps split into Ankara's centres", "Eğrilik kent formunu okur: tepeler merkezler, semerler aralarındaki koridorlar, çanaklar boşluklar. Yapılı alan kabadan inceye yumuşatılır, geniş tepeler Ankara'nın merkezlerine bölünür", "Krümmung liest Stadtform: Kuppen sind Zentren, Sättel die Korridore dazwischen, Schalen die Leerräume. Die bebaute Fläche wird von grob nach fein geglättet, die breiten Kuppen zerfallen in Ankaras Zentren") : L3("Curvature reads urban form: caps are centres, saddles the corridors between them, bowls the voids; the centres breathe and a new one emerges", "Eğrilik kent formunu okur: tepeler merkezler, semerler aralarındaki koridorlar, çanaklar boşluklar; merkezler nefes alır, yenisi doğar", "Krümmung liest Stadtform: Kuppen sind Zentren, Sättel die Korridore dazwischen, Schalen die Leerräume; die Zentren atmen, ein neues entsteht") },
  { id: "kde", tex: ["kdA", "kdB"], title: L3("Kernel density", "Çekirdek yoğunluk kestirimi", "Kerndichteschätzung"), src: L3("spatial statistics · kernel density estimation", "mekânsal istatistik · çekirdek yoğunluk kestirimi", "Raumstatistik · Kerndichteschätzung") + (RC ? " · Ankara" : ""),
    note: RC ? L3("140 real buildings drawn at random, smoothed back: a narrow kernel gives needles, a wide one erases the centres; the error is measured against all buildings", "Rastgele seçilen 140 gerçek bina geri yumuşatılır: dar çekirdek iğneler verir, geniş çekirdek merkezleri siler; hata tüm binalara göre ölçülür", "140 zufällig gezogene reale Gebäude, zurückgeglättet: ein schmaler Kern gibt Nadeln, ein breiter löscht die Zentren; der Fehler wird an allen Gebäuden gemessen") : L3("Points drawn from that city, smoothed back: a narrow kernel gives needles, a wide one erases the centres; a Gaussian kernel is the heat kernel at Dt = h²/2", "O kentten çekilen noktalar geri yumuşatılır: dar çekirdek iğneler verir, geniş çekirdek merkezleri siler; Gauss çekirdeği Dt = h²/2 anındaki ısı çekirdeğidir", "Punkte aus dieser Stadt, zurückgeglättet: ein schmaler Kern gibt Nadeln, ein breiter löscht die Zentren; ein Gaußkern ist der Wärmekern bei Dt = h²/2") },
  { id: "rip", tex: ["rpA", "rpB"], title: L3("Ripley's K and L", "Ripley K ve L fonksiyonları", "Ripleys K- und L-Funktion"), src: L3("spatial statistics · point patterns · Ripley (1977)", "mekânsal istatistik · nokta desenleri · Ripley (1977)", "Raumstatistik · Punktmuster · Ripley (1977)") + (RC ? " · Ankara" : ""),
    note: L3("Count the neighbours within r of every point and compare with complete spatial randomness: where L(r) − r leaves the envelope of 99 random patterns, the buildings cluster at that scale", "Her noktanın r içindeki komşularını say ve tam mekânsal rastlantısallıkla karşılaştır: L(r) − r, 99 rastgele desenin zarfının dışına çıktığı yerde binalar o ölçekte kümelenir", "Zähle die Nachbarn jedes Punkts im Abstand r und vergleiche mit vollständiger räumlicher Zufälligkeit: wo L(r) − r die Hülle von 99 Zufallsmustern verlässt, bündeln sich die Gebäude auf dieser Skala") },
  { id: "huff", tex: ["hfA", "hfB"], title: L3("Catchments", "Etki alanları", "Einzugsgebiete"), src: L3("spatial interaction · Huff model (1963)", "mekânsal etkileşim · Huff modeli (1963)", "räumliche Interaktion · Huff-Modell (1963)") + (RC ? L3(" · centres = Ankara's density peaks", " · merkezler = Ankara'nın yoğunluk tepeleri", " · Zentren = Ankaras Dichtegipfel") : ""),
    note: L3("Every tile splits its demand over the centres, more to the larger and nearer; as distance decay β grows the catchments harden into terraces", "Her karo talebini merkezlere böler, büyük ve yakın olana daha çok; uzaklık sönümü β büyüdükçe etki alanları teraslara dönüşür", "Jede Kachel verteilt ihre Nachfrage auf die Zentren, mehr auf größere und nähere; mit wachsendem Distanzabfall β verhärten sich die Einzugsgebiete zu Terrassen") },
  { id: "zipf", tex: ["zfA", "zfB"], title: L3("Rank–size (Zipf)", "Sıra–büyüklük (Zipf)", "Rang–Größe (Zipf)"), src: RC ? L3("rank–size rule · settlement clusters of Ankara's buildings", "sıra–büyüklük kuralı · Ankara binalarının yerleşim kümeleri", "Rang-Größe-Regel · Siedlungscluster der Gebäude Ankaras") : L3("rank–size rule · synthetic clusters", "sıra–büyüklük kuralı · sentetik kümeler", "Rang-Größe-Regel · synthetische Cluster"),
    note: RC ? L3("Buildings closer than 25 m join one settlement; ranked by built area, the settlements fall on a line in log–log, and a slope ζ near 1 is Zipf's law", "25 m'den yakın binalar tek yerleşime katılır; yapılı alana göre sıralanan yerleşimler log–log'da bir doğruya düşer ve ζ eğiminin 1'e yakın olması Zipf yasasıdır", "Gebäude näher als 25 m bilden eine Siedlung; nach bebauter Fläche geordnet liegen die Siedlungen im Log-Log-Plot auf einer Geraden, eine Steigung ζ nahe 1 ist das Zipfsche Gesetz")
      : L3("Connected tiles form settlements; ranked by size they fall on a line in log–log, and a slope ζ near 1 is Zipf's law", "Bitişik karolar yerleşim oluşturur; büyüklüğe göre sıralanınca log–log'da bir doğruya düşerler, ζ eğiminin 1'e yakın olması Zipf yasasıdır", "Verbundene Kacheln bilden Siedlungen; nach Größe geordnet liegen sie im Log-Log-Plot auf einer Geraden, eine Steigung ζ nahe 1 ist das Zipfsche Gesetz") },
  { id: "cities", tex: ["box", "zfA"], title: CITY2 ? L3("Ankara and İzmir", "Ankara ve İzmir", "Ankara und İzmir") : L3("Two cities", "İki kent", "Zwei Städte"),
    src: CITY2 ? L3("fractal analysis · Ankara & İzmir building footprints (Microsoft, ODbL)", "fraktal analiz · Ankara ve İzmir bina tabanları (Microsoft, ODbL)", "Fraktalanalyse · Gebäudegrundrisse Ankara & İzmir (Microsoft, ODbL)") : L3("fractal analysis · two synthetic cities", "fraktal analiz · iki sentetik kent", "Fraktalanalyse · zwei synthetische Städte"),
    note: CITY2 ? L3("The same box, two cities: the inland capital and the city round its gulf. Boxes of shrinking size count where the buildings are; the slope is the box-counting dimension, and the settlements' rank–size slope sits beside it", "Aynı kutu, iki kent: iç bölgedeki başkent ve körfezini saran kent. Küçülen kutular binaların nerede olduğunu sayar; eğim kutu sayma boyutudur, yanında yerleşimlerin sıra–büyüklük eğimi durur", "Derselbe Kasten, zwei Städte: die Hauptstadt im Binnenland und die Stadt um ihren Golf. Immer kleinere Kästen zählen, wo Gebäude stehen; die Steigung ist die Box-Counting-Dimension, daneben die Rang-Größe-Steigung der Siedlungen")
      : L3("Two synthetic cities at one scale: boxes of shrinking size count where they are built, and the slope is the box-counting dimension", "Aynı ölçekte iki sentetik kent: küçülen kutular yapılı yerleri sayar, eğim kutu sayma boyutudur", "Zwei synthetische Städte im selben Maßstab: immer kleinere Kästen zählen die bebauten Stellen, die Steigung ist die Box-Counting-Dimension") },
  { id: "lap", tex: ["lpA", "lpB"], title: L3("Laplacian", "Laplasyen", "Laplace-Operator"), src: "LUP-D-26-02193 · D∇²u" + (RC ? L3(" · Ankara built area", " · Ankara yapılı alanı", " · bebaute Fläche Ankara") : ""),
    note: RC ? L3("The diffusion term of the governing form on Ankara's built area per tile: peaks give (∇²u < 0), gaps take, the total stays; then synthetic new blocks land in a void", "Ana formun difüzyon terimi Ankara'nın karo başına yapılı alanında: tepeler verir (∇²u < 0), boşluklar alır, toplam korunur; sonra bir boşluğa sentetik yeni bloklar iner", "Der Diffusionsterm der Grundform auf Ankaras bebauter Fläche je Kachel: Gipfel geben (∇²u < 0), Lücken nehmen, die Summe bleibt; dann landen synthetische neue Blöcke in einer Leere") : L3("The diffusion term of the governing form on a blocky city: peaks give (∇²u < 0), gaps take, the total stays; then new blocks land", "Ana formun difüzyon terimi bloklu bir kentte: tepeler verir (∇²u < 0), boşluklar alır, toplam korunur; sonra yeni bloklar iner", "Der Diffusionsterm der Grundform auf einer blockigen Stadt: Gipfel geben (∇²u < 0), Lücken nehmen, die Summe bleibt; dann landen neue Blöcke") },
  { id: "div", tex: ["dvA", "dvB"], title: L3("Commuting flows", "İşe gidiş akışları", "Pendlerströme"), src: RC ? L3("standard definition · synthetic flows on Ankara's density peaks", "standart tanım · Ankara'nın yoğunluk tepelerinde sentetik akışlar", "Standarddefinition · synthetische Ströme auf Ankaras Dichtegipfeln") : L3("standard definition · divergence and curl · synthetic", "standart tanım · diverjans ve rotasyonel · sentetik", "Standarddefinition · Divergenz und Rotation · synthetisch"),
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
const ORDER = ["planck", "horizon", "einstein", "rt", "base", "drum", "chl", "minimal", "mobius", "torus", "jac", "phase", "hes", "kde", "rip", "huff", "zipf", "cities", "lap", "div", "lisa", "cls", "fractal", "formb"];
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
/* ---------------- the signature: the mark is drawn, locks onto the page's own logo, the name appears ----------------
   Everything is laid on the top canvas at the browser's own positions: the "m" lands on .brand-mark, its dot on
   .brand-dot, and every word of the heading is drawn where the page will show it, in its own font and colour. */
let SIG = null;
function sigInit() {
  const fam = getComputedStyle(html).getPropertyValue("--font-display") || "serif", fs = Math.round(Math.min(VH * .46, VW * .3));
  gt.save(); gt.font = `400 ${fs}px ${fam}`; const w = gt.measureText("m").width; gt.restore();
  const r = fs * .07, x0 = VW / 2 - (w + r * 3.2) / 2, base = VH / 2 + fs * .2;
  const bm = document.querySelector(".brand-mark"), bmr = bm && bm.getBoundingClientRect(), dr = pageDot && pageDot.getBoundingClientRect();
  const words = [];
  if (pageH1) {
    const walker = document.createTreeWalker(pageH1, NodeFilter.SHOW_TEXT), rg = document.createRange();
    for (let n; (n = walker.nextNode());) {
      const txt = n.textContent; if (!txt.trim()) continue;
      const cs = getComputedStyle(n.parentElement), font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`, re = /\S+/g; let mm;
      gt.save(); gt.font = font; if ("letterSpacing" in gt) gt.letterSpacing = cs.letterSpacing;
      while ((mm = re.exec(txt))) { rg.setStart(n, mm.index); rg.setEnd(n, mm.index + mm[0].length); const b = rg.getBoundingClientRect(), me = gt.measureText(mm[0]);
        words.push({ txt: mm[0], x: b.left, y: b.top + me.fontBoundingBoxAscent + (b.height - me.fontBoundingBoxAscent - me.fontBoundingBoxDescent) / 2, font, ls: cs.letterSpacing, col: cs.color, w: b.width }); }
      gt.restore();
    }
  }
  SIG = { fam, fs, w, r, x0, base, mTo: bmr && bmr.width ? { x: bmr.left + bmr.width / 2, y: bmr.top + bmr.height / 2, h: bmr.height } : null,
    dTo: dr && dr.width ? { x: dr.left + dr.width / 2, y: dr.top + dr.height * .74 } : null, words };
}
function drawSignature(t) {
  if (!SIG) sigInit();
  const S = SIG, tc = t - T.c0, ink = PAL.css.ink, F = getComputedStyle(html);
  /* the relief steps back under a veil while the mark is drawn */
  const veil = up(t, T.c0, .6) * down(t, T.flip0, .7) * (PAL.paper ? .6 : .62);
  if (veil > .002) { gt.fillStyle = rgba(PAL.bg, veil); gt.fillRect(0, 0, VW, VH); }
  /* the lock-up: from the centre of the frame to the logo in the header */
  const k = flight(span(t, T.spk0, T.spk1)), sc = S.mTo ? lerp(1, S.mTo.h * .82 / (S.fs * .52), k) : 1;
  const mx = lerp(S.x0 + S.w / 2, S.mTo ? S.mTo.x : S.x0 + S.w / 2, k), my = lerp(S.base - S.fs * .26, S.mTo ? S.mTo.y : S.base, k);
  /* once locked on, the mark stays on the logo until the page is there to take over */
  const fade = 1 - span(t, T.end - .35, T.end);
  if (fade > 0) {
    gt.save(); gt.translate(mx, my); gt.scale(sc, sc); gt.translate(-(S.x0 + S.w / 2), -(S.base - S.fs * .26));
    gt.font = `400 ${S.fs}px ${S.fam}`; gt.textBaseline = "alphabetic"; gt.lineJoin = "round"; gt.lineCap = "round";
    /* the pen: the outline is drawn (every contour at once), then the ink fills in */
    const pen = sci(span(tc, .12, 1.05)), fill = span(tc, .7, 1.25);
    if (pen > 0 && pen < 1 || fill < 1) { gt.setLineDash([4000 * pen, 4000]); gt.lineWidth = Math.max(1.2, S.fs / 260) / Math.max(sc, .3); gt.strokeStyle = rgba(PAL.ink, .9 * fade * (1 - .7 * fill)); gt.strokeText("m", S.x0, S.base); gt.setLineDash([]); }
    if (fill > 0) {
      const gr = gt.createLinearGradient(S.x0, S.base - S.fs * .6, S.x0 + S.w, S.base);
      gr.addColorStop(0, rgba(PAL.ink, fill * fade)); gr.addColorStop(1, rgba(PAL.paper ? PAL.ink : PAL.ink.map((v, i) => lerp(v, PAL.a[i], .18)), fill * fade));
      gt.fillStyle = gr; gt.fillText("m", S.x0, S.base);
    }
    gt.restore();
  }
  /* the dot: lit last in the signal, then it travels to the page's own brand dot */
  const dk = flight(span(t, T.spk0 + .08, T.spk1)), d0x = S.x0 + S.w + S.r * 1.7, d0y = S.base - S.r;
  const cx0 = mx + (d0x - (S.x0 + S.w / 2)) * sc, cy0 = my + (d0y - (S.base - S.fs * .26)) * sc;
  const dx = S.dTo ? lerp(cx0, S.dTo.x, dk) : cx0, dy = S.dTo ? lerp(cy0, S.dTo.y, dk) - Math.sin(Math.PI * dk) * 40 : cy0;
  const pop = popJ(span(tc, 1.0, 1.35)), dr = S.r * sc * lerp(1, .35, dk) * pop, da = 1 - span(t, T.end - .35, T.end);
  if (pop > 0 && da > 0) {
    gt.save(); if (!PAL.paper) { gt.shadowColor = rgba(PAL.a, .9 * da); gt.shadowBlur = 18 + 20 * (1 - dk); }
    gt.fillStyle = rgba(PAL.a, da); gt.beginPath(); gt.arc(dx, dy, Math.max(1.5, dr), 0, 6.283); gt.fill(); gt.restore();
    /* a thin anamorphic streak as the dot lights (dark themes only), fading as it travels */
    if (!PAL.paper) { const fl = span(tc, 1.0, 1.25) * (1 - span(tc, 1.4, 2.4)) * (1 - dk) * da;
      if (fl > .01) { const L = 90 + 220 * fl, gr = gt.createLinearGradient(dx - L, 0, dx + L, 0);
        gr.addColorStop(0, rgba(PAL.a, 0)); gr.addColorStop(.5, rgba(hot(), .55 * fl)); gr.addColorStop(1, rgba(PAL.a, 0));
        gt.save(); gt.globalCompositeOperation = "lighter"; gt.fillStyle = gr; gt.fillRect(dx - L, dy - 1, 2 * L, 2); gt.globalAlpha = .35; gt.fillRect(dx - L * .5, dy - 3, L, 6); gt.restore(); } }
  }
  /* the name: word by word at the page's own glyph positions, rising out of a blur */
  /* (after the m has cleared the heading on its way to the logo) */
  const w0 = T.spk1 - .3;
  if (t > w0) {
    S.words.forEach((W_, i) => {
      const q = span(t, w0 + i * .12, w0 + i * .12 + .75), e = sci(q); if (e <= 0) return;
      gt.save(); gt.font = W_.font; if ("letterSpacing" in gt) gt.letterSpacing = W_.ls; gt.textBaseline = "alphabetic";
      if ("filter" in gt && e < .98) gt.filter = `blur(${((1 - e) * 6).toFixed(2)}px)`;
      gt.globalAlpha = e; gt.fillStyle = W_.col; gt.fillText(W_.txt, W_.x, W_.y + (1 - e) * 14);
      gt.restore();
    });
    /* a band of light reads the name once */
    if (t > T.sweep0 && t < T.sweep1 && S.words.length) {
      const x0 = Math.min(...S.words.map(w => w.x)), x1 = Math.max(...S.words.map(w => w.x + w.w)), y0 = Math.min(...S.words.map(w => w.y)) - 120, y1 = Math.max(...S.words.map(w => w.y)) + 30;
      const X = lerp(x0 - 120, x1 + 120, inout(span(t, T.sweep0, T.sweep1)));
      gt.save(); gt.globalCompositeOperation = "source-atop";
      const gr = gt.createLinearGradient(X - 90, 0, X + 30, 0); gr.addColorStop(0, rgba(PAL.a, 0)); gr.addColorStop(.7, rgba(hot(), PAL.paper ? .5 : .75)); gr.addColorStop(1, rgba(PAL.a, 0));
      gt.fillStyle = gr; gt.fillRect(x0 - 140, y0, x1 - x0 + 280, y1 - y0); gt.restore();
    }
  }
  /* the landing: one thin ring round the brand dot */
  if (S.dTo && t >= T.spk1 - .05 && t < T.spk1 + .9) {
    const kk = sci(span(t, T.spk1 - .05, T.spk1 + .9));
    gt.save(); gt.strokeStyle = rgba(PAL.a, .8 * (1 - kk)); gt.lineWidth = 1.2; gt.beginPath(); gt.arc(S.dTo.x, S.dTo.y, 3 + 26 * kk, 0, 6.283); gt.stroke(); gt.restore();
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
NAMES.splice(14, 0, "Ripley K / L"); NAMES.splice(16, 0, L3("Rank–size", "Sıra–büyüklük", "Rang–Größe"));
NAMES.splice(17, 0, CITY2 ? "Ankara · İzmir" : L3("Two cities", "İki kent", "Zwei Städte"));
SCALE.splice(6, 0, "(m, n, ±)"); SCALE.splice(11, 0, "x′ = A x"); SCALE.splice(13, 0, "f̂_h", "P_ij", "∇²u", "v : R² → R²"); SCALE.splice(17, 0, "I_i");
SCALE.splice(14, 0, RC ? `L(r) · r ${L3("in km", "km cinsinden", "in km")}` : "L(r)"); SCALE.splice(16, 0, "log S_r ∝ −ζ log r"); SCALE.splice(17, 0, "D₀ · ζ");
$(".gx-bl").innerHTML = NAMES.map(() => `<i class="gx-seg"><i></i></i>`).join("") + `<span class="gx-name"></span>`;
const segs = [...dlg.querySelectorAll(".gx-seg > i")];
const PARAMS = [`ħ = 1.0546 × 10⁻³⁴ · G = 6.6743 × 10⁻¹¹ · c = 2.9979 × 10⁸ (SI)`, "k = 1.3806 × 10⁻²³ J/K · M☉ = 1.9885 × 10³⁰ kg", L3("conceptual paths, not geodesics · embedding of the equatorial slice", "temsili yollar, jeodezik değil · ekvator kesitinin gömmesi", "schematische Wege, keine Geodäten · Einbettung des Äquatorschnitts"),
  L3("Poincaré disk · rings of equal hyperbolic distance", "Poincaré diski · eşit hiperbolik uzaklık halkaları", "Poincaré-Scheibe · Ringe gleicher hyperbolischer Distanz"), `D = 0.08 · r = 0.025 · ${UW}×${UH} · Euler · floor 0.002 · ${L3("synthetic seeds", "sentetik tohumlar", "synthetische Keime")}`, `c = 0.9 · n = 1…4 · ${DXN}×${DYN} ${L3("columns", "sütun", "Säulen")} · J₀ ${L3("by quadrature", "sayısal integralle", "per Quadratur")}`, `${L3("64 × 24 tiles", "64 × 24 karo", "64 × 24 Kacheln")} · v ∈ [−1.45, 1.45] · ${L3("colour = K", "renk = K", "Farbe = K")}`,
  `u ∈ [0, 2π] · v ∈ [−0.45, 0.45] · ${L3("one boundary, χ = 0", "tek sınır, χ = 0", "ein Rand, χ = 0")}`, `K ∈ [${(-1 / (.42 * .58)).toFixed(3)}, ${(1 / (.42 * 1.42)).toFixed(3)}] · ${L3("colour = sign of K", "renk = K’nin işareti", "Farbe = Vorzeichen von K")}`, `${JXN}×${JYN} ${L3("tiles", "karo", "Kacheln")} · ${L3("height = log det J · white line: det J = 1 · arrows = F(P) − P", "yükseklik = log det J · beyaz çizgi: det J = 1 · oklar = F(P) − P", "Höhe = log det J · weiße Linie: det J = 1 · Pfeile = F(P) − P")}`,
  `${HXN}×${HYN} ${L3("tiles", "karo", "Kacheln")} · ${L3("cap = centre · saddle = corridor · bowl = void · arrows = ∇f", "tepe = merkez · semer = koridor · çanak = boşluk · oklar = ∇f", "Kuppe = Zentrum · Sattel = Korridor · Schale = Leere · Pfeile = ∇f")}${RC ? ` · f = ${L3("built area", "yapılı alan", "bebaute Fläche")} ⊛ G_σ, σ: ${RC.SIG[0]} → ${RC.SIG[RC.SIG.length - 1]} ${L3("tiles", "karo", "Kacheln")} · H ${L3("by finite differences", "sonlu farklarla", "per finiten Differenzen")}` : ""}`,
  `δ = 0.1 · W: ${L3("rook", "kenar komşuluğu", "Rook")} · ${L3("tower height = u(t₁) with seeded variation (schematic)", "kule yüksekliği = u(t₁), tohumlu çeşitleme (şematik)", "Turmhöhe = u(t₁) mit Saat-Variation (schematisch)")}`, `${SW}×${SH} · ${L3("box sizes 64 → 4", "kutu boyları 64 → 4", "Boxgrößen 64 → 4")}`, ""];
PARAMS.splice(6, 0, `(m, n, ±): (1,2,−) (2,3,−) (1,4,+) (3,5,−) (2,5,+) (4,5,−) · ${L3("free-plate approximation", "serbest plaka yaklaşımı", "Näherung freie Platte")}`);
PARAMS.splice(11, 0, L3("A: node → saddle → spiral → centre · height = |A x| · streaks follow x′", "A: düğüm → semer → sarmal → merkez · yükseklik = |A x| · izler x′'yi izler", "A: Knoten → Sattel → Spirale → Zentrum · Höhe = |A x| · Spuren folgen x′"));
PARAMS.splice(13, 0, RC ? L3(`n = 140 of ${RC.n.toLocaleString("en-US")} buildings · h: 0.10 → 0.03 → 0.40 → h_ISE · ISE against all buildings`, `${RC.n.toLocaleString("tr-TR")} binadan n = 140 · h: 0.10 → 0.03 → 0.40 → h_ISE · ISE tüm binalara göre`, `n = 140 von ${RC.n.toLocaleString("de-DE")} Gebäuden · h: 0.10 → 0.03 → 0.40 → h_ISE · ISE gegen alle Gebäude`) : L3("n = 140 points drawn from the density · h: 0.10 → 0.03 → 0.40 → h_ISE", "yoğunluktan çekilen n = 140 nokta · h: 0.10 → 0.03 → 0.40 → h_ISE", "n = 140 Punkte aus der Dichte · h: 0.10 → 0.03 → 0.40 → h_ISE"),
  L3("α = 1 · β: 1.1 → 3.2 → 2.6 · centres = density peaks · colour = winning centre", "α = 1 · β: 1.1 → 3.2 → 2.6 · merkezler = yoğunluk tepeleri · renk = kazanan merkez", "α = 1 · β: 1.1 → 3.2 → 2.6 · Zentren = Dichtegipfel · Farbe = gewinnendes Zentrum"),
  (RC ? L3("u₀ = built area per tile (real) · ", "u₀ = karo başına yapılı alan (gerçek) · ", "u₀ = bebaute Fläche je Kachel (real) · ") : "") + L3("blocky density · explicit Euler, D Δt/Δx² = 0.2 · Neumann edges · colour = sign of ∇²u", "bloklu yoğunluk · açık Euler, D Δt/Δx² = 0.2 · Neumann kenarlar · renk = ∇²u işareti", "blockige Dichte · explizites Euler, D Δt/Δx² = 0.2 · Neumann-Ränder · Farbe = Vorzeichen von ∇²u"),
  L3("v = k(t)∇φ + rot ψ · k: +1 morning → −1 evening · height = ∇·v · sources ember, sinks cyan, curl white", "v = k(t)∇φ + rot ψ · k: sabah +1 → akşam −1 · yükseklik = ∇·v · kaynak turuncu, kuyu camgöbeği, rotasyonel beyaz", "v = k(t)∇φ + rot ψ · k: morgens +1 → abends −1 · Höhe = ∇·v · Quellen orange, Senken cyan, Rotation weiß"));
PARAMS.splice(17, 0, `${HXN}×${HYN} ${L3("tiles", "karo", "Kacheln")} · ${L3("Δu = u(t) − u(t₀) of this run · rook W, row-standardised · 99 conditional permutations · p ≤ 0.05", "Δu = u(t) − u(t₀), bu koşu · kenar komşuluğu W, satır-standart · 99 koşullu permütasyon · p ≤ 0.05", "Δu = u(t) − u(t₀) dieses Laufs · Rook-W, zeilenstandardisiert · 99 bedingte Permutationen · p ≤ 0.05")}`);
{ const csr = L3("99 CSR patterns, no edge correction on either side", "99 CSR deseni, iki tarafta da kenar düzeltmesi yok", "99 CSR-Muster, beidseitig ohne Randkorrektur");
  PARAMS.splice(14, 0, `n = 140 · r: 0.04 → 0.55 → r* · ${L3("height = (points within r − λπr²) / √(λπr²)", "yükseklik = (r içindeki nokta − λπr²) / √(λπr²)", "Höhe = (Punkte in r − λπr²) / √(λπr²)")} · ${csr}`);
  PARAMS.splice(16, 0, RC ? `${CITY.clusters.toLocaleString(["en-US", "tr-TR", "de-DE"][LANG])} ${L3("settlements", "yerleşim", "Siedlungen")} · ${L3("buildings < 25 m apart join (CCA, raster 25 m)", "25 m'den yakın binalar birleşir (CCA, 25 m raster)", "Gebäude < 25 m Abstand verbinden sich (CCA, Raster 25 m)")} · ${L3("height = log S_r · OLS on the 400 largest", "yükseklik = log S_r · en büyük 400 üzerinde EKK", "Höhe = log S_r · KQ über die 400 größten")}`
    : L3("connected tiles with density > 0.2 (synthetic) · height = log S_r · OLS", "yoğunluğu > 0.2 olan bitişik karolar (sentetik) · yükseklik = log S_r · EKK", "verbundene Kacheln mit Dichte > 0,2 (synthetisch) · Höhe = log S_r · KQ"));
  PARAMS.splice(17, 0, CITY2 ? L3("two boxes of 19.2 × 11.9 km at one scale · height = built area · N(ε) on occupied 25 m cells, ε = 25 m → 3.2 km · tile boxes 8 → 1 for illustration · OLS",
      "aynı ölçekte iki 19.2 × 11.9 km kutu · yükseklik = yapılı alan · N(ε) dolu 25 m hücrelerde, ε = 25 m → 3.2 km · karo kutuları 8 → 1 gösterim için · EKK",
      "zwei Kästen von 19,2 × 11,9 km im selben Maßstab · Höhe = bebaute Fläche · N(ε) auf belegten 25-m-Zellen, ε = 25 m → 3,2 km · Kachelboxen 8 → 1 zur Veranschaulichung · KQ")
    : L3("two synthetic cities · N(ε) on tiles with density > 0.2, ε = 1 → 16 tiles · OLS", "iki sentetik kent · N(ε) yoğunluğu > 0.2 olan karolarda, ε = 1 → 16 karo · EKK", "zwei synthetische Städte · N(ε) auf Kacheln mit Dichte > 0,2, ε = 1 → 16 Kacheln · KQ")); }
let lastI = -1, CARD_A = 0;
/* screen readers hear each scene once: its number, title and note (the canvas itself is decorative) */
const srEl = $(".gx-sr");
function announce(i) {
  const S = SCENES[i], m = S.eq ? META[S.eq] : null, title = S.title || (m ? m.title[LANG] : NAMES[i]);
  srEl.textContent = `${L3("Scene", "Sahne", "Szene")} ${i + 1} / ${ORDER.length}: ${title}. ${(S.note || "").replace(/·/g, ",")}`;
}
function hudFrame(t) {
  const i = sceneAt(t);
  if (i !== lastI) { lastI = i; announce(i); $(".gx-phase").textContent = NAMES[i]; $(".gx-name").textContent = `${String(i + 1).padStart(2, "0")} / ${NAMES.length} · ${NAMES[i]}`; $(".gx-params").textContent = PARAMS[i]; }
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
  $(".gx-credit").classList.toggle("gx-off", !CITY || t < T.hes - .2 || t >= T.lisa);
    $(".gx-ctl").classList.toggle("gx-off", t > T.c0 + .1);
  if (t < T.fly) showScene(i);
  /* the title card over letterbox bars, then the end card with the sources while Form B stands */
  const cA = up(t, .15, .5) * down(t, 1.6, .5), lb = up(t, 0, .45) * down(t, 1.9, .7);
  card.style.opacity = cA.toFixed(3); card.style.transform = `translate(-50%, calc(-50% + ${(8 * (1 - cA)).toFixed(1)}px))`; card.style.letterSpacing = "";
  card.querySelector("h2").style.letterSpacing = `${(.18 + .1 * span(t, .15, 2.1)).toFixed(3)}em`;
  lbs.forEach(b => b.style.transform = `scaleY(${lb.toFixed(3)})`);
  CARD_A = cA; hud.style.opacity = (1 - .9 * cA).toFixed(3);
  /* the act caption: at the start of acts II–V, for two seconds, above the relief */
  { let A = null; for (const a of ACTS.slice(1)) if (t >= T[a.from] - .05 && t < T[a.from] + 2.4) A = a;
    const el = $(".gx-act"), k = A ? up(t, T[A.from], .45) * down(t, T[A.from] + 1.8, .55) : 0;
    if (A && el.dataset.n !== A.n) { el.dataset.n = A.n; el.querySelector("b").textContent = `${A.n} · ${A.name[LANG]}`; el.querySelector("span").textContent = A.q[LANG]; }
    el.style.opacity = k.toFixed(3); el.style.transform = `translate(-50%, ${(10 * (1 - k)).toFixed(1)}px)`; }
  const eA = up(t, T.formb + .2, .5) * down(t, T.c0 - .3, .4);
  endCard.style.opacity = eA.toFixed(3); endCard.classList.toggle("gx-live", eA > .5);
}

/* ---------------- the spark: Planck cell → brand dot ---------------- */
let flyFrom = [VW / 2, VH / 2];
function sparkFrame(t) {
  let x = VW / 2, y = VH / 2, s = 1, o = 0;
  const ig = span(t, .2, .7);
  s = t < .2 ? .6 + .4 * sci(span(t, .05, .2)) : 1 + 1.8 * Math.sin(Math.PI * Math.min(1, ig * 1.4)) * (1 - ig);
  const p = project(MVP, 0, funnel(0) * W.S + HGT * .9, 0); x = p[0]; y = p[1];
  o = (t < .2 ? sci(span(t, .05, .2)) : 1) * (1 - .6 * W.Hz) * (1 - .4 * W.K) * (1 - span(t, T.c0 - .2, T.c0 + .3));   /* the mark's own dot takes over */
  flyFrom = [x, y];
  spark.style.opacity = o.toFixed(3);
  spark.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${s.toFixed(3)})`;
}

/* ---------------- the hand-off ---------------- */
function startFlip(t, rate) {
  if (flipAt !== null) return;
  flipAt = t; flipRate = rate; const c = project(MVP, 0, 0, 0); flipOrigin = [c[0], c[1]];
  stage.style.background = "transparent";
}
function flipFrame(t) {
  const pr = flipProg(t), k = pr / FLIP_TOTAL;
  /* the flown equation leaves exactly when the tile over the hero's own Form B turns */
  /* the equation stays back while the mark is drawn, flies into the hero's Form B, and leaves as the iris passes */
  const mk = t >= T.c0 ? 1 - .85 * up(t, T.c0, .3) * down(t, T.fly - .1, .3) : 1;
  eqbox.style.opacity = (mk * (1 - CARD_A) * (1 - clamp((k - .45) / .25))).toFixed(3);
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
const QFORCE = parseFloat(qs.get("gxq")), DBG = qs.has("gxdebug"), NOGRADE = qs.has("gxnograde");
let QUAL = isNaN(QFORCE) ? 2 : clamp(QFORCE | 0, 0, 2), ftE = 16, slowFor = 0;
const dbg = DBG ? Object.assign(document.createElement("div"), { className: "gx-dbg" }) : null; if (dbg) dlg.appendChild(dbg);
/* one ladder for quality and resolution: [DPR, QUAL] from the best down; long slow frames step down,
   a long run of fast ones steps back up one rung (never while the hand-off runs) */
const DPRF = parseFloat(qs.get("gxdpr"));
const LADDER = [[DPR, 2], [DPR, 1], [Math.min(DPR, 1), 1], [Math.min(DPR, 1), 0], [Math.min(DPR, .75), 0]].filter((r, i, a) => !i || r[0] !== a[i - 1][0] || r[1] !== a[i - 1][1]);
let rung = isNaN(QFORCE) ? 0 : LADDER.findIndex(r => r[1] <= QFORCE), fastFor = 0;
if (rung < 0) rung = LADDER.length - 1;
if (!isNaN(DPRF)) buildTargets(clamp(DPRF, .5, 2));
function setRung(r) { rung = r; QUAL = LADDER[r][1]; if (isNaN(DPRF) && LADDER[r][0] !== curDPR) buildTargets(LADDER[r][0]); }
function perfFrame(real) {
  ftE = lerp(ftE, real * 1000, .08);
  if (isNaN(AT) && isNaN(QFORCE) && !exiting && flipAt === null && t > 1.5 && !paused) {
    if (ftE > 26) slowFor += real; else slowFor = Math.max(0, slowFor - real * .5);
    if (ftE < 15) fastFor += real; else fastFor = 0;
    if (slowFor > 1.5 && rung < LADDER.length - 1) { setRung(rung + 1); slowFor = 0; fastFor = 0; }
    else if (fastFor > 6 && rung > 0) { setRung(rung - 1); fastFor = 0; }
  }
  if (dbg) dbg.textContent = `${(1000 / ftE).toFixed(0)} fps · ${ftE.toFixed(1)} ms · q${QUAL} · dpr ${curDPR.toFixed(2)} · t ${t.toFixed(2)} · ${mode}${paused ? " · paused" : ""}${seekT !== null ? " → " + seekT.toFixed(2) : ""}`;
}

/* ---------------- sound: synthesised in the browser, off until asked for ----------------
   A small score in D (dorian / minor, resolving to D major at the end): every scene has its chord, a soft
   four-voice pad glides between them over a bass root, a scene change plucks the new chord as an arpeggio,
   the land's tile waves run a harp glissando, the KDE points sound pentatonic notes by where they land,
   the drum keeps its Bessel ratios over the chord's root and the Chladni modes are tuned to the scale. */
const AUD = { on: false, ctx: null };
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
const CHORDS = { planck: [50, 57, 64, 69], horizon: [46, 53, 57, 62], einstein: [43, 50, 53, 58], rt: [45, 52, 57, 64],
  base: [50, 57, 62, 65], drum: [41, 48, 53, 57], chl: [48, 55, 60, 64], minimal: [46, 53, 58, 62], mobius: [43, 50, 55, 58], torus: [45, 52, 57, 61],
  jac: [50, 57, 62, 65], phase: [48, 55, 60, 64], hes: [41, 48, 53, 57], kde: [48, 55, 60, 64], rip: [50, 57, 62, 65], huff: [46, 53, 58, 62],
  zipf: [41, 48, 53, 60], cities: [48, 55, 60, 67], lap: [43, 50, 55, 58], div: [46, 53, 58, 62], lisa: [45, 52, 57, 61], cls: [50, 57, 62, 65],
  fractal: [46, 53, 58, 65], formb: [50, 57, 62, 66] };
const chordAt = i => CHORDS[ORDER[i]] || CHORDS.base;
const SCALE_D = [2, 4, 5, 7, 9, 11, 12];   /* D dorian, as pitch classes above C: D E F G A B C */
const snapScale = f => { const m = 69 + 12 * Math.log2(f), o = Math.floor(m / 12) * 12; let best = m, bd = 1e9; for (const k of [-12, 0, 12]) for (const pc of SCALE_D) { const c = o + k + pc, d = Math.abs(c - m); if (d < bd) { bd = d; best = c; } } return mtof(best); };
const PENTA = [62, 65, 67, 69, 72, 74, 77, 79, 81, 84];   /* D minor pentatonic over two octaves */
function audBuild() {
  const C = new (window.AudioContext || window.webkitAudioContext)(), A = AUD; A.ctx = C;
  A.master = C.createGain(); A.master.gain.value = 0;
  const comp = C.createDynamicsCompressor(); comp.threshold.value = -20; comp.ratio.value = 2.5; A.master.connect(comp); comp.connect(C.destination);
  /* a smooth hall: decaying noise, low-passed along its tail */
  const len = Math.floor(C.sampleRate * 3.2), ir = C.createBuffer(2, len, C.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let lp = 0; for (let i = 0; i < len; i++) { const k = i / len, a = .12 + .85 * (1 - k); lp += a * ((Math.random() * 2 - 1) - lp); d[i] = lp * Math.pow(1 - k, 2.4); } }
  A.verb = C.createConvolver(); A.verb.buffer = ir; A.wet = C.createGain(); A.wet.gain.value = .42; A.verb.connect(A.wet); A.wet.connect(A.master);
  A.bus = C.createGain(); A.bus.gain.value = .9; A.bus.connect(A.master); A.bus.connect(A.verb);
  A.lp = C.createBiquadFilter(); A.lp.type = "lowpass"; A.lp.frequency.value = 700; A.lp.Q.value = .5;
  A.padG = C.createGain(); A.padG.gain.value = 0; A.lp.connect(A.padG); A.padG.connect(A.bus);
  /* a slow tremolo breathes the pad */
  const lfo = C.createOscillator(), lfoG = C.createGain(); lfo.frequency.value = .17; lfoG.gain.value = .012; lfo.connect(lfoG); lfoG.connect(A.padG.gain); lfo.start();
  const ch0 = chordAt(0);
  A.pad = ch0.map((m, v) => { const pan = C.createStereoPanner ? C.createStereoPanner() : null, g_ = C.createGain(); g_.gain.value = v === 0 ? .32 : .24;
    const os = [["sine", -4], ["triangle", 5]].map(([ty, dt]) => { const o = C.createOscillator(); o.type = ty; o.frequency.value = mtof(m); o.detune.value = dt; o.connect(g_); o.start(); return o; });
    if (pan) { pan.pan.value = [-.35, .3, -.15, .4][v]; g_.connect(pan); pan.connect(A.lp); } else g_.connect(A.lp); return os; });
  A.bass = C.createOscillator(); A.bass.type = "sine"; A.bass.frequency.value = mtof(ch0[0] - 12); A.bassG = C.createGain(); A.bassG.gain.value = 0; A.bass.connect(A.bassG); A.bassG.connect(A.bus); A.bass.start();
  A.part = [0, 1, 2, 3].map(() => { const o = C.createOscillator(), gg = C.createGain(); o.type = "sine"; gg.gain.value = 0; o.connect(gg); gg.connect(A.bus); o.start(); return { o, g: gg }; });
  A.lastScene = -1; A.lastT = t; A.lastClick = 0; A.lastLand = -1; A.flipDone = false;
}
/* a plucked note: triangle + a soft octave partial, fast attack, exponential decay; at a time offset */
function pluck(m, gain, at = 0, dur = 1.6, pan = 0) {
  const A = AUD, C = A.ctx, n = C.currentTime + at, env = C.createGain(), f = mtof(m), lpf = C.createBiquadFilter();
  lpf.type = "lowpass"; lpf.frequency.setValueAtTime(Math.min(9000, f * 8), n); lpf.frequency.exponentialRampToValueAtTime(Math.max(300, f * 1.5), n + dur);
  const o1 = C.createOscillator(), o2 = C.createOscillator(), g2 = C.createGain(); o1.type = "triangle"; o2.type = "sine"; o1.frequency.value = f; o2.frequency.value = f * 2; g2.gain.value = .25;
  o1.connect(lpf); o2.connect(g2); g2.connect(lpf); lpf.connect(env);
  if (C.createStereoPanner) { const p_ = C.createStereoPanner(); p_.pan.value = pan; env.connect(p_); p_.connect(A.bus); } else env.connect(A.bus);
  env.gain.setValueAtTime(0, n); env.gain.linearRampToValueAtTime(gain, n + .008); env.gain.exponentialRampToValueAtTime(.0001, n + dur);
  o1.start(n); o2.start(n); o1.stop(n + dur + .05); o2.stop(n + dur + .05);
}
/* the chord of a scene as an arpeggio, one or two octaves up */
function arpeggio(ch, gain, step = .09, octs = 1) {
  const notes = []; for (let o = 0; o < octs; o++) for (const m of ch.slice(1)) notes.push(m + 12 * (o + 1));
  notes.forEach((m, k) => pluck(m, gain * (1 - .35 * k / notes.length), k * step, 1.8, -.5 + k / Math.max(1, notes.length - 1)));
}
function audFrame(t, real) {
  const A = AUD; if (!A.on || !A.ctx || A.ctx.state !== "running") return;
  const C = A.ctx, now = C.currentTime, i = sceneAt(t), live = !exiting && (seekT !== null || (mode === "auto" && !paused)), ch = chordAt(i);
  /* the pad and the bass glide to the scene's chord */
  A.pad.forEach((os, v) => os.forEach(o => o.frequency.setTargetAtTime(mtof(ch[v]), now, .45)));
  A.bass.frequency.setTargetAtTime(mtof(ch[0] - 12), now, .35);
  const energy = W.L * .7 + W.K + W.C * .8 + W.D + W.Ch + W.J + W.F + W.Mn * .7 + W.S * .6 + W.R * .6 + .2;
  A.lp.frequency.setTargetAtTime(420 + 1400 * clamp(energy / 2), now, .6);
  const end = exiting || t > T.end;
  A.padG.gain.setTargetAtTime(end ? 0 : .055, now, exiting ? .25 : .9); A.bassG.gain.setTargetAtTime(end ? 0 : .05, now, exiting ? .25 : .9);
  /* the drum sounds its Bessel partials over the chord's root, the plate its two modes tuned to the scale */
  const tg = [[0, 0], [0, 0], [0, 0], [0, 0]];
  if (W.D > .01) { const tt = t - T.drum, a = [1, up(t, T.drum + .7, .7), up(t, T.drum + 1.4, .7), up(t, T.drum + 2.1, .7)], f0 = mtof(ch[0] + 12); for (let n = 0; n < 4; n++) tg[n] = [f0 * JZ[n] / JZ[0], .012 * W.D * a[n] * (.35 + .65 * Math.abs(Math.cos(JZ[n] * .9 * tt + 1.3 * n)))]; }
  else if (W.Ch > .01) { const c = chlPair(t), tt = t - T.chl, om = M => 1.6 + .55 * Math.hypot(M[0], M[1]), f0 = mtof(ch[0] + 12);
    tg[0] = [snapScale(f0 * Math.hypot(c.A[0], c.A[1]) / Math.hypot(1, 2)), .022 * W.Ch * c.wA * (.4 + .6 * Math.abs(Math.cos(om(c.A) * tt)))]; tg[1] = [snapScale(f0 * Math.hypot(c.B[0], c.B[1]) / Math.hypot(1, 2)), .022 * W.Ch * c.wB * (.4 + .6 * Math.abs(Math.cos(om(c.B) * tt + 1)))]; }
  A.part.forEach((v, n) => { if (tg[n][0]) v.o.frequency.setTargetAtTime(tg[n][0], now, .08); v.g.gain.setTargetAtTime(live ? tg[n][1] : 0, now, .12); });
  /* a scene change plucks its chord; a land morph runs a glissando over two octaves as the wave travels */
  let li = -1; LSC.forEach((id, k) => { if (t >= T[id]) li = k; });
  const landMorph = li !== A.lastLand && li > 0;
  if (i !== A.lastScene) { if (A.lastScene >= 0 && live && seekT === null) arpeggio(ch, .05, landMorph ? .07 : .11, landMorph ? 2 : 1); A.lastScene = i; }
  A.lastLand = li;
  /* the KDE points: one pentatonic note each, higher towards the north */
  if (KD && live && t > T.kde && t < T.kde + 1.3) for (let q = 0; q < KD.n; q++) { const at = T.kde + KD.arr[q]; if (at > A.lastT && at <= t && now - A.lastClick > .045) {
    const y = KD.pts[q][1], k = clamp(Math.round((1 - (y / 1.3 + 1) / 2) * (PENTA.length - 1)), 0, PENTA.length - 1); pluck(PENTA[k], .018, 0, .9, clamp(KD.pts[q][0] / 2, -.8, .8)); A.lastClick = now; } }
  /* sonification, rank–size: as the settlements rise in rank order, the first twelve each sound a note; rank 1 the
     highest, the pitch falling with log r along the D minor pentatonic (what the plate plots, heard) */
  if (ZP && live && t > T.zipf && t < T.zipf + 2.4) for (let r = 1; r <= Math.min(12, ZP.N); r++) {
    const at = T.zipf + .5 + 1.8 * Math.log(r) / Math.log(ZP.N);
    if (at > A.lastT && at <= t) { const k = Math.round((1 - Math.log(r) / Math.log(12)) * (PENTA.length - 1)); pluck(PENTA[clamp(k, 0, PENTA.length - 1)], .03, 0, 1.4, -.5 + r / 12); }
  }
  /* sonification, LISA: when the significant clusters stand, the HH cores sound the chord's upper tones and the
     LL pockets its lower ones, one note per ~40 clusters (at most six each) */
  if (LISA && live && A.lastT < T.lisa + 2.25 && t >= T.lisa + 2.25) {
    const hh = Math.min(6, Math.ceil(LISA.cnts[1] / 40)), ll = Math.min(6, Math.ceil(LISA.cnts[3] / 40));
    for (let q = 0; q < hh; q++) pluck(ch[1 + q % 3] + 24, .03, q * .09, 1.6, .5);
    for (let q = 0; q < ll; q++) pluck(ch[q % 3], .035, .05 + q * .11, 1.8, -.5);
  }
  /* the mark: the chord climbs; the hand-off resolves on D major */
  if (t >= T.c0 && !A.monoDone) { A.monoDone = true; arpeggio(CHORDS.formb, .045, .1, 2); }
  if (t >= T.flip0 && !A.flipDone) { A.flipDone = true; CHORDS.formb.forEach((m, k) => pluck(m + 12, .045, k * .02, 3.2, -.4 + k * .27)); pluck(86, .03, .25, 3.5, .2); }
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
let mode = "auto", paused = false, seekT = null, fastSeek = false, cutTo = null;
/* any hand on the transport turns the trailer into the full film */
function trailerOff() { if (!TRAILER) return; TRAILER = false; cutTo = null; dlg.classList.remove("gx-trailer"); }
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
  if (t < T.lisa) { flags.cls = 0; CL = null; LISA = null; WQ.lisa = null; }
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
  if (m === "scroll") trailerOff();
  mode = m; if (m === "scroll") paused = false;
  const b = $(".gx-mode"); b.classList.toggle("cur", m === "scroll"); b.setAttribute("aria-pressed", String(m === "scroll"));
  markPlay();
}
function markPlay() { const playing = mode === "auto" && !paused; const b = $(".gx-play"); b.classList.toggle("is-paused", !playing); b.setAttribute("aria-label", playing ? L3("Pause", "Duraklat", "Pause") : L3("Play", "Oynat", "Abspielen")); }
function togglePlay() { if (mode === "scroll") { setMode("auto"); paused = false; } else paused = !paused; seekT = null; markPlay(); }
function seekTo(x) { if (exiting || closed || t >= TEND) return; trailerOff(); seekT = clamp(x, 0, TEND); }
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
dlg.addEventListener("wheel", e => { if (e.target.closest && e.target.closest(".gx-menu, .gx-help")) return; e.preventDefault(); scrub((e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? VH : 1) * e.deltaY); }, { passive: false });
let touchY = null;
/* touch: one finger scrubs the film; two fingers pinch to zoom and twist to turn the camera, which drifts back
   to the choreography when they let go */
let pinch = null;
const two = e => { const [a, b] = e.touches; return { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), an: Math.atan2(b.clientY - a.clientY, b.clientX - a.clientX) }; };
dlg.addEventListener("touchstart", e => { if (onCtl(e)) return; if (e.touches.length === 2) { pinch = { ...two(e), z: camZoom, az: camAz }; touchY = null; } else if (!pinch) touchY = e.touches[0].clientY; }, { passive: true });
dlg.addEventListener("touchmove", e => {
  if (pinch && e.touches.length === 2) { const q = two(e); camZoom = clamp(pinch.z * pinch.d / Math.max(q.d, 1), .55, 1.8); camAz = pinch.az - (q.an - pinch.an); dragRel = performance.now(); return; }
  if (touchY === null) return; const y = e.touches[0].clientY; scrub((touchY - y) * 1.6); touchY = y; }, { passive: true });
dlg.addEventListener("touchend", e => { if (e.touches.length < 2 && pinch) { pinch = null; dragRel = performance.now(); } if (!e.touches.length) touchY = null; }, { passive: true });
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

/* ---------------- chapters, explore sliders, shortcuts, hidden tab ---------------- */
const menu = $(".gx-menu"), help = $(".gx-help"), chapBtn = $(".gx-chap"), exp = $(".gx-exp"), expIn = exp.querySelector("input");
let overlayPaused = null;
const sceneTitle = i => { const S = SCENES[i], m = S.eq ? META[S.eq] : null; return S.title || (m ? m.title[LANG] : NAMES[i]); };
menu.querySelector("ol").innerHTML = ORDER.map((id, i) => { const d = (i + 1 < ORDER.length ? T[ORDER[i + 1]] : T.flip0) - T[id], A = ACTS.find(a => a.from === id);
  return (A ? `<li class="gx-acth"><b>${A.n} · ${A.name[LANG]}</b> <span>${A.q[LANG]}</span></li>` : "") + `<li><button type="button" data-i="${i}"><span class="n">${String(i + 1).padStart(2, "0")}</span><b>${NAMES[i]}</b><small>${sceneTitle(i)}</small><i style="--w:${Math.min(1, d / 6.4).toFixed(2)}"></i><em>${d.toFixed(1)} s</em></button></li>`; }).join("");
function overlay(el, open) {
  if (open === !el.hidden) return;
  const any = () => !menu.hidden || !help.hidden;
  const wasAny = any();
  el.hidden = !open;
  if (el === menu) { chapBtn.setAttribute("aria-expanded", String(open)); chapBtn.classList.toggle("cur", open); }
  if (open && !wasAny) { overlayPaused = mode === "auto" && !paused; if (overlayPaused) { paused = true; markPlay(); } }
  if (!any() && overlayPaused) { paused = false; overlayPaused = null; markPlay(); }
  if (open) { if (el === menu) { const i = sceneAt(seekT ?? t); menu.querySelectorAll("[data-i]").forEach(b => b.classList.toggle("cur", +b.dataset.i === i)); (menu.querySelector(`[data-i="${i}"]`) || menu.querySelector("button")).focus(); } else help.querySelector(".gx-help-in").focus(); }
  else dlg.focus();
}
const closeOverlays = () => { if (menu.hidden && help.hidden) return false; overlay(menu, false); overlay(help, false); return true; };
chapBtn.addEventListener("click", e => { e.stopPropagation(); overlay(help, false); overlay(menu, menu.hidden); });
menu.querySelector(".gx-x").addEventListener("click", e => { e.stopPropagation(); overlay(menu, false); });
menu.addEventListener("click", e => { e.stopPropagation(); const b = e.target.closest("[data-i]"); if (b) { seekTo(T[ORDER[+b.dataset.i]] + .02); overlay(menu, false); } else if (e.target === menu) overlay(menu, false); });
menu.querySelector(".gx-copy").addEventListener("click", async e => {
  e.stopPropagation(); const b = e.currentTarget, u = new URL(location.href); u.search = ""; u.hash = "genesis=" + ORDER[sceneAt(seekT ?? t)];
  try { await navigator.clipboard.writeText(u.href); b.textContent = L3("Copied", "Kopyalandı", "Kopiert"); } catch (err) { b.textContent = u.href; }
  setTimeout(() => { b.textContent = L3("Copy link to this scene", "Bu sahnenin bağlantısını kopyala", "Link zu dieser Szene kopieren"); }, 1800);
});
help.querySelector(".gx-help-in").tabIndex = -1;
help.querySelector("dl").innerHTML = [["space", L3("pause / play", "duraklat / oynat", "Pause / Wiedergabe")], ["← →", L3("previous / next scene", "önceki / sonraki sahne", "vorige / nächste Szene")], ["c", L3("chapters", "bölümler", "Kapitel")],
  ["t", L3("theme: light · dark · Doomsday", "tema: açık · koyu · Doomsday", "Farbschema: hell · dunkel · Doomsday")], ["m", L3("sound", "ses", "Ton")], ["?", L3("this list", "bu liste", "diese Liste")], ["esc", L3("close a panel, or skip the film", "paneli kapat ya da filmi geç", "Panel schließen oder Film überspringen")]]
  .map(([k, v]) => `<dt><kbd>${k}</kbd></dt><dd>${v}</dd>`).join("");
help.addEventListener("click", e => { e.stopPropagation(); if (e.target === help) overlay(help, false); });
dlg.addEventListener("keydown", e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  /* Esc on a panel closes the panel here, so the dialog's cancel (which ends the film) never fires for it */
  if (e.key === "Escape" && closeOverlays()) { e.preventDefault(); e.stopPropagation(); }
  else if (e.key === "?") { e.preventDefault(); e.stopPropagation(); overlay(menu, false); overlay(help, help.hidden); }
  else if (e.key === "c" || e.key === "C") { e.preventDefault(); e.stopPropagation(); overlay(help, false); overlay(menu, menu.hidden); }
}, true);
/* explore: one parameter per scene, the plate and the tiles follow it; touching it pauses the film */
const EXPL = {
  kde: { name: L3("bandwidth h", "bant genişliği h", "Bandbreite h"), key: "h", lo: .02, hi: .4, log: true, fmt: v => v.toFixed(3) + (RC ? ` · ${Math.round(kmOf(v) * 1000)} m` : ""), hint: L3("narrow: needles · wide: the centres vanish", "dar: iğneler · geniş: merkezler kaybolur", "schmal: Nadeln · breit: die Zentren verschwinden"), cur: t => kdeH(t) },
  huff: { name: L3("distance decay β", "uzaklık sönümü β", "Distanzabfall β"), key: "beta", lo: .5, hi: 4, fmt: v => v.toFixed(2), hint: L3("low: shared catchments · high: hard terraces", "düşük: paylaşılan alanlar · yüksek: keskin teraslar", "niedrig: geteilte Gebiete · hoch: harte Terrassen"), cur: t => huffB(t) },
  cls: { name: L3("change threshold δ", "değişim eşiği δ", "Änderungsschwelle δ"), key: "delta", lo: .02, hi: .3, fmt: v => v.toFixed(2), hint: L3("|Δu| ≤ δ counts as stable", "|Δu| ≤ δ durağan sayılır", "|Δu| ≤ δ gilt als stabil"), cur: () => CL ? CL.delta : .1 }
};
let expId = null;
const toS = (E, v) => E.log ? Math.log(v / E.lo) / Math.log(E.hi / E.lo) : (v - E.lo) / (E.hi - E.lo), fromS = (E, q) => E.log ? E.lo * Math.pow(E.hi / E.lo, q) : E.lo + q * (E.hi - E.lo);
function expFrame(t) {
  const id = ORDER[sceneAt(t)], E = EXPL[id], on = !!E && !exiting && t < T.fly && (id !== "cls" || !!CL);
  if (id !== expId) { XP.h = XP.beta = null; if (expId === "cls" && XP.delta !== null) { XP.delta = null; classesFor(.1); } XP.delta = null; expId = id; if (E) { exp.querySelector(".gx-exp-n").textContent = E.name; exp.querySelector(".gx-exp-h").textContent = E.hint; } }
  exp.hidden = !on; if (!on) return;
  const v = E.cur(t); exp.querySelector(".gx-exp-v").textContent = E.fmt(v);
  if (document.activeElement !== expIn) expIn.value = String(Math.round(clamp(toS(E, v)) * 1000));
}
expIn.addEventListener("input", () => {
  const E = EXPL[expId]; if (!E) return; const v = fromS(E, +expIn.value / 1000);
  XP[E.key] = v; if (E.key === "delta") classesFor(v);
  if (mode === "auto" && !paused) { paused = true; markPlay(); }
  if (mode === "scroll") setMode("auto"), paused = true, markPlay();
});
["pointerdown", "wheel", "keydown", "click"].forEach(k => exp.addEventListener(k, e => e.stopPropagation(), { passive: true }));
/* a hidden tab pauses the film (and the sound); it resumes when the tab comes back */
let hidPaused = false;
document.addEventListener("visibilitychange", () => {
  if (closed) return;
  if (document.hidden) { if (mode === "auto" && !paused && !exiting) { paused = true; hidPaused = true; markPlay(); } if (AUD.ctx && AUD.on) AUD.ctx.suspend(); }
  else { if (hidPaused) { paused = false; hidPaused = false; markPlay(); } last = performance.now(); if (AUD.ctx && AUD.on) AUD.ctx.resume(); }
});
/* deep links: #genesis=<scene> */
setDeep(id => { if (id && ORDER.includes(id)) { fastSeek = true; seekTo(T[id] + .02); } });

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
const onCtl = e => e.target && e.target.closest && e.target.closest(".gx-ctl, .gx-bl, .gx-exp, .gx-menu, .gx-help, .gx-end");
dlg.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse" || e.button || onCtl(e)) return; drag = { x: e.clientX, y: e.clientY, az: camAz, el: camEl }; dlg.classList.add("gx-grab"); });
dlg.addEventListener("pointermove", e => {
  if (drag) { camAz = drag.az - (e.clientX - drag.x) * .006; camEl = clamp(drag.el + (e.clientY - drag.y) * .12, -28, 28); dragRel = performance.now(); return; }
  if (e.pointerType === "mouse" && !onCtl(e)) UP = { sx: e.clientX, sy: e.clientY, at: performance.now(), w: groundAt(e.clientX, e.clientY) };
});
addEventListener("pointerup", () => { if (drag) { drag = null; dragRel = performance.now(); dlg.classList.remove("gx-grab"); } });

function flows(dt) {
  if (W.F > .01) flowStep((x, y) => { const A = phaseA(t); return [(A[0] * x + A[1] * y) * .5, (A[2] * x + A[3] * y) * .5]; }, dt);
  else if (W.L > .01 && t >= T.huff && t < T.zipf) { const C = centres(t), b = huffB(t); flowStep((x, y) => { const j = huffAt(C, b, x, y)[1], dx = C[j][0] - x, dy = C[j][1] - y, d = Math.hypot(dx, dy); return d < .05 ? [0, 0] : [dx / d * .32, dy / d * .32]; }, dt); }
  else if (W.L > .01 && t >= T.div && t < T.lisa + .6) flowStep((x, y) => { const v = velDv(t, x, y); return [v[0] * .06, v[1] * .06]; }, dt);
}
function advance(h) {
  t += h;
  if (exiting) return;
  simulate(h); landStep(t, h); flows(h); snapMaybe();
}
function frame(now) {
  if (closed) return;
  if (window.__gxFreeze) return;   /* QA: stop the loop so a screenshot sees a still page */
  const wall = Math.min(.25, (now - last) / 1000), real = Math.min(.05, wall); last = now;
  perfFrame(wall);
  let adv = 0;
  if (exiting) adv = real;
  else if (seekT !== null) {
    if (seekT < t - 1e-3) rewind(seekT);
    adv = Math.min(seekT - t, Math.max(real, 1 / 60) * (fastSeek ? 30 : 9));
    if (seekT - t - adv < 1e-3) { adv = Math.max(0, seekT - t); seekT = null; fastSeek = false; }
  } else if (mode === "auto" && !paused) adv = real;
  const n = Math.max(1, Math.ceil(adv / (1 / 50)));
  for (let i = 0; i < n; i++) advance(adv / n);
  /* the trailer's cut: past the end of a span, run the models on to the next span's start, unseen, a time
     budget per frame; the screen keeps its last frame meanwhile */
  if (TRAILER && !exiting && seekT === null && mode === "auto") {
    const C = CUTS();
    if (cutTo === null) { const k = C.findIndex(([a, b]) => t >= a && t < b); if (k < 0) { const nx = C.find(([a]) => a > t); if (nx) cutTo = nx[0]; } }
    if (cutTo !== null) {
      const t0 = performance.now(); while (t < cutTo && performance.now() - t0 < 40) advance(Math.min(.02, cutTo - t));
      if (t >= cutTo - 1e-6) cutTo = null; else { raf = requestAnimationFrame(frame); return; }
    }
  }
  /* a turned camera drifts back to the choreography once the hand lets go */
  if (!drag && !pinch && performance.now() - dragRel > 1800) { camAz *= .965; camEl *= .965; camZoom = 1 + (camZoom - 1) * .965; }
  /* review mode (?gxat=): advance the models without drawing until just before the requested second */
  if (!isNaN(AT) && t < AT - .6) { W = weights(t); camera(t); raf = requestAnimationFrame(frame); return; }
  render(t);
  g.clearRect(0, 0, VW, VH); gt.clearRect(0, 0, VW, VH);
  if (!exiting) {
    drawHorizon(t); drawPaths(t); drawRT(t); drawJac(t); drawFlow(t, phaseY, W.F); drawHes(t); drawKde(t); drawFlow(t, landY, W.L * Math.max(.55 * up(t, T.huff + .8, .6) * down(t, T.zipf, .5), up(t, T.div, .6) * down(t, T.lisa, .6))); drawHuff(t); drawCities(t); drawProbe(t); drawMeasure(t); drawPlate(t);
    if (t >= T.c0) drawSignature(t);
    if (t >= T.fly) once("fly", flyEquation);
    hudFrame(t); expFrame(t); sparkFrame(t); audFrame(t, real);
    if (t >= T.flip0) startFlip(t, 1);
    if (flipFrame(t) >= 1 && t >= T.end) return finish();
  } else {
    startFlip(t, 1.9); audFrame(t, real);
    spark.style.opacity = "0"; hud.classList.add("gx-off"); $(".gx-ctl").classList.add("gx-off"); exp.hidden = true; menu.hidden = true; help.hidden = true;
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
  if (WK) { WK.terminate(); WK = null; }
  setDeep(null);   /* a later #genesis=<scene> replays the film from the page */
  if (PROTO) {
    const b = document.createElement("button"); b.className = "genesis-replay"; b.type = "button"; b.textContent = "↺ " + L3("Replay intro · prototype", "Girişi tekrar oynat · prototip", "Intro wiederholen · Prototyp");
    b.addEventListener("click", () => location.reload()); document.body.appendChild(b);
  }
}

const start = () => {
  if (!isNaN(AT)) {
    dlg.classList.add("gx-still");   /* review mode: no CSS fades, the frozen frame shows the final state */
    const dt = 1 / 60;
    /* once there, the film stays live but paused at that second: panels, sliders and the camera can be inspected */
    const run = () => { if (t < AT && !closed) { frame(last + dt * 1000); cancelAnimationFrame(raf); last += dt * 1000; setTimeout(run, 0); }
      else { paused = true; markPlay(); last = performance.now(); raf = requestAnimationFrame(frame); window.__gxReady = true; } };
    last = performance.now(); run(); return;
  }
  last = performance.now(); raf = requestAnimationFrame(frame);
  if (DEEP) onDeep(DEEP);
};
(document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start);
})();
