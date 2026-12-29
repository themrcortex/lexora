import { existsSync } from "node:fs";
import map from "./curriculum-map.json" with { type: "json" };
import bank from "./bank.json" with { type: "json" };
import assert from "node:assert/strict";
for (const [k, n] of Object.entries({
  grammar: 180,
  vocabulary: 168,
  reading: 150,
  writing: 78,
  mixed: 60,
})) {
  const a = bank.filter((q) => q.category === k).length;
  console.log(k, a);
  assert.equal(a, n);
}
for (const k of ["id", "stem"])
  assert.equal(new Set(bank.map((q) => q[k].trim().toLowerCase())).size, 636);
for (const q of bank) {
  assert(!q.audioRef);
  if (q.id.startsWith("qScenePic"))
    for (const name of q.options)
      assert(
        existsSync("public/art/" + name + ".svg"),
        "missing illustration " + name,
      );
  assert(
    map.topics.some((t) => t.id === q.topicId) &&
      q.correctAnswer &&
      q.explanationFa &&
      q.reviewStatus === "author",
  );
  if (q.options.length)
    assert(
      q.options.includes(q.correctAnswer) &&
        new Set(q.options).size === q.options.length,
    );
}
for (const t of map.topics)
  assert(bank.filter((q) => q.topicId === t.id).length >= 5);
console.log(
  "topics",
  map.topics.length,
  "keys",
  Object.fromEntries(
    [0, 1, 2, 3].map((i) => [
      i,
      bank.filter((q) => q.options.indexOf(q.correctAnswer) === i).length,
    ]),
  ),
);
const shapes = bank.map((q) =>
  q.stem
    .replace(/\d+|___/g, "#")
    .split(/\s+/)
    .filter(Boolean),
);
let similar = 0;
for (const [i, a] of shapes.entries())
  for (const b of shapes.slice(i + 1))
    if (
      a.filter((x) => b.includes(x)).length / Math.max(a.length, b.length) >
      0.85
    )
      similar++;
console.log(
  "pairs over 85% token overlap (includes shared passages)",
  similar,
  "term:",
  map.termScope,
  "teacher review: absent",
);
