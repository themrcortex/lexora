import { useMemo, useState } from "react";
import { award } from "../db";
import type { Q } from "../content";
import { shuffle } from "../engines";
import { Celebrate } from "./pieces";
import type { Props } from ".";
export function Pairs({ pool, t, motion, save }: Props & { pool: Q[] }) {
  const [round, next] = useState(() => Date.now() >>> 0);
  const words = useMemo(() => {
    const seen = new Set<string>();
    return shuffle(pool, round)
      .filter((q) => {
        if (!q.lemma || !q.meaning || seen.has(q.lemma) || seen.has(q.meaning))
          return false;
        seen.add(q.lemma);
        seen.add(q.meaning);
        return true;
      })
      .slice(0, 5);
  }, [round, pool]);
  const [chosen, C] = useState<{ side: number; id: string }>(),
    [done, D] = useState<string[]>([]),
    [error, E] = useState<string[]>([]);
  const complete = words.length > 0 && done.length === words.length;
  function pick(q: Q, side: number) {
    E([]);
    if (!chosen || chosen.side === side) {
      C(chosen?.id === q.id ? undefined : { id: q.id, side });
      return;
    }
    C(undefined);
    if (chosen.id !== q.id) {
      E([chosen.id, q.id]);
      return;
    }
    D((ids) => [...ids, q.id]);
    save((d) => award(d, "pairs/" + q.id));
  }
  return (
    <article className="pairs">
      <a href="#exams" className="lessonlink">
        {t("بازگشت به تمرین‌ها", "Back to practice")}
      </a>
      {words.length < 2 ? (
        <p>
          {t(
            "در محدودهٔ فعلی واژهٔ کافی نیست. محدوده را در تنظیمات تغییر بده.",
            "Too few words in scope. Adjust your study range.",
          )}
        </p>
      ) : (
        <>
          <progress
            max={words.length}
            value={done.length}
            aria-label={t("جفت‌های پیدا شده", "Pairs matched")}
          />
          <h2>
            {t("واژه و معنی را به هم وصل کن", "Match the word to its meaning")}
          </h2>
          <div className="pairGrid" dir="ltr">
            {[words, shuffle(words, round + 100)].map((group, side) => (
              <div key={side}>
                {group.map((q) => (
                  <button
                    dir="auto"
                    key={q.id}
                    className={
                      done.includes(q.id)
                        ? "matched"
                        : error.includes(q.id)
                          ? "danger"
                          : ""
                    }
                    disabled={done.includes(q.id)}
                    aria-pressed={chosen?.id === q.id && chosen.side === side}
                    onClick={() => pick(q, side)}
                  >
                    {side ? q.meaning : q.lemma}
                  </button>
                ))}
              </div>
            ))}
          </div>
          <div role="status">
            {complete
              ? t("آفرین! همه را پیدا کردی.", "You matched them all!")
              : error.length
                ? t(
                    "این دو هم‌معنی نیستند. دوباره امتحان کن.",
                    "Try another pair.",
                  )
                : done.length + " / " + words.length}
          </div>
          {complete && (
            <>
              <Celebrate motion={motion} />
              <button
                className="primary wide"
                onClick={() => {
                  D([]);
                  next(round + 1);
                }}
              >
                {t("دور بعدی", "Next round")}
              </button>
            </>
          )}
        </>
      )}
    </article>
  );
}
