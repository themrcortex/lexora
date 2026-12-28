import "fake-indexeddb/auto";
import { it, expect } from "vitest";
import {
  shuffle,
  correct,
  mastery,
  remaining,
  day,
  schedule,
  near,
} from "../engines";
import { item, norm } from "../content";
import { award, parse, initial } from "../db";
it("shuffle", () => {
  expect(shuffle([1, 2, 3], 9).sort()).toEqual([1, 2, 3]);
  expect(shuffle([1, 2], 1)).toEqual(shuffle([1, 2], 1));
});
it("clock", () => expect(remaining(4001, 3000)).toBe(2));
it("due", () => {
  expect(schedule(undefined, 0, 0).due).toBe(600000);
  expect(schedule(schedule(undefined, 4, 0), 4, day).due).toBe(7 * day);
});
it("mastery", () => {
  expect(mastery([], 0).score).toBeNull();
  expect(mastery([{ id: "x", ok: true, time: 0, hard: false }], 1, 0)).toEqual({
    score: 100,
    confidence: 10,
  });
});
it("normalize", () => {
  expect(norm(" يك ")).toBe("یک");
  expect(near("train", "tran")).toBeTruthy();
});
it("score", () => {
  const q = item.parse({
    id: "q1",
    topicId: "demo",
    lesson: "demo",
    category: "mixed",
    type: "blank",
    difficulty: "basic",
    stem: "demo",
    correctAnswer: "One",
    explanationFa: "demo",
  });
  expect(correct(q, " one")).toBe(true);
  expect(correct({ ...q, type: "open" })).toBeNull();
});
it("migration and reward", () => {
  const d = parse({ ...initial, version: 1 });
  award(d, "x", 0);
  award(d, "x", 1);
  expect(d.rewards.length).toBe(1);
  expect(() => parse({})).toThrow();
});
import map from "../../curriculum-map.json";
it("edition map and first term gate", () => {
  expect(map.topics).toHaveLength(33);
  expect(new Set(map.topics.map((a) => a.id)).size).toBe(33);
  for (const a of map.topics) {
    expect(a.sourceRefs.includes("111231")).toBe(!!a.workbook);
    expect(a.sourceRefs).toContain("111230");
    for (const p of a.page.split("–")) {
      expect(+p).toBeGreaterThanOrEqual([15, 49, 81][a.lesson - 1]);
      expect(+p).toBeLessThanOrEqual([47, 79, 107][a.lesson - 1]);
    }
  }
  expect(map.termScope).toBe("UNVERIFIED");
});
it("v2 fixture preserves personal ids, intervals and unfinished answers", () => {
  const q = item.parse({
    id: "qlegacy",
    lesson: "demo",
    topicId: "demo",
    category: "mixed",
    type: "blank",
    stem: "demo",
    correctAnswer: "yes",
    explanationFa: "demo",
    difficulty: "medium",
  });
  const legacy = {
    ...initial,
    version: 2,
    bank: [q],
    cards: { qlegacy: { ...schedule(undefined, 4, 0), star: true } },
    sessions: [
      {
        id: "old",
        keys: [q.id],
        seed: 123,
        flags: [q.id],
        answers: { qlegacy: "yes" },
        end: 500,
        self: {},
        done: 0,
        practice: false,
      },
    ],
  };
  const round = parse(JSON.parse(JSON.stringify(parse(legacy))));
  expect(round.cards.qlegacy.due).toBe(day);
  expect(round.sessions).toEqual(legacy.sessions);
  expect(round.bank).toEqual([q]);
  expect(() => parse({ ...legacy, bank: [] })).toThrow();
});
import { library } from "../content/library";
import { teaching } from "../content/teaching";
it("scores all 600 authored items, with explicit open exceptions", () => {
  expect(library).toHaveLength(600);
  expect(teaching).toHaveLength(map.topics.length);
  for (const q of library) {
    expect(correct(q, q.correctAnswer)).toBe(q.type === "open" ? null : true);
    expect(correct(q, "")).toBe(q.type === "open" ? null : false);
    for (const o of q.options)
      expect(correct(q, o)).toBe(o === q.correctAnswer);
  }
});
it("delayed retention, contradictory answers and repeated events", () => {
  const rows = [
    { id: "one", time: 0, ok: true, hard: false },
    { id: "one", time: day + 1, ok: false, hard: false },
  ];
  const x = mastery(rows, 2, day + 2);
  expect(x.score).toBe(33);
  expect(x.confidence).toBe(20);
  expect(mastery(rows, 2, day * 90).confidence).toBeLessThan(20);
  const d = parse(initial);
  award(d, "demo", day - 1);
  award(d, "demo", day);
  award(d, "demo", day);
  expect(d.rewards.length).toBe(2);
});
it("rejects invalid restore and mixed source shadowing", () => {
  const v = parse(initial);
  expect(() => parse({ ...v, extra: 1 })).toThrow();
  expect(() =>
    parse({ ...v, bank: [{ ...library[0], reviewStatus: "personal" }] }),
  ).toThrow();
  expect(parse(JSON.parse(JSON.stringify(v)))).toEqual(v);
});
