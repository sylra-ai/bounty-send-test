// parseDuration('1h30m') -> milliseconds. Supported units: s, m, h, d.
const UNIT = { s: 1000, m: 60_000, h: 3_600_000, d: 86_400_000 };

export function parseDuration(text) {
  const re = /(\d+)([smhd])/g;
  let total = 0;
  let matched = false;
  for (const [, n, unit] of text.matchAll(re)) {
    matched = true;
    total += Number(n) * (UNIT[unit] ?? 0);
  }
  if (!matched) throw new Error(`not a duration: ${text}`);
  return total;
}
