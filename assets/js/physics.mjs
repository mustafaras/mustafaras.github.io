const { PI, sin, cos, sinh, cosh, exp, sqrt } = Math;
const tau = 2 * PI;
const mix = (a, b, t) => a + (b - a) * t;
function tilt(x, y, z, cosine) {
  const sine = sqrt(1 - cosine*cosine);
  return [24 + x, 16 + cosine*y - sine*z, sine*y + cosine*z];
}
function ramp(t) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

// Tabulate each J₀ mode in normalized radius so the fixed rim is a
// sample, not an interpolation across a zero of the Bessel function.
const zeros = [2.4048255577, 5.5200781103, 8.6537279129];
const profiles = zeros.map(zero => Float64Array.from({ length: 1025 }, (_, i) => {
  const x = i * zero / 1024;
  let term = 1, sum = 1;
  for (let n = 1; n <= 24; n++) {
    term *= -x * x / (4 * n * n);
    sum += term;
  }
  return sum;
}));
function radial(n, r) {
  const i = r * 1024, table = profiles[n];
  return mix(table[Math.floor(i)], table[Math.ceil(i)], i % 1);
}

// Each function produces a material surface in the same 48 × 32 window.
// Rotation and tilt here are for projection, not changes to the physical laws.
export const fields = {
  minimal(age) {
    const alpha = PI / 2 * ramp((age - 7) / 10);
    const c = cos(alpha), s = sin(alpha);
    return (u, v) => {
      const a = tau * (u - .5), b = v / 11;
      const x = c*cosh(b)*cos(a) + s*sinh(b)*sin(a);
      const y = c*cosh(b)*sin(a) - s*sinh(b)*cos(a);
      const z = c*b + s*a;
      return tilt(6.6*z, 6.6*x, -6.6*y, .83);
    };
  },
  mobius(age) {
    const turn = age * .21;
    return (u,v) => {
      const a = tau*u, r = 14 + .44*v*cos(a/2);
      const y = r*sin(a + turn), z = .44*v*sin(a/2);
      return tilt(r*cos(a + turn), y, z, .52);
    };
  },
  torus(age) {
    const turn = age * .28;
    return (u,v) => {
      const a = tau*u, b = PI*v/16 + turn;
      const r = 14 + 6*cos(b), y = r*sin(a), z = 6*sin(b);
      return [...tilt(r*cos(a), y, z, .48), .69 + .28*cos(b)];
    };
  },
  lissajous(age) {
    const delta = PI / 2 * ramp(age / 6);
    return (u,v) => {
      const a = tau*u;
      return [24 + (17 + .21*v)*sin(3*a + delta), 16 + (11 - .2*v)*sin(2*a), 4*cos(a) + .32*v];
    };
  },
  kepler() {
    const e = .62, ratio = sqrt(1-e*e);
    return (u,v) => {
      const mean = tau*u;
      let E = mean;
      for (let k = 0; k < 5; k++) E -= (E - e*sin(E) - mean) / (1 - e*cos(E));
      const a = 16 + .29*v;
      return tilt(16*e + a*(cos(E)-e), a*ratio*sin(E), 0, .75);
    };
  },
  light(age) {
    const delta = PI / 2 * ramp((age - 3) / 9);
    return (u,v) => {
      const phi = 2.5*tau*u - 1.6*age, r = 8 + v*.32;
      return [48*u, 16 + r*cos(phi), r*cos(phi+delta)];
    };
  },
  string(age) {
    const t = age * 1.05;
    const mode = (n,u) => sin(n*PI*u) * cos(n*t);
    const b = ramp((age-5)/2), c = ramp((age-11)/2);
    return (u,v) => {
      const y = mix(mix(mode(1,u),mode(2,u),b),mode(3,u),c);
      return [u*48, 16 + 10*y + v*.29, v*.6, .55 + .45*Math.abs(y)];
    };
  },
  drum(age) {
    const b = ramp((age-5)/2), c = ramp((age-11)/2);
    const amplitudes = zeros.map(k => cos(k * age * .43));
    return (u,v) => {
      const r = (v+16)/32, a = tau*u;
      const mode = n => radial(n,r) * amplitudes[n];
      const height = 10 * mix(mix(mode(0),mode(1),b),mode(2),c);
      return [24 + 20*r*cos(a), 16 + 9*r*sin(a) - height, 14*r*sin(a) + .55*height];
    };
  },
  soliton(age) {
    const peak = 1.8 * (age - 9);
    return (u,v) => {
      const x = u*48 - 24;
      const amplitude = .9 / cosh(sqrt(1.8)*(x-peak)/2) ** 2;
      return [24 + x + v*.17, 21 + v*.48 - 17*amplitude, v*.55 + 6*amplitude];
    };
  },
  heat(age) {
    const t = .9 + age, D = 1.5;
    return (u,v) => {
      const x = 48*u - 24;
      const density = exp(-x*x/(4*D*t))/sqrt(4*PI*D*t);
      return [x + 24 + v*.19, 21 + v*.46 - 72*density, v*.58 + 18*density];
    };
  }
};

export function marker(id, age) {
  switch (id) {
    case "kepler": return [age/18, .5];
    case "soliton": return [.5 + 1.8*(age-9)/48, .5];
    case "heat": return [.5 + sqrt(3*(.9+age))/48, .5];
    case "mobius": return [age/18, .8];
    case "drum": return [age/18, zeros[0]/zeros[2]];
    default: return [.5 - .46*cos(age*PI/9), .5];
  }
}
