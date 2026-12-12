import { W, H, A, B, initial } from "./field.mjs";

export const defaults = () => ({ p: [36, 14, 48, 52], enabled: "1111", step: 0 });
export const limit = 500;

const grid = fn => Float64Array.from({ length: W * H }, (_, i) => fn(i % W, Math.floor(i / W)));
const attraction = grid(A), barrier = grid(B);
export const start = () => grid(initial);

// One conservative face flux, added to the receiving cell and subtracted
// from its neighbour. There are no faces across the outer boundary.
export function advance(u, state) {
  const [D, r, beta, lambda] = state.p.map((v, i) => state.enabled[i] === "1" ? v / 100 : 0);
  const dt = 0.16, next = u.slice();
  function face(i, j) {
    const speed = beta * (attraction[j] - attraction[i]);
    const mass = dt * (D * (u[i] - u[j]) + speed * (speed >= 0 ? u[i] : u[j]));
    next[i] -= mass;
    next[j] += mass;
  }
  for (let i = 0; i < u.length; i++) {
    if (i % W < W - 1) face(i, i + 1);
    if (i + W < u.length) face(i, i + W);
    next[i] += dt * u[i] * (r * (1 - u[i]) - lambda * barrier[i]);
    if (!Number.isFinite(next[i]) || next[i] < 0) throw RangeError("Invalid density");
  }
  return next;
}
