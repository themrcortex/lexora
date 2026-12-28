import map from "./curriculum-map.json" with { type: "json" };
import bank from "./bank.json" with { type: "json" };
import speech from "./src/content/speech.json" with { type: "json" };
import fs from "node:fs";
import assert from "node:assert/strict";
for (const [k, n] of Object.entries({
  grammar: 180,
  vocabulary: 150,
  reading: 90,
  writing: 60,
  listening: 60,
  mixed: 60,
})) {
  const a = bank.filter((q) => q.category === k).length;
  console.log(k, a);
  assert.equal(a, n);
}
for (const k of ["id", "stem"])
  assert.equal(new Set(bank.map((q) => q[k].trim().toLowerCase())).size, 600);
for (const q of bank) {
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
  if (q.category === "listening")
    assert(
      fs.statSync("public/speech/" + speech[q.audioRef] + ".wav").size > 1000,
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
