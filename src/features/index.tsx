import { Guide, guided } from "./guide";
import { useEffect, useState, useRef } from "react";
import { type State, type Save, award, parse } from "../db";
import { type Q, bank, cats, norm } from "../content";
import { near, remaining, correct, day, mastery, shuffle } from "../engines";
import { go, routes } from "../main";
import { Cards, Game, Sound, available } from "./tools";
export type Props = {
  s: State;
  save: Save;
  t: (a: string, b: string) => string;
  r: string;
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
  const [v, set] = useState(""),
    [topic, T] = useState(""),
    [edit, E] = useState(""),
    [msg, M] = useState(""),
    [search, S] = useState(""),
    [index, I] = useState(0),
    [now, N] = useState(Date.now),
    [min, B] = useState(0),
    [pos, P] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const timer = setInterval(() => N(Date.now()), 500);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    let alive = true,
      stop = () => {};
    if (motion)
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
  }, [motion]);
  const all = s.bank,
    by = new Map(all.map((q) => [q.id, q])),
    pool = all.filter((q) => !s.scope || q.lesson === s.scope);
  const x = s.sessions.at(-1),
    active = x && !x.done,
    f = s.focus;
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
  const finish = () =>
    save((d) => {
      const a = d.sessions.at(-1);
      if (!a || a.id !== x?.id || a.done) return;
      a.done = Date.now();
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
  const begin = async (list: Q[], count = 0, practice = false) => {
    if (active) return go("exam/session");
    if (list.some((q) => q.category === "listening" && !available()))
      return M(t("صدای محلی در دسترس نیست", "Local voice unavailable"));
    if (!list.length || list.length < count)
      return M(t("تعداد سؤال کافی نیست", "Insufficient items"));
    const seed = Date.now() >>> 0;
    if (
      await save((d) => {
        if (d.sessions.at(-1)?.done === 0) return;
        d.sessions.push({
          seed,
          id: uid(),
          keys: shuffle(list, seed)
            .slice(0, count || list.length)
            .map((q) => q.id),
          answers: {},
          flags: [],
          self: {},
          practice,
          done: 0,
          end: min ? Date.now() + min * 60000 : 0,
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
      {[...new Set(all.map((q) => q.lesson))].map((l) => (
        <option key={l}>{l}</option>
      ))}
    </select>
  );
  const empty = (
    <article>
      <a href="#settings">{t("ساخت کارت", "Create card")}</a>
      <p />
      {t(
        "برای تمرین، فایل شخصی خود را در تنظیمات وارد کنید.",
        "Import a personal study file in settings.",
      )}{" "}
      <a href="#settings">{t("تنظیمات", "Settings")}</a>
    </article>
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
        ? parse({ ...s, bank: bank.parse([...all, ...bank.parse(raw)]) })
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
        return null;
      case "dashboard":
        return (
          <>
            <article className="hero">
              <span dir="ltr">LEXORA　 /　 {s.rewards.length * 10} XP</span>
              <h2>
                {active
                  ? t("ادامهٔ آزمون", "Resume exam")
                  : stats[0]?.k ||
                    t("امروز چه می‌خوانی؟", "What will you study today?")}
              </h2>
              <button
                onClick={() =>
                  go(
                    active
                      ? "exam/session"
                      : stats.length
                        ? "lessons"
                        : "focus",
                  )
                }
              >
                {active
                  ? t("ادامه", "Resume")
                  : stats.length
                    ? t("درس‌ها", "Lessons")
                    : t("شروع تمرکز", "Focus timer")}{" "}
                ←
              </button>
            </article>
            <a href="#flashcards">
              {t("مرور امروز", "Due")}　
              {Object.values(s.cards).filter((c) => c.due <= now).length}
            </a>
          </>
        );
      case "settings":
        return (
          <>
            <article>
              <details>
                <summary>
                  {t(
                    "ساخت کارت و سؤال شخصی",
                    "Create a personal card and question",
                  )}
                </summary>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const form = e.currentTarget,
                      fields = new FormData(form),
                      get = (key: string) =>
                        String(fields.get(key) || "").trim(),
                      id = "q" + uid();
                    const q: Q = {
                      id,
                      topicId: get("topic"),
                      lesson: get("lesson"),
                      lemma: get("word"),
                      meaning: get("meaning"),
                      stem: get("word"),
                      correctAnswer: get("meaning"),
                      category: "vocabulary",
                      difficulty: "basic",
                      type: "blank",
                      explanationFa: get("hint"),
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
                  {[
                    ["lesson", "درس", "Lesson"],
                    ["topic", "موضوع", "Topic"],
                    ["word", "واژه یا پرسش", "Word or question"],
                    ["meaning", "معنی یا پاسخ", "Meaning or answer"],
                    ["hint", "توضیح پاسخ", "Explanation"],
                    [
                      "sentence",
                      "جمله نمونه (اختیاری)",
                      "Example sentence (optional)",
                    ],
                  ].map(([key, a, b]) => (
                    <p key={key}>
                      <label>
                        {t(a, b)}{" "}
                        <input
                          dir="auto"
                          name={key}
                          required={key !== "sentence"}
                          maxLength={500}
                        />
                      </label>
                    </p>
                  ))}
                  <button>{t("افزودن", "Add")}</button>
                </form>
              </details>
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
                  {k}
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
            </article>
            <article>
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
            <article className="hero">
              <h2 dir="ltr">
                {Math.floor(left / 60)} : {String(left % 60).padStart(2, "0")}
              </h2>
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
            <p>
              <label>
                {t("یادآوری چشم (دقیقه)", "Eye break (minutes)")}
                <select
                  value={f.eyes}
                  onChange={(e) => {
                    const n = +e.target.value;
                    save((d) => {
                      d.focus.eyes = n;
                    });
                  }}
                >
                  {[0, 5, 20].map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </select>
              </label>
            </p>
            {!!f.end &&
              !!f.eyes &&
              now - f.start >= 60000 * f.eyes &&
              (now - f.start) % (60000 * f.eyes) < 20000 && (
                <article role="status">
                  {t(
                    "۲۰ ثانیه به فاصله ۶ متری نگاه کن",
                    "Look 20 feet away for 20 seconds",
                  )}
                </article>
              )}
          </>
        );
      }
      case "analytics":
        return (
          <>
            <article>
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
            {stats.map((a) => (
              <article key={a.k}>
                {a.k} · {t("تسلط", "Mastery")} {a.score ?? "—"} ·{" "}
                {t("اطمینان", "Confidence")} {a.confidence}%
              </article>
            ))}
          </>
        );
      case "mistakes":
        return (
          <>
            <button
              disabled={!wrong.length}
              onClick={() => begin(wrong, 0, true)}
            >
              {t("مرور", "Review")} {wrong.length}
            </button>
            {history
              .filter((a) => !a.ok)
              .reverse()
              .map((a) => (
                <article key={a.attemptId + a.id}>
                  {latest.get(a.id)?.ok ? "✓ " : ""}
                  {by.get(a.id)?.stem}
                  <p>
                    {a.value || "—"} → {by.get(a.id)?.correctAnswer}
                  </p>
                  {by.get(a.id)?.explanationFa}
                </article>
              ))}
          </>
        );
      case "exams":
        return (
          <article>
            {scope}
            {duration}
            <p />
            {active ? (
              <button onClick={() => go("exam/session")}>
                {t("ادامه", "Resume")}
              </button>
            ) : (
              <>
                <button onClick={() => begin(pool, 50)}>
                  {t("جامع شخصی", "Personal exam")} 50
                </button>
                <button onClick={() => begin(pool)}>
                  {t("آزمون درس", "Lesson")}
                </button>
                <button onClick={() => begin(pool, 0, true)}>
                  {t("تمرین", "Practice")}
                </button>
                <button
                  onClick={() =>
                    begin(pool.filter((q) => q.topicId === stats[0]?.k))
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
        const id = x.keys[index],
          q = by.get(id)!,
          answer = x.answers[id] || "";
        const update = (fn: (a: NonNullable<typeof x>) => void) =>
          save((d) => {
            const a = d.sessions.at(-1)!;
            if (a.id === x.id && !a.done && (!a.end || Date.now() < a.end))
              fn(a);
          });
        const answerWith = (a: string) =>
          update((z) => {
            z.answers[id] = a;
          });
        return (
          <article>
            {index + 1}/{x.keys.length} · {t("بی‌پاسخ", "Blank")}{" "}
            {x.keys.filter((k) => !x.answers[k]).length} ·{" "}
            {x.end ? remaining(x.end, now) + "s" : "∞"}
            <h3 dir="auto">{q.stem}</h3>
            {q.audioRef && <Sound text={q.audioRef} t={t} />}
            {q.options.length ? (
              shuffle(q.options, x.seed + index).map((o) => (
                <button
                  key={o}
                  className={answer === o ? "selected" : ""}
                  onClick={() => answerWith(o)}
                >
                  {o}
                </button>
              ))
            ) : (
              <input
                key={id}
                aria-label="Answer"
                dir="ltr"
                defaultValue={answer}
                onChange={(e) => answerWith(e.target.value)}
              />
            )}
            {x.practice && answer && (
              <p role="status">
                {q.correctAnswer} • {q.explanationFa}
              </p>
            )}
            <p />
            <button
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
            <button disabled={!index} onClick={() => I(index - 1)}>
              {t("قبلی", "Previous")}
            </button>
            <button
              disabled={index + 1 === x.keys.length}
              onClick={() => I(index + 1)}
            >
              {t("بعدی", "Next")}
            </button>
            <button
              onClick={() => confirm(t("ثبت نهایی؟", "Submit?")) && finish()}
            >
              {t("پایان", "Submit")}
            </button>
            <p />
            {x.flags.map((k) => (
              <button key={k} onClick={() => I(x.keys.indexOf(k))}>
                ★ {x.keys.indexOf(k) + 1}
              </button>
            ))}
          </article>
        );
      }
      case "results": {
        if (!x?.done) return "—";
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
            <h2 dir="ltr">
              {sum(false, true)} / {sum(false)}
            </h2>
            {t("خودارزیابی", "Self assessment")} {sum(true, true)} / {sum(true)}
            {qs.map((q) => (
              <article key={q.id}>
                {q.topicId} • {q.stem}
                <p dir="ltr">
                  {x.answers[q.id] || "—"} → {q.correctAnswer}
                </p>
                {q.audioRef} {q.explanationFa}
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
            <Game {...p} pool={pool} />
          </>
        );
      case "flashcards":
        return (
          <>
            {scope}
            <Cards {...p} pool={pool} />
          </>
        );
      default: {
        if (guided.includes(r) && !pool.length) return null;
        const list = pool
          .filter((q) => (cats.some((c) => c === r) ? q.category === r : true))
          .filter(
            (q) =>
              [q.lemma, q.meaning, q.stem, q.topicId].some(
                (a) => a && near(a, search),
              ) &&
              (!pos || q.pos === pos),
          );
        return (
          <>
            {scope}
            {filter}
            <select
              aria-label="POS"
              value={pos}
              onChange={(e) => P(e.target.value)}
            >
              <option value="">POS</option>
              {[...new Set(pool.map((q) => q.pos).filter(Boolean))].map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
            {list.map((q) => (
              <article key={q.id}>
                {q.lesson} / {q.topicId} · {q.difficulty}
                <h3 dir="ltr">
                  {q.lemma || q.stem} {q.ipa}
                </h3>
                {q.meaning} {q.teaching}
                <p dir="ltr">{q.example}</p>
                <Sound t={t} text={q.lemma || q.stem} />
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
                <button
                  onClick={() =>
                    save((d) => {
                      if (!d.studied.includes(q.id)) d.studied.push(q.id);
                    })
                  }
                >
                  {s.studied.includes(q.id) && <b>✓ </b>}
                  {t("مطالعه کردم", "Studied")}
                </button>
                <button
                  onClick={() =>
                    begin(
                      pool.filter((a) => a.topicId === q.topicId),
                      5,
                    )
                  }
                >
                  {t("آزمون", "Quiz")} 5
                </button>
              </article>
            ))}
          </>
        );
      }
    }
  }
  return (
    <div ref={panel}>
      <div role="status">{msg}</div>
      {guided.includes(r) && <Guide {...p} />}
      {!guided.includes(r) &&
        !pool.length &&
        ![
          "menu",
          "dashboard",
          "settings",
          "notes",
          "analytics",
          "focus",
          "results",
          "exam/session",
        ].includes(r) &&
        empty}
      {body()}
    </div>
  );
}
