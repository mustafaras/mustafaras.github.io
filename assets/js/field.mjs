export const W = 48, H = 32, seed = 1955;
export const origin = [13, 16], pole = [34, 10];
export const A = (x, y) => Math.exp(-((x - pole[0]) ** 2 + (y - pole[1]) ** 2) / 135);
export function barrierX(y) { return 23 + 0.32 * (y - 16); }
export const B = (x, y) => Math.exp(-((x - barrierX(y)) ** 2 / 4 + ((y - 16) / 7) ** 6));
export function initial(x, y) {
  const noise = Math.sin(seed + 127 * x + 17 * y) * 0.08;
  return (0.68 + noise) * Math.exp(-((x - origin[0]) ** 2 + (y - origin[1]) ** 2) / 40);
}
