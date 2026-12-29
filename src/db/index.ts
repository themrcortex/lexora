import { ids as builtin } from "../content/library";
import { openDB } from "idb";
import { z } from "zod";
import { bank } from "../content";
import { useEffect, useState } from "react";
const n = z.number().int().nonnegative(),
  str = z.string().max(10000),
  ids = z.array(str),
  dict = <T extends z.ZodType>(t: T) =>
    z.record(z.string().regex(/^q[\w-]+$/), t);
const session = z.object({
  id: str,
  seed: n,
  position: n.optional(),
  keys: ids.min(1),
  answers: dict(str),
  flags: ids,
  self: dict(z.boolean()),
  end: n,
  practice: z.boolean(),
  workbook: z.boolean().optional(),
  checkedAnswer: str.optional(),
  study: str.optional(),
  done: n,
});
const schema = z
  .object({
    version: z.literal(3),
    current: str.default(""),
    work: ids.default([]),
    rev: n,
    en: z.boolean(),
    motion: z.boolean(),
    theme: z.enum(["system", "dark", "light", "focus"]),
    bank,
    notes: z.array(z.object({ id: str, topic: str, body: str, time: n })),
    studied: ids,
    cards: dict(
      z.object({
        ease: z.number().min(1.3),
        count: n,
        lapses: n,
        interval: n,
        due: n,
        star: z.boolean(),
      }),
    ),
    sessions: z.array(session),
    rewards: ids,
    focus: z.object({
      end: n,
      left: n,
      start: n,
      minutes: n.min(1).max(300),
      eyes: n,
    }),
    logs: z.array(z.object({ time: n, ms: n })),
    scope: str,
    lastPage: z.number().int().min(15).max(107).default(107),
  })
  .strict()
  .refine((s) => {
    if (s.bank.some((q) => builtin.has(q.id) || q.reviewStatus !== "personal"))
      return false;
    const keys = new Set([...builtin, ...s.bank.map((q) => q.id)]);
    return (
      Object.keys(s.cards).every((k) => keys.has(k)) &&
      s.sessions.every(
        (x, i) =>
          (x.done || i === s.sessions.length - 1) &&
          (x.position ?? 0) < x.keys.length &&
          (!x.checkedAnswer ||
            (x.practice && x.keys.includes(x.checkedAnswer))) &&
          x.flags.every((k) => x.keys.includes(k)) &&
          Object.keys(x.self).every((k) => x.keys.includes(k)) &&
          new Set(x.keys).size === x.keys.length &&
          x.keys.every((k) => keys.has(k)) &&
          Object.keys(x.answers).every((k) => x.keys.includes(k)),
      ) &&
      new Set(s.rewards).size === s.rewards.length
    );
  });
export type State = z.infer<typeof schema>;
export const initial: State = {
  version: 3,
  current: "",
  work: [],
  rev: 0,
  en: false,
  motion: true,
  theme: "system",
  bank: [],
  notes: [],
  studied: [],
  cards: {},
  sessions: [],
  rewards: [],
  focus: { minutes: 25, left: 1500000, end: 0, start: 0, eyes: 20 },
  logs: [],
  scope: "",
  lastPage: 107,
};
export const parse = (v: unknown) =>
  schema.parse(
    z.object({ version: z.union([z.literal(1), z.literal(2)]) }).safeParse(v)
      .success
      ? { scope: "", ...(v as object), version: 3 }
      : v,
  );
export type Save = (fn: (d: State) => void) => Promise<boolean>;
export function useStore() {
  const [s, set] = useState(initial),
    [err, error] = useState("");
  useEffect(() => {
    const read = async () =>
      set(parse((await (await db()).get("data", "app")) ?? initial));
    const refresh = () =>
      read().catch(() => error("Storage error / خطای خواندن"));
    refresh();
    channel.onmessage = refresh;
    return () => {
      channel.onmessage = null;
    };
  }, []);
  const save: Save = async (fn) => {
    try {
      const tx = (await db()).transaction("data", "readwrite"),
        d = parse((await tx.store.get("app")) ?? initial);
      fn(d);
      d.rev++;
      const valid = parse(d);
      await tx.store.put(valid, "app");
      await tx.done;
      set(valid);
      channel.postMessage(true);
      error("");
      return true;
    } catch {
      error("ذخیره نشد، داده یا فضای ذخیره را بررسی کنید / Save failed");
      return false;
    }
  };
  return [s, save, err] as const;
}
const channel = (() => {
  try {
    return new BroadcastChannel("lexora");
  } catch {
    return {
      onmessage: null as null | (() => void),
      postMessage: (_v: boolean) => {},
    };
  }
})();
const database = openDB("lexora", 2, {
  upgrade(d) {
    if (!d.objectStoreNames.contains("data")) d.createObjectStore("data");
  },
});
function db() {
  return database;
}
export function award(d: State, key: string, time = Date.now()) {
  const event = new Date(time).toISOString().slice(0, 10) + "/" + key;
  if (!d.rewards.includes(event)) d.rewards.push(event);
}
