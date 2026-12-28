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
