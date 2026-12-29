import { norm, type Q } from "../content";
export function shuffle<T>(list: T[], seed: number) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = Math.floor((seed / 2 ** 32) * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
export const correct = (q: Q, v = "") =>
  q.type === "open"
    ? null
    : [q.correctAnswer, ...q.acceptedVariants].some(
        (a) => answerKey(a) === answerKey(v),
      );
export const day = 86400000;
export function schedule(
  c = { ease: 2.5, count: 0, interval: 0, lapses: 0 },
  g = 4,
  now = Date.now(),
) {
  const count = g < 3 ? 0 : c.count + 1,
    interval = !count
      ? 0
      : count === 1
        ? 1
        : count === 2
          ? 6
          : Math.round(c.interval * c.ease);
  return {
    count,
    interval,
    lapses: c.lapses + Number(!count),
    ease: Math.max(1.3, c.ease + 0.1 - (5 - g) * (0.08 + (5 - g) * 0.02)),
    due: now + (interval * day || 600000),
  };
}
type Answer = { id: string; ok: boolean; time: number; hard: boolean };
export function mastery(rows: Answer[], total: number, now = Date.now()) {
  if (!rows.length) return { score: null, confidence: 0 };
  const seen = new Map<string, number>(),
    ret = rows.filter((a) => {
      const prev = seen.get(a.id);
      seen.set(a.id, a.time);
      return prev !== undefined && a.time - prev >= day;
    });
  const avg = (a: Answer[]) =>
    a.length ? a.filter((x) => x.ok).length / a.length : null;
  const parts = [
    [0.4, avg(rows)],
    [0.25, avg(ret)],
    [0.25, avg(rows.filter((a) => a.hard))],
    [0.1, total ? Math.min(1, seen.size / total) : null],
  ].filter((v) => v[1] != null) as number[][];
  return {
    score: Math.round(
      (100 * parts.reduce((s, [w, n]) => s + w * n, 0)) /
        parts.reduce((s, [w]) => s + w, 0),
    ),
    confidence: Math.round(
      100 *
        Math.min(1, rows.length / 10, seen.size / 5) *
        Math.exp(-Math.max(0, now - rows.at(-1)!.time) / (30 * day)),
    ),
  };
}
export const remaining = (end: number, now = Date.now()) =>
  Math.max(0, Math.ceil((end - now) / 1000));
export function near(a: string, b: string) {
  a = norm(a);
  b = norm(b);
  if (a.includes(b)) return true;
  if (b.length < 3 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return (
    a.slice(i + Number(a.length >= b.length)) ===
    b.slice(i + Number(b.length >= a.length))
  );
}

export function answerKey(text: string) {
  return norm(
    text
      .normalize("NFKC")
      .replace(/[۰-۹٠-٩]/g, (d) => String(d.charCodeAt(0) % 16))
      .replace(/[‘’]/g, "'")
      .replace(/[\u200e\u200f]/g, ""),
  )
    .replace(/([a-z0-9آ-ی])[.!?؟]+$/i, "$1")
    .replace(/\s+([,;:])/g, "$1");
}

// Revisit recent misses, then rotate formats before repeating a question type.
export function practiceSet(
  list: Q[],
  count: number,
  seed: number,
  history: Map<string, { ok: boolean; time: number }>,
) {
  const sorted = shuffle(list, seed).sort((a, b) => {
    const x = history.get(a.id),
      y = history.get(b.id);
    const rank = (z: typeof x) => (!z ? 1 : z.ok ? 2 : 0);
    return rank(x) - rank(y) || (x?.time || 0) - (y?.time || 0);
  });
  const picked: Q[] = [];
  const add = (q?: Q) => {
    if (q && picked.length < count && !picked.includes(q)) picked.push(q);
  };
  sorted
    .filter((q) => history.get(q.id)?.ok === false)
    .slice(0, 2)
    .forEach(add);
  for (const kind of ["Pic", "Build"])
    add(
      sorted.find(
        (q) => q.id.startsWith("qScene" + kind) && !history.get(q.id),
      ),
    );
  const types = new Set(picked.map((q) => q.type));
  for (const q of sorted)
    if (!types.has(q.type) && q.type !== "open" && !history.get(q.id)?.ok) {
      types.add(q.type);
      add(q);
    }
  sorted.forEach(add);
  return picked;
}
