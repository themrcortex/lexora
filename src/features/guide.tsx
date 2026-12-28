import { Order, Feedback, Formula } from "./pieces";
import { useEffect, useState } from "react";
import { within, library } from "../content/library";
import { teaching } from "../content/teaching";
import { topics } from "../../curriculum-map.json";
import type { Props } from ".";
import { img, go } from "../app/nav";
import type { Q } from "../content";
import { Sound } from "./tools";
import speech from "../content/speech.json";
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
export function Guide({
  r,
  t,
  s,
  save,
  id,
  begin,
  motion,
}: Props & {
  begin: (q: Q[], n: number, p: boolean, workbook?: boolean) => void;
}) {
  const [lesson, L] = useState(0),
    [size, Z] = useState(18),
    [word, W] = useState(""),
    [draft, D] = useState(""),
    [reveal, R] = useState(false),
    [step, I] = useState(0),
    [reply, F] = useState("");
  const scope = within(s.lastPage),
    list = scope.filter(
      (a) =>
        (!lesson || lesson === a.lesson) &&
        (r === "workbook" ? a.workbook : r === "lessons" || r === a.skill),
    );
  const a =
    scope.find((a) => a.id === (id || s.current)) ||
    (!id ? scope[0] : undefined);
  const done = r === "workbook" ? s.work : s.studied;
  useEffect(() => {
    if (r === "lesson/topic" && a && a.id !== s.current)
      save((d) => {
        d.current = a.id;
      });
  }, [r, id]);
  if (r !== "lesson/topic") {
    return (
      <>
        <div className="panel">
          <img
            className="art"
            style={{ float: "inline-end" }}
            src={img(r)}
            alt=""
          />
          <b>
            {t("پیشرفت", "Progress")}　
            <bdi dir="ltr">
              {list.filter((q) => done.includes(q.id)).length} / {list.length}
            </bdi>
          </b>
          <progress
            max={list.length || 1}
            value={list.filter((q) => done.includes(q.id)).length}
          />
          {[0, 1, 2, 3].map((n) => (
            <button key={n} aria-pressed={lesson === n} onClick={() => L(n)}>
              {n ? t("درس ", "Lesson ") + n : t("همه", "All")}
            </button>
          ))}
        </div>
        {!list.length && (
          <a className="primary" href="#settings">
            {t("تغییر محدوده مطالعه", "Change scope")}
          </a>
        )}
        {list.map((q, i) => (
          <div key={q.id}>
            {q.lesson !== list[i - 1]?.lesson && <h2 dir="ltr">{q.title}</h2>}
            <article id={q.id} className="stage">
              <img
                src={img(
                  (
                    { intro: "onboarding", review: "completion" } as Record<
                      string,
                      string
                    >
                  )[q.skill] || q.skill,
                )}
                alt=""
              />
              <a href={"#lesson/topic:" + q.id}>
                <span dir="ltr">{q.en}</span> {done.includes(q.id) ? "✓" : ""}
              </a>
              <p lang="fa" dir="rtl">
                {q.goal}
              </p>
              <small>
                {t("صفحه ", "Page ")}
                <bdi>{r === "workbook" ? q.workbook : q.page}</bdi>
              </small>
              {r === "workbook" && (
                <button
                  onClick={() =>
                    begin(
                      library.filter((z) => z.topicId === q.id),
                      5,
                      true,
                      true,
                    )
                  }
                >
                  {t("تمرین کتاب کار", "Workbook practice")}
                </button>
              )}
            </article>
          </div>
        ))}
      </>
    );
  }
  if (!a)
    return (
      <a className="primary" href="#lessons">
        {t("مبحث در این محدوده نیست. بازگشت", "Out of scope. Return")}
      </a>
    );
  const [lessonText, example, note] = teaching[topics.indexOf(a)];
  const qs = library.filter((q) => q.topicId === a.id),
    q = qs[step % qs.length],
    next = scope[scope.indexOf(a) + 1];
  const voice =
    q.audioRef ||
    Object.keys(speech).find(
      (k) => speech[k as keyof typeof speech] === "stress" + (a.lesson - 1),
    )!;
  const selected = library.find((z) => z.lemma === word.toLowerCase());
  return (
    <div className="study">
      <a href="#lessons">
        ‹ {a.title} · {a.page}
      </a>
      <h2 dir="ltr">{a.en}</h2>
      <article dir="rtl" lang="fa">
        <b>{a.goal}</b>
        <p>{lessonText}</p>
        <div dir="ltr" className="example">
          {example
            .split(" ")
            .map((w, j) =>
              j % 2 ? <b key={j}> {w} </b> : <span key={j}> {w} </span>,
            )}
        </div>
        <small>{note}</small>
      </article>
      {a.id.endsWith("-6") && <Formula lesson={a.lesson} t={t} />}
      {a.skill === "reading" && (
        <article>
          <button onClick={() => Z(Math.min(30, size + 2))}>A+</button>
          <button onClick={() => Z(Math.max(16, size - 2))}>A−</button>
          <p dir="ltr" className="read" style={{ fontSize: size }}>
            {q.stem
              .split("\n")[0]
              .split(" ")
              .map((w, i) => (
                <button key={i} onClick={() => W(w.replace(/[^a-z]/gi, ""))}>
                  {w}{" "}
                </button>
              ))}
          </p>
          {word && (
            <div>
              {word} ·{" "}
              {selected?.meaning ||
                t("در فرهنگ کوچک نیست", "Not in short dictionary")}{" "}
              <Sound text={word} t={t} />
            </div>
          )}
          <button
            onClick={() => {
              I((step + 5) % qs.length);
              F("");
              R(false);
              W("");
            }}
          >
            {t("متن بعدی", "Next text")}
          </button>
        </article>
      )}
      {["pronunciation", "listening"].includes(a.skill) && (
        <article>
          <Sound text={voice} t={t} />
          <details>
            <summary>{t("متن تمرین", "Transcript")}</summary>
            <p dir="ltr">{voice}</p>
          </details>
          <small>
            {t(
              "صدای مصنوعی تمرینی، بدون ارزیابی لهجه",
              "Synthetic voice • no accent grading",
            )}
          </small>
        </article>
      )}
      {a.skill === "writing" && (
        <article>
          <label>
            {t("جمله خودت را بنویس", "Write a sentence")}
            <textarea
              dir="ltr"
              value={draft}
              onChange={(e) => D(e.target.value)}
            />
          </label>
          {[
            "فاعل و فعل هماهنگ‌اند",
            "ساختار این درس درست است",
            "حرف بزرگ و نشانه‌گذاری درست است",
          ].map((v, i) => (
            <label key={v}>
              <input type="checkbox" />
              {t(v, ["Agreement", "Target structure", "Punctuation"][i])}
            </label>
          ))}
        </article>
      )}
      <article>
        <h3>{t("حالا تو امتحان کن", "Your turn")}</h3>
        {a.skill === "conversation" && (
          <img className="art" src={img("conversation")} alt="" />
        )}
        {a.skill === "conversation" && (
          <Sound text={q.stem.split(": ").at(-1)!} t={t} />
        )}
        <p className="example" dir="auto">
          {q.stem}
        </p>
        {q.type === "order" ? (
          <Order
            q={q}
            t={t}
            value={reply}
            onChange={(v) => {
              F(v);
              R(false);
            }}
          />
        ) : q.options.length ? (
          q.options.map((o) => (
            <button
              key={o}
              aria-pressed={reply === o}
              onClick={() => {
                F(o);
                R(true);
              }}
            >
              {o}
            </button>
          ))
        ) : (
          <input
            dir="ltr"
            aria-label="Practice"
            value={reply}
            onChange={(e) => {
              F(e.target.value);
              R(false);
            }}
          />
        )}
        <p />
        <button onClick={() => R(true)}>{t("بررسی پاسخ", "Check")}</button>
        {reveal && <Feedback {...{ q, t, motion, reply }} />}
        <button
          onClick={() => {
            R(false);
            F("");
            I(step + 1);
          }}
        >
          {t("تمرین بعدی", "Next exercise")}
        </button>
      </article>
      <button className="primary" onClick={() => begin(qs, 5, false)}>
        {t("آزمون ۵ سؤالی", "5-question quiz")}
      </button>
      <button
        aria-pressed={s.studied.includes(a.id)}
        onClick={() =>
          save((d) => {
            d.studied = d.studied.includes(a.id)
              ? d.studied.filter((k) => k !== a.id)
              : [...d.studied, a.id];
          })
        }
      >
        {s.studied.includes(a.id) ? "✓ " : ""}
        {t("مطالعه کردم", "Studied")}
      </button>
      {next && (
        <button onClick={() => go("lesson/topic:" + next.id)}>
          {t("مبحث بعدی", "Next topic")}
        </button>
      )}
    </div>
  );
}
