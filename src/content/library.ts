import { bank } from ".";
import raw from "../../bank.json";
import { topics } from "../../curriculum-map.json";
export const library = bank.parse(raw);
export const ids = new Set(library.map((q) => q.id));
export const chapter = (id: string) => topics.find((a) => a.id === id);
export const within = (last: number) =>
  topics.filter((a) => parseInt(a.page) <= last);
export const today = (r: string[]) =>
  r.filter((k) => k.startsWith(new Date().toISOString().slice(0, 10))).length;
