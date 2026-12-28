import { z } from "zod";
z.config({ jitless: true });
export const cats = [
  "grammar",
  "vocabulary",
  "reading",
  "writing",
  "listening",
  "mixed",
  "conversation",
  "workbook",
] as const;
const text = z.string().trim().min(1).max(5000);
export const item = z
  .object({
    id: z.string().regex(/^q[\w-]{1,60}$/),
    topicId: text,
    lesson: text,
    category: z.enum(cats),
    difficulty: z.enum(["basic", "medium", "advanced"]),
    type: z.enum([
      "choice",
      "blank",
      "boolean",
      "match",
      "order",
      "correct",
      "open",
      "reading",
    ]),
    stem: text,
    correctAnswer: text,
    explanationFa: text,
    options: z.array(text).max(12).default([]),
    acceptedVariants: z.array(text).default([]),
    rubric: text.optional(),
    audioRef: text.optional(),
    maxScore: z.number().positive().max(100).default(1),
    teaching: text.optional(),
    lemma: text.optional(),
    meaning: text.optional(),
    pos: text.optional(),
    ipa: text.optional(),
    example: text.optional(),
    sourceRefs: z.array(text).default([]),
    reviewStatus: z.enum(["personal", "author"]).default("personal"),
  })
  .strict()
  .refine(
    (q) =>
      !["choice", "boolean"].includes(q.type) ||
      (q.options.length >= 2 && q.options.includes(q.correctAnswer)),
  )
  .refine(
    (q) =>
      new Set(q.options.map(norm)).size === q.options.length &&
      (!q.options.length || q.options.includes(q.correctAnswer)),
  )
  .refine((q) => q.type !== "open" || !!q.rubric)
  .refine((q) => q.category !== "listening" || !!q.audioRef);
export function norm(v: string) {
  return v
    .trim()
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\s+/g, " ");
}
export const bank = z
  .array(item)
  .max(2000)
  .refine(
    (b) =>
      new Set(b.map((q) => q.id)).size === b.length &&
      new Set(b.map((q) => norm(q.stem) + "|" + q.audioRef)).size === b.length,
  );
export type Q = z.infer<typeof item>;
