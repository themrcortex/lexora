import { useState } from "react";
import { topics } from "../../curriculum-map.json";
import type { Props } from "./index";
export const guided = [
  "lessons",
  "lesson/topic",
  "workbook",
  "grammar",
  "vocabulary",
  "pronunciation",
  "conversation",
  "writing",
  "reading",
  "listening",
];
export function Guide({ r, t, s, save }: Props) {
  const [lesson, L] = useState(0);
  const page = (x: string) => Number(x.split("–")[0]);
  const list = topics.filter(
    (a) =>
      page(a.page) <= s.lastPage &&
      (!lesson || a.lesson === lesson) &&
      (r === "workbook"
        ? !!a.workbook
        : ["lessons", "lesson/topic"].includes(r) || a.skill === r),
  );
  const done = (id: string) => s.studied.includes(id);
  const next = list.find((a) => !done(a.id));
  return (
    <>
      <article className="hero">
        <small>VISION 2 · 111230 / 111231</small>
        <h2>
          {t("برنامهٔ مطالعه", "Study plan")}　
          {list.filter((a) => done(a.id)).length} / {list.length}
        </h2>
        <label>
          {t("تا صفحهٔ کتاب دانش‌آموز", "Through student book page")}{" "}
          <select
            style={{ color: "#252337", background: "white" }}
            value={s.lastPage}
            onChange={(e) => {
              const n = Number(e.target.value);
              L(0);
              save((d) => {
                d.lastPage = n;
              });
            }}
          >
            {Array.from({ length: 93 }, (_, i) => (
              <option key={i} value={15 + i}>
                {i + 15}
              </option>
            ))}
          </select>
        </label>
        <p>
          {t(
            "حد مطالعه را طبق گفتهٔ معلم تنظیم کنید. پیش‌فرض کل کتاب است.",
            "Choose the cutoff given by your teacher. Defaults to the whole book.",
          )}
        </p>
        {next && (
          <button onClick={() => document.getElementById(next.id)?.focus()}>
            {t("مبحث بعدی", "Next topic")} · {next.en}
          </button>
        )}
      </article>
      {[0, 1, 2, 3].map((n) => (
        <button
          key={n}
          aria-pressed={lesson === n}
          className={lesson === n ? "selected" : ""}
          onClick={() => L(n)}
        >
          {n ? t("درس ", "Lesson ") + n : t("همه", "All")}
        </button>
      ))}
      {!list.length && (
        <p>{t("در این محدوده مبحثی نیست.", "No topics in range.")}</p>
      )}
      {list.map((a, i) => {
        const end = Math.min(s.lastPage, Number(a.page.split("–").at(-1))),
          start = page(a.page);
        return (
          <div key={a.id}>
            {list[i - 1]?.lesson !== a.lesson && (
              <h2 dir="ltr">
                {a.lesson} · {a.title}
              </h2>
            )}
            <article id={a.id} tabIndex={-1}>
              <small>
                {t("دانش‌آموز", "Student book")}{" "}
                <bdi dir="ltr">{start === end ? start : start + "–" + end}</bdi>
                {a.workbook && (
                  <>
                    　·　
                    {t(
                      "تمرین مرتبط در کتاب کار",
                      "Related workbook practice",
                    )}{" "}
                    <bdi dir="ltr">{a.workbook}</bdi>
                  </>
                )}
              </small>
              <h3 dir="ltr">{a.en}</h3>
              <p lang="fa" dir="rtl">
                {a.goal}
              </p>
              <button
                aria-pressed={done(a.id)}
                onClick={() =>
                  save((d) => {
                    d.studied = d.studied.includes(a.id)
                      ? d.studied.filter((k) => k !== a.id)
                      : [...d.studied, a.id];
                  })
                }
              >
                {done(a.id)
                  ? t("✓ مطالعه شد", "✓ Studied")
                  : t("مطالعه کردم", "Mark studied")}
              </button>
            </article>
          </div>
        );
      })}
    </>
  );
}
