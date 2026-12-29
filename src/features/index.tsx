import { Pairs } from "./pairs";
import { Bookshelf, Grammar } from "./books";

import { Answer } from "./answer";
import { Feedback, Celebrate } from "./pieces";
import { Guide, guided } from "./guide";
import { useEffect, useState, useRef } from "react";
import { type State, type Save, award, parse } from "../db";
import { type Q, bank, norm } from "../content";
import {
  practiceSet,
  near,
  remaining,
  correct,
  day,
  mastery,
  shuffle,
} from "../engines";
import { go, img } from "../app/nav";
import { Home } from "./home";
import { library, within, chapter } from "../content/library";
import { Offline } from "./offline";
import { Cards, Game } from "./tools";
export type Props = {
  s: State;
  save: Save;
  t: (a: string, b: string) => string;
  r: string;
  id?: string;
  motion: boolean;
};
const uid = () => crypto.randomUUID();
function download(data: unknown) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(data)], { type: "application/json" }),
  );
  a.download = "Lexora.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
export default function Page(p: Props) {
  const { r, t, s, save, motion } = p;
  const [card, Card] = useState(true);
  const [v, set] = useState(""),
    [topic, T] = useState(""),
    [edit, E] = useState(""),
    [msg, M] = useState(""),
    [search, S] = useState(""),
    [examIndex, I] = useState(0),
    [now, N] = useState(Date.now),
    [min, B] = useState(0),
    [pos, P] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const timer = setInterval(
      () => N(Date.now()),
      s.focus.end || r === "focus" || s.sessions.at(-1)?.end ? 500 : 15000,
    );
    return () => clearInterval(timer);
  }, [s.focus.end, r, s.sessions.at(-1)?.end]);
  useEffect(() => {
    let alive = true,
      stop = () => {};
    if (motion && r !== "exam/session")
      import("gsap").then(({ gsap }) => {
        if (alive) {
          const ctx = gsap.context(() => {
            gsap.from(panel.current, { y: 10, duration: 0.25 });
          });
          stop = () => ctx.revert();
        }
      });
    return () => {
      alive = false;
      stop();
    };
  }, [motion, r]);
  const inRange = within(s.lastPage);
  const all = [...s.bank, ...library],
    by = new Map(all.map((q) => [q.id, q])),
    pool = all.filter(
      (q) =>
        (!s.scope || q.lesson === s.scope) &&
        (q.reviewStatus === "personal" ||
          inRange.some((a) => a.id === q.topicId)),
    );
  const personal = pool.filter((q) => q.reviewStatus === "personal");
  const current = pool;
  const deck = pool.filter((q) => s.cards[q.id]);
  const fresh = pool.filter(
    (q) => q.lemma && q.reviewStatus === "author" && !s.cards[q.id],
  );
  const due = deck.filter((q) => s.cards[q.id].due <= now).length;
  const advancing = useRef(false);

  const x = s.sessions.at(-1),
    active = x && !x.done,
    f = s.focus;
  const index = x?.practice ? (x.position ?? 0) : examIndex;
  const history = s.sessions
    .filter((a) => a.done)
    .flatMap((a) =>
      a.keys.flatMap((id) => {
        const q = by.get(id)!,
          ok = correct(q, a.answers[id]);
        return ok === null
          ? []
          : [
              {
                id,
                ok,
                time: a.done,
                hard: q.difficulty === "advanced",
                attemptId: a.id,
                value: a.answers[id],
              },
            ];
      }),
    );
  const latest = new Map(history.map((h) => [h.id, h])),
    wrong = pool.filter((q) => latest.get(q.id)?.ok === false);
  const stats = [...new Set(pool.map((q) => q.topicId))]
    .map((k) => ({
      k,
      ...mastery(
        history.filter(
          (h) => by.get(h.id)?.topicId === k && pool.includes(by.get(h.id)!),
        ),
        pool.filter((q) => q.topicId === k).length,
      ),
    }))
    .sort((a, b) => (a.score ?? -1) - (b.score ?? -1));
  useEffect(() => {
    if (x) I(x.position || 0);
  }, [x?.id]);
  const finish = () =>
    save((d) => {
      const a = d.sessions.at(-1);
      if (!a || a.id !== x?.id || a.done) return;
      a.done = Date.now();
      if (
        a.workbook &&
        a.keys.every(
          (k) => by.get(k)?.topicId === by.get(a.keys[0])?.topicId,
        ) &&
        a.keys.every((k) => a.answers[k]?.trim())
      ) {
        const key = by.get(a.keys[0])!.topicId;
        if (!d.work.includes(key)) d.work.push(key);
      }
      if (
        a.study &&
        a.practice &&
        a.keys.every(
          (k) => by.get(k)?.topicId === a.study && a.answers[k]?.trim(),
        ) &&
        !d.studied.includes(a.study)
      )
        d.studied.push(a.study);
      for (const id of a.keys)
        if (correct(by.get(id)!, a.answers[id])) award(d, id);
    }).then((ok) => ok && go("results"));
  useEffect(() => {
    if (active && x.end && now >= x.end) finish();
  }, [active, now, x?.end]);
  function pause(reset = false) {
    save((d) => {
      const z = d.focus;
      if (z.end) {
        const end = Math.min(Date.now(), z.end);
        d.logs.push({ ms: Math.max(0, end - z.start), time: end });
        z.left = z.end - end;
        z.end = 0;
      }
      if (reset) z.left = z.minutes * 60000;
    });
  }
  useEffect(() => {
    if (f.end && now >= f.end) pause();
  }, [now, f.end]);
  const begin = async (
    list: Q[],
    count = 0,
    practice = false,
    workbook = false,
    minutes = min,
    study?: string,
  ) => {
    if (active) return go("exam/session");
    if (!list.length || list.length < count)
      return M(t("تعداد سؤال کافی نیست", "Insufficient items"));
    const seed = Date.now() >>> 0;
    if (
      await save((d) => {
        if (d.sessions.at(-1)?.done === 0) return;
        d.sessions.push({
          seed,
          id: uid(),
          study,
          keys: (practice
            ? practiceSet(list, count || list.length, seed, latest)
            : shuffle(list, seed)
          )
            .slice(0, count || list.length)
            .map((q) => q.id),
          answers: {},
          flags: [],
          self: {},
          practice,
          workbook,
          done: 0,
          end: minutes ? Date.now() + minutes * 60000 : 0,
        });
      })
    )
      go("exam/session");
  };
  const scope = (
    <select
      aria-label="Lesson"
      value={s.scope}
      onChange={(e) => {
        const value = e.target.value;
        save((d) => {
          d.scope = value;
        });
      }}
    >
      <option value="">{t("همه درس‌ها", "All lessons")}</option>
      {[
        ...new Set(
          all
            .filter(
              (q) =>
                q.reviewStatus === "personal" ||
                inRange.some((a) => a.id === q.topicId),
            )
            .map((q) => q.lesson),
        ),
      ].map((l) => (
        <option key={l}>{l}</option>
      ))}
    </select>
  );
  const filter = (
    <input
      aria-label="Search"
      placeholder={t("جستجو", "Search")}
      value={search}
      onChange={(e) => S(e.target.value)}
    />
  );
  const duration = (
    <label>
      {t("دقیقه (۰ بدون زمان)", "Minutes (0 untimed)")}{" "}
      <input
        type="number"
        value={min}
        onChange={(e) =>
          B(Math.min(300, Math.max(0, Math.floor(+e.target.value))))
        }
      />
    </label>
  );
  async function upload(file: File | undefined, personal: boolean) {
    if (!file) return;
    try {
      if (file.size > 5000000) throw Error();
      const raw = JSON.parse(await file.text());
      const data = personal
        ? parse({ ...s, bank: bank.parse([...s.bank, ...bank.parse(raw)]) })
        : parse(raw);
      if (
        confirm(
          t(
            "ذخیره شود؟ تعداد سؤال / یادداشت",
            "Commit data? Questions / notes",
          ) +
            " " +
            data.bank.length +
            " / " +
            data.notes.length +
            (personal ? "" : t(" • جایگزینی همه", " • overwrite all")),
        )
      ) {
        if (
          await save((d) => {
            if (d.rev !== s.rev) throw Error();
            Object.assign(d, data, { rev: d.rev });
          })
        )
          M(t("ذخیره شد", "Saved"));
      }
    } catch {
      M(t("فایل نامعتبر یا بیش از ۵ مگابایت", "Invalid file or over 5 MB"));
    }
  }
  function body() {
    switch (r) {
      case "menu":
      case "dashboard":
        return <Home {...p} weak={wrong[0]?.topicId || ""} due={due} />;
      case "settings":
        return (
          <>
            <article>
              <h2>{t("برنامهٔ مطالعه", "Study plan")}</h2>
              <label>
                {t("تا صفحهٔ کتاب دانش‌آموز", "Last page")}{" "}
                <select
                  aria-label="Last page"
                  value={s.lastPage}
                  onChange={(e) => {
                    const value = +e.target.value;
                    save((d) => {
                      d.lastPage = value;
                      d.scope = "";
                    });
                  }}
                >
                  {Array.from({ length: 91 }, (_, i) => (
                    <option key={i}>{17 + i}</option>
                  ))}
                </select>
              </label>
              <p>
                {t(
                  "چاپ دهم ۱۴۰۵ • کل کتاب به‌صورت پیش‌فرض. محدوده را طبق نظر معلم انتخاب کن. بارم رسمی تأیید نشده است.",
                  "1405 edition • Full book by default. Choose your teacher’s cutoff. Official weighting unverified.",
                )}
              </p>
              <details>
                <summary>
                  {t(
                    "ساخت فلش‌کارت یا پرسش",
                    "Create a personal card and question",
                  )}
                </summary>
                <div className="actions">
                  <button aria-pressed={card} onClick={() => Card(true)}>
                    {t("فلش‌کارت", "Flashcard")}
                  </button>
                  <button aria-pressed={!card} onClick={() => Card(false)}>
                    {t("پرسش کوتاه", "Question")}
                  </button>
                </div>
                <form
                  key={String(card)}
                  className="creator"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const form = e.currentTarget,
                      fields = new FormData(form),
                      get = (key: string) =>
                        String(fields.get(key) || "").trim(),
                      id = "q" + uid();
                    const q: Q = {
                      id,
                      topicId: get("topic") || t("شخصی", "Personal"),
                      lesson: get("lesson"),
                      lemma: card ? get("word") : undefined,
                      meaning: card ? get("meaning") : undefined,
                      stem: get("word"),
                      correctAnswer: get("meaning"),
                      category: "vocabulary",
                      difficulty: "basic",
                      type: "blank",
                      explanationFa:
                        get("hint") || get("sentence") || get("meaning"),
                      options: [],
                      sourceRefs: [],
                      acceptedVariants: [],
                      reviewStatus: "personal",
                      maxScore: 1,
                      example: get("sentence") || undefined,
                    };
                    if (
                      await save((d) => {
                        d.bank.push(q);
                        d.scope = "";
                        if (card)
                          d.cards[id] = {
                            star: false,
                            due: 0,
                            interval: 0,
                            lapses: 0,
                            ease: 2.5,
                            count: 0,
                          };
                      })
                    ) {
                      form.reset();
                      M(t("ذخیره شد", "Saved"));
                    }
                  }}
                >
                  <label>
                    {t("درس", "Lesson")}
                    <select name="lesson">
                      {[1, 2, 3].map((l) => (
                        <option key={l}>{l}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    {t("موضوع اختیاری", "Optional topic")}
                    <input name="topic" maxLength={70} />
                  </label>
                  <label>
                    {card ? t("روی کارت", "Front") : t("پرسش", "Question")}
                    <input
                      name="word"
                      required
                      dir="auto"
                      pattern=".*\S.*"
                      maxLength={500}
                      placeholder={card ? "book" : "Which word means کتاب؟"}
                    />
                  </label>
                  <label>
                    {card ? t("پشت کارت", "Back") : t("پاسخ", "Answer")}
                    <input
                      name="meaning"
                      required
                      dir="auto"
                      pattern=".*\S.*"
                      maxLength={500}
                    />
                  </label>
                  {card ? (
                    <label>
                      {t("مثال اختیاری", "Optional example")}
                      <input name="sentence" dir="auto" maxLength={500} />
                    </label>
                  ) : (
                    <label>
                      {t("دلیل پاسخ", "Explanation")}
                      <input
                        name="hint"
                        required
                        dir="auto"
                        pattern=".*\S.*"
                        maxLength={500}
                      />
                    </label>
                  )}
                  <button className="good">
                    {card
                      ? t("ذخیره کارت", "Save card")
                      : t("ذخیره پرسش", "Save question")}
                  </button>
                </form>
              </details>
            </article>
            <article>
              <h2>{t("ظاهر و زبان", "Appearance and language")}</h2>
              <div className="actions">
                <button
                  onClick={() =>
                    save((d) => {
                      d.en = !d.en;
                    })
                  }
                >
                  {s.en ? "فارسی" : "English"}
                </button>
                {(["light", "dark", "system", "focus"] as const).map((k) => (
                  <button
                    key={k}
                    className={s.theme === k ? "selected" : ""}
                    onClick={() =>
                      save((d) => {
                        d.theme = k;
                      })
                    }
                  >
                    {t(
                      {
                        light: "روشن",
                        dark: "تیره",
                        system: "سیستم",
                        focus: "تمرکز",
                      }[k],
                      k.charAt(0).toUpperCase() + k.slice(1),
                    )}
                  </button>
                ))}
                <label>
                  <input
                    type="checkbox"
                    checked={s.motion}
                    onChange={() =>
                      save((d) => {
                        d.motion = !d.motion;
                      })
                    }
                  />
                  {t("حرکت", "Motion")}
                </label>
                {scope}
              </div>
            </article>
            <article>
              <Offline t={t} />
              <h2>{t("مدیریت داده", "Data")}</h2>
              {t(
                "مرورگر ممکن است داده‌ها را پاک کند. نسخه پشتیبان بگیرید.",
                "Browser data may be cleared. Keep backups.",
              )}
              <br />
              <button onClick={() => download(s)}>
                {t("پشتیبان", "Backup")}
              </button>
              {[false, true].map((a) => (
                <p key={String(a)}>
                  <label>
                    {a
                      ? t("افزودن بانک شخصی", "Add personal bank")
                      : t("بازیابی و جایگزینی", "Restore and replace")}{" "}
                    <input
                      type="file"
                      accept=".json"
                      onChange={(e) => {
                        upload(e.target.files?.[0], a);
                        e.target.value = "";
                      }}
                    />
                  </label>
                </p>
              ))}
            </article>
          </>
        );
      case "notes":
        return (
          <>
            <article>
              <input
                placeholder={t("موضوع", "Topic")}
                aria-label="Topic"
                value={topic}
                onChange={(e) => T(e.target.value)}
              />
              <textarea
                aria-label="Note"
                maxLength={10000}
                value={v}
                onChange={(e) => set(e.target.value)}
              />
              <button
                disabled={!v.trim()}
                onClick={async () => {
                  if (
                    await save((d) => {
                      d.notes = [
                        { id: edit || uid(), body: v, topic, time: Date.now() },
                        ...d.notes.filter((n) => n.id !== edit),
                      ];
                    })
                  ) {
                    M(t("ذخیره شد", "Saved"));
                    set("");
                    T("");
                    E("");
                  }
                }}
              >
                {t("ذخیره", "Save")}
              </button>
              <button onClick={() => download(s.notes)}>
                {t("خروجی", "Export")}
              </button>
            </article>
            {filter}
            {!s.notes.length && (
              <p>
                <img className="art" src={img("notes")} alt="" />
                {t("اولین یادداشتت را بنویس", "Write your first note")}
              </p>
            )}
            {s.notes
              .filter((n) => norm(n.topic + n.body).includes(norm(search)))
              .map((n) => (
                <article key={n.id}>
                  <bdi>{n.topic}</bdi> · {new Date(n.time).toLocaleDateString()}
                  <p dir="auto">{n.body}</p>
                  <button
                    onClick={() => {
                      E(n.id);
                      set(n.body);
                      T(n.topic);
                    }}
                  >
                    {t("ویرایش", "Edit")}
                  </button>
                  <button
                    className="danger"
                    onClick={() =>
                      confirm(t("حذف شود؟", "Delete?")) &&
                      save((d) => {
                        d.notes = d.notes.filter((a) => a.id !== n.id);
                      })
                    }
                  >
                    {t("حذف", "Delete")}
                  </button>
                </article>
              ))}
          </>
        );
      case "focus": {
        const left = f.end ? remaining(f.end, now) : Math.ceil(f.left / 1000);
        return (
          <>
            <article className="center">
              <div
                className="clock"
                style={
                  {
                    "--pct": (100 * left) / (60 * f.minutes) + "%",
                  } as React.CSSProperties
                }
              >
                <h2 dir="ltr">
                  {Math.floor(left / 60)} : {String(left % 60).padStart(2, "0")}
                </h2>
              </div>
              <button
                onClick={() =>
                  f.end
                    ? pause()
                    : save((d) => {
                        const z = d.focus;
                        if (!z.end) {
                          z.start = Date.now();
                          z.end = z.start + (z.left || z.minutes * 60000);
                        }
                      })
                }
              >
                {f.end ? t("مکث", "Pause") : t("شروع", "Start")}
              </button>
              <button onClick={() => pause(true)}>
                {t("بازنشانی", "Reset")}
              </button>
            </article>
            {[15, 25, 45, min].map((m, i) => (
              <button
                key={i}
                disabled={!!f.end || !m}
                onClick={() =>
                  save((d) => {
                    d.focus.minutes = m;
                    d.focus.left = m * 60000;
                  })
                }
              >
                {i === 3 ? t("سفارشی", "Custom") : m}
              </button>
            ))}
            {duration}
            <small>
              {t(
                "لکس هر ۱۵ دقیقه استراحت چشم را یادآوری می‌کند.",
                "Lex will remind you to rest your eyes every 15 minutes.",
              )}
            </small>
          </>
        );
      }
      case "analytics":
        return (
          <>
            <article>
              <img
                className="art"
                style={{ float: "inline-end" }}
                src={img("achievements")}
                alt=""
              />
              {[1, 7].map((n) => (
                <p key={n}>
                  {n} {t("روز اخیر • دقیقه", "days • minutes")}{" "}
                  {Math.floor(
                    s.logs
                      .filter((l) => now - l.time < n * day)
                      .reduce((a, l) => a + l.ms, 0) / 60000,
                  )}
                </p>
              ))}
              {t("سطح", "Level")} {1 + Math.floor(s.rewards.length / 10)} ·{" "}
              {s.rewards.length * 10} XP · {t("مدال", "Medals")}{" "}
              {Math.floor(s.rewards.length / 5)}
              <p>
                {t("هدف روزانه", "Daily goal")}{" "}
                {
                  s.rewards.filter((k) =>
                    k.startsWith(new Date(now).toISOString().slice(0, 10)),
                  ).length
                }
                /3
              </p>
            </article>
            {!history.length && (
              <article>
                <img className="art" alt="" src={img("statistics")} />
                {t(
                  "بعد از آزمون، نمودار تسلط اینجا ظاهر می‌شود.",
                  "Complete a quiz to unlock mastery charts.",
                )}
              </article>
            )}
            {stats
              .filter((a) => a.score !== null)
              .map((a) => (
                <article key={a.k}>
                  {chapter(a.k)?.en || a.k}{" "}
                  <progress max={100} value={a.score ?? 0} /> ·{" "}
                  {t("تسلط", "Mastery")} {a.score ?? "—"} ·{" "}
                  {t("اطمینان", "Confidence")} {a.confidence}%
                </article>
              ))}
          </>
        );
      case "mistakes":
        if (!history.some((h) => !h.ok))
          return (
            <article className="center">
              <img className="art" src={img("completion")} alt="" />
              <p>
                {history.length
                  ? t("اشتباهی ثبت نشده", "No mistakes")
                  : t("هنوز آزمونی انجام ندادی", "No attempts yet")}
              </p>
              <a href="#exams">{t("شروع آزمون", "Start exam")}</a>
            </article>
          );
        return (
          <>
            <button
              disabled={!wrong.length}
              onClick={() => begin(wrong, 0, true)}
            >
              {t("مرور", "Review")} {wrong.length}
            </button>
            {filter}
            {history
              .filter(
                (a) => !a.ok && norm(by.get(a.id)!.stem).includes(norm(search)),
              )
              .reverse()
              .map((a) => (
                <article key={a.attemptId + a.id}>
                  {latest.get(a.id)?.ok ? "✓ " : ""}
                  <small>{chapter(by.get(a.id)?.topicId || "")?.en}</small>
                  <p dir="auto">{by.get(a.id)?.stem}</p>
                  <p>
                    {a.value || "—"} → {by.get(a.id)?.correctAnswer}
                  </p>
                  {by.get(a.id)?.explanationFa}
                </article>
              ))}
          </>
        );
      case "books":
        return <Bookshelf {...p} />;
      case "pairs":
        return <Pairs {...p} pool={pool} />;
      case "exams":
        return (
          <article>
            <div className="actions">
              <label>
                {t("درس", "Lesson")}
                {scope}
              </label>
              {duration}
            </div>
            <Grammar t={t} lesson={s.scope} />
            <p>
              {pool.length}{" "}
              {t(
                "سؤال تمرینی • تألیف با بازبینی ماشینی",
                "practice questions • automated checks",
              )}
            </p>
            {active ? (
              <button onClick={() => go("exam/session")}>
                {t("ادامه", "Resume")}
              </button>
            ) : (
              <>
                <button
                  className="primary wide"
                  disabled={!pool.length}
                  onClick={() =>
                    begin(pool, Math.min(5, pool.length), true, false, 0)
                  }
                >
                  {t("تمرین سریع با بازخورد", "Quick practice with feedback")}
                </button>
                <a className="pairLink" href="#pairs">
                  <img src="./art/bag.svg" alt="" />
                  {t("جفت‌کردن واژه‌ها", "Match pairs")}
                </a>
                <div className="actions exams">
                  {(["choice", "blank"] as const).map((type) => {
                    const list = pool.filter((q) => q.type === type);
                    return (
                      <button
                        key={type}
                        disabled={!list.length}
                        onClick={() =>
                          begin(
                            list,
                            Math.min(list.length, 10),
                            false,
                            false,
                            min || 10,
                          )
                        }
                      >
                        {type === "choice"
                          ? t("تستی", "Multiple choice")
                          : t("پاسخ کوتاه", "Short answers")}{" "}
                        · {min || 10} {t("دقیقه", "min")}
                      </button>
                    );
                  })}
                </div>
                <div className="actions">
                  <button
                    className="quiz"
                    disabled={pool.length < 50}
                    onClick={() => begin(current, 50)}
                  >
                    {t("جامع ۵۰ سؤالی", "Comprehensive · 50")}
                  </button>
                  <button
                    disabled={!pool.length}
                    onClick={() => begin(pool, Math.min(pool.length, 20))}
                  >
                    {t("آزمون کوتاه درس", "Lesson quiz")}
                  </button>
                </div>
                {pool.length < 50 && (
                  <p>
                    {t("حداقل ۵۰ سؤال لازم است", "At least 50 items required")}
                  </p>
                )}
                <button
                  disabled={!stats.some((a) => a.score !== null)}
                  onClick={() =>
                    begin(
                      pool.filter(
                        (q) =>
                          q.topicId ===
                          stats.filter((a) => a.score !== null)[0]?.k,
                      ),
                    )
                  }
                >
                  {t("ضعف", "Weakest")}
                </button>
              </>
            )}
            <p>
              {t(
                "شبیه‌ساز ۲۰ نمره‌ای تا تأیید بارم بسته است",
                "20-point simulation locked pending verification",
              )}
            </p>
            <a href="#results">{t("نتیجه", "Results")}</a>
          </article>
        );
      case "exam/session": {
        if (!x || x.done) return <a href="#exams">{t("آزمون", "Exam")}</a>;
        const id = x.keys[index] || x.keys[0],
          q = by.get(id)!,
          answer = x.answers[id] || "";
        const update = (fn: (a: NonNullable<typeof x>) => void) =>
          save((d) => {
            const a = d.sessions.at(-1)!;
            if (a.id === x.id && !a.done && (!a.end || Date.now() < a.end))
              fn(a);
          });

        const reviewed = x.practice && x.checkedAnswer === id;
        const isOrder = q.type === "order" && q.reviewStatus === "author";
        const autoCheck = x.practice && q.options.length > 0 && !isOrder;
        const answerWith = (value: string) =>
          update((session) => {
            if (session.checkedAnswer === id) return;
            session.answers[id] = value;
            if (autoCheck) session.checkedAnswer = id;
          });
        const checkAnswer = () =>
          update((session) => {
            if (session.answers[id]?.trim()) session.checkedAnswer = id;
          });
        const continuePractice = async () => {
          if (advancing.current) return;
          advancing.current = true;
          try {
            if (index + 1 === x.keys.length) {
              await finish();
            } else if (
              await update((session) => {
                session.position = index + 1;
              })
            ) {
              requestAnimationFrame(() =>
                panel.current?.querySelector("h2")?.focus(),
              );
            }
          } finally {
            advancing.current = false;
          }
        };
        return (
          <article
            className={x.practice ? "question practice-question" : "question"}
          >
            <div className="question-content" key={id}>
              <a
                className="leave"
                aria-label={t("خروج و ذخیره", "Save and leave")}
                href="#dashboard"
              >
                ×
              </a>
              <progress
                aria-label={t("پاسخ داده‌شده", "Answered")}
                value={x.keys.filter((k) => x.answers[k]?.trim()).length}
                max={x.keys.length}
              />
              <bdi>
                {index + 1}/{x.keys.length}
              </bdi>{" "}
              · {t("بی‌پاسخ", "Blank")}{" "}
              {x.keys.filter((k) => !x.answers[k]).length} ·{" "}
              {x.end ? remaining(x.end, now) + "s" : t("بدون زمان", "Untimed")}
              {q.difficulty === "advanced" && (
                <strong className="hardTag">
                  {t("تمرین چالشی", "Challenge")}
                </strong>
              )}
              <Answer
                key={id}
                q={q}
                t={t}
                seed={x.seed + index}
                value={answer}
                locked={reviewed}
                onSubmit={
                  x.practice && !autoCheck && !reviewed
                    ? checkAnswer
                    : undefined
                }
                onChange={answerWith}
              />
            </div>
            {x.practice ? (
              reviewed ? (
                <Feedback
                  key={"feedback-" + id}
                  q={q}
                  t={t}
                  motion={motion}
                  reply={answer}
                  last={index + 1 === x.keys.length}
                  onNext={continuePractice}
                />
              ) : (
                <div className="flow practice-actions">
                  <button
                    className="quiet"
                    onClick={() =>
                      confirm(t("پایان تمرین؟", "End practice?")) && finish()
                    }
                  >
                    {t("پایان", "End")}
                  </button>
                  {!autoCheck && (
                    <button
                      className="primary"
                      disabled={!answer.trim()}
                      onClick={checkAnswer}
                    >
                      {t("بررسی پاسخ", "Check")}
                    </button>
                  )}
                </div>
              )
            ) : (
              <>
                <div className="flow controls">
                  <button
                    aria-label={t("نشان کردن", "Flag for review")}
                    onClick={() =>
                      update((z) => {
                        z.flags = z.flags.includes(id)
                          ? z.flags.filter((k) => k !== id)
                          : [...z.flags, id];
                      })
                    }
                  >
                    {x.flags.includes(id) ? "★" : "☆"}
                  </button>
                  <button
                    disabled={!index}
                    onClick={() => {
                      I(index - 1);
                      update((a) => {
                        a.position = index - 1;
                      });
                    }}
                  >
                    {t("قبلی", "Previous")}
                  </button>
                  <button
                    className="primary"
                    disabled={index + 1 === x.keys.length}
                    onClick={() => {
                      I(index + 1);
                      update((a) => {
                        a.position = index + 1;
                      });
                    }}
                  >
                    {t("بعدی", "Next")}
                  </button>
                  <button
                    className="good"
                    onClick={() =>
                      confirm(t("ثبت نهایی؟", "Submit?")) && finish()
                    }
                  >
                    {t("پایان", "Submit")}
                  </button>
                </div>
                {x.flags.map((k) => (
                  <button
                    key={k}
                    onClick={() => {
                      I(x.keys.indexOf(k));
                      update((a) => {
                        a.position = x.keys.indexOf(k);
                      });
                    }}
                  >
                    ★ {x.keys.indexOf(k) + 1}
                  </button>
                ))}
              </>
            )}
          </article>
        );
      }
      case "results": {
        if (!x?.done)
          return (
            <article className="center">
              <img className="art" src={img("empty")} alt="" />
              <p>{t("هنوز نتیجه‌ای ثبت نشده", "No result yet")}</p>
              <a href={active ? "#exam/session" : "#exams"}>
                {t("رفتن به آزمون", "Go to exam")}
              </a>
            </article>
          );
        const misses = x.keys
          .map((k) => by.get(k)!)
          .filter((q) => correct(q, x.answers[q.id]) === false);
        const qs = x.keys.map((k) => by.get(k)!),
          sum = (open: boolean, earned = false) =>
            qs.reduce(
              (n, q) =>
                n +
                ((q.type === "open") === open &&
                (!earned || (open ? x.self[q.id] : correct(q, x.answers[q.id])))
                  ? q.maxScore
                  : 0),
              0,
            );
        return (
          <>
            <Celebrate
              motion={
                motion && sum(false, true) > 0 && Date.now() - x.done < 2000
              }
            />
            <div className="center">
              <img
                className="art"
                src={misses.length ? "./art/lex0.svg" : "./art/lex8.svg"}
                alt=""
              />
              <h2 dir="ltr">
                {sum(false, true)} / {sum(false)}
              </h2>
            </div>
            <div className="actions">
              {misses.length > 0 && (
                <button
                  className="primary"
                  onClick={() =>
                    begin(misses, Math.min(misses.length, 10), true, false, 0)
                  }
                >
                  {t("رفع اشتباه‌ها", "Fix mistakes")} ·{" "}
                  {Math.min(10, misses.length)}
                </button>
              )}
              <a className="pill" href="#dashboard">
                {t("بازگشت به مسیر", "Back to path")}
              </a>
            </div>
            {sum(true) > 0 && (
              <p>
                {t("خودارزیابی", "Self assessment")} {sum(true, true)} /{" "}
                {sum(true)}
              </p>
            )}
            {qs.map((q) => (
              <article key={q.id}>
                {chapter(q.topicId)?.en || q.topicId} • {q.stem}
                <p dir="ltr">
                  {x.answers[q.id] || "—"} → {q.correctAnswer}
                </p>
                {q.type !== "open" && (
                  <strong>
                    {correct(q, x.answers[q.id])
                      ? t("درست", "Correct")
                      : !x.answers[q.id]?.trim()
                        ? t("بدون پاسخ", "Unanswered")
                        : near(x.answers[q.id], q.correctAnswer)
                          ? t(
                              "نزدیک بود، املا و پایان واژه را بررسی کن.",
                              "Check spelling and endings.",
                            )
                          : t("نادرست", "Incorrect")}
                  </strong>
                )}
                <p>{q.explanationFa}</p>
                {q.lemma && (
                  <>
                    <p dir="ltr">{q.example}</p>
                    <p>{q.teaching}</p>
                    <ul>
                      {q.options
                        .filter((o) => o !== q.correctAnswer)
                        .map((o) => {
                          const alt = library.find(
                            (a) => a.meaning === o && a.lemma,
                          );
                          return alt ? (
                            <li key={o}>
                              {o} · <bdi>{alt.lemma}</bdi>
                            </li>
                          ) : null;
                        })}
                    </ul>
                  </>
                )}
                {q.acceptedVariants.length > 0 && (
                  <p>
                    {t("پاسخ‌های دیگر", "Also accepted")} ·{" "}
                    {q.acceptedVariants.join(" / ")}
                  </p>
                )}
                <Grammar
                  lesson={q.topicId.endsWith("-7") ? "" : q.lesson}
                  t={t}
                />
                {q.type === "open" && (
                  <label>
                    {q.rubric}
                    <input
                      type="checkbox"
                      checked={!!x.self[q.id]}
                      onChange={() =>
                        save((d) => {
                          const a = d.sessions.find((a) => a.id === x.id)!;
                          a.self[q.id] = !a.self[q.id];
                        })
                      }
                    />
                  </label>
                )}
              </article>
            ))}
            <a href="#mistakes">{t("مرور اشتباهات", "Review mistakes")}</a>
          </>
        );
      }
      case "games":
        return (
          <>
            {scope}
            <Game key={s.scope} {...p} pool={pool} />
          </>
        );
      case "flashcards":
        return (
          <>
            {scope}
            <Cards key={s.scope} {...p} pool={pool} />
            {fresh.length > 0 && (
              <article>
                <h3>{t("واژه‌های آمادهٔ یادگیری", "New words")}</h3>
                {fresh.slice(0, 6).map((q) => (
                  <button
                    key={q.id}
                    onClick={() =>
                      save((d) => {
                        d.cards[q.id] ??= {
                          star: false,
                          ease: 2.5,
                          count: 0,
                          interval: 0,
                          due: 0,
                          lapses: 0,
                        };
                      })
                    }
                  >
                    + {q.lemma}
                  </button>
                ))}
              </article>
            )}
          </>
        );
      default: {
        const list = pool
          .filter((q) => q.lemma || q.reviewStatus === "personal")
          .filter(
            (q) =>
              [q.lemma, q.meaning, q.stem, q.correctAnswer].some(
                (a) => a && near(a, search),
              ) &&
              (!pos || q.pos === pos),
          );
        if (r !== "dictionary" && r !== "vocabulary") return null;
        return (
          <>
            <h2>
              {t("فرهنگ تمرینی", "Practice dictionary")} · {list.length}
            </h2>
            {scope}
            {filter}
            <select
              aria-label="POS"
              value={pos}
              onChange={(e) => P(e.target.value)}
            >
              <option value="">{t("نقش واژه", "Part of speech")}</option>
              {[...new Set(pool.map((q) => q.pos).filter(Boolean))].map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
            {!list.length && (
              <article>{t("واژه‌ای پیدا نشد", "No match")}</article>
            )}
            <div className="words">
              {list.map((q) => (
                <article key={q.id}>
                  <h3 dir="ltr">
                    {q.lemma || q.stem}{" "}
                    <small>
                      {q.ipa} {q.pos}
                    </small>
                  </h3>
                  <p>{q.meaning || q.correctAnswer}</p>
                  <p dir="ltr">{q.teaching}</p>
                  <div dir="ltr" className="example">
                    {q.example || q.explanationFa}
                  </div>
                  <button
                    disabled={!!s.cards[q.id]}
                    onClick={() =>
                      save((d) => {
                        d.cards[q.id] ??= {
                          star: false,
                          ease: 2.5,
                          count: 0,
                          interval: 0,
                          due: 0,
                          lapses: 0,
                        };
                      })
                    }
                  >
                    {s.cards[q.id] ? "✓" : "+"} {t("کارت", "Card")}
                  </button>
                  {q.reviewStatus === "personal" && (
                    <button
                      onClick={() =>
                        begin(
                          personal.filter((a) => a.topicId === q.topicId),
                          5,
                        )
                      }
                    >
                      {t("آزمون", "Quiz")}
                    </button>
                  )}
                </article>
              ))}
            </div>
          </>
        );
      }
    }
  }
  return (
    <div ref={panel}>
      <div role="status">{msg}</div>
      {[
        "books",
        "exams",
        "grammar",
        "reading",
        "vocabulary",
        "lessons",
        "workbook",
        "writing",
        "conversation",
        "pronunciation",
      ].includes(r) && (
        <div className="poster">
          <div>
            <strong>
              {
                (
                  {
                    books: t("بخوان و کشف کن", "Read and discover"),
                    exams: t("خودت را بسنج", "Test yourself"),
                    grammar: t("جمله بساز", "Build a sentence"),
                    lessons: t("سه درس، ۳۳ مبحث", "Three lessons, 33 topics"),
                    reading: t("ایدهٔ اصلی را پیدا کن", "Find the main idea"),
                    vocabulary: t("واژه‌ها در جمله", "Words in context"),
                    workbook: t("نوبت تمرین توست", "Your turn"),
                    writing: t("از واژه تا جمله", "From words to sentences"),
                    conversation: t("گفت‌وگو را شروع کن", "Start talking"),
                    pronunciation: t("بلند بخوان", "Read aloud"),
                  } as Record<string, string>
                )[r]
              }
            </strong>
            {["reading", "vocabulary", "workbook"].includes(r) && (
              <a
                className="lessonlink"
                href={
                  "#books:" +
                  (
                    {
                      reading: "read",
                      vocabulary: "words",
                      workbook: "local",
                    } as Record<string, string>
                  )[r]
                }
              >
                {t("رفتن به کتابخانه", "Open library")} ←
              </a>
            )}
          </div>
          <img
            src={img(
              (
                {
                  books: "scholar",
                  exams: "champion",
                  lessons: "planner",
                } as Record<string, string>
              )[r] || r,
            )}
            alt=""
          />
        </div>
      )}
      {guided.includes(r) && <Guide {...p} begin={begin} />}
      {body()}
    </div>
  );
}
