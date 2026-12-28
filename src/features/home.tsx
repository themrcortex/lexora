import { useState } from "react";
import { ArrowLeft, ArrowRight, Play, ArrowUpRight } from "../app/icons";
import type { Props } from ".";
import { img, routes, groups } from "../app/nav";
import { today, within } from "../content/library";
export function Home({
  s,
  r,
  t,
  weak,
  due,
}: { weak: string; due: number } & Props) {
  const [query, Q] = useState("");
  const topics = within(s.lastPage),
    active = s.sessions.at(-1)?.done === 0;
  const next =
    topics.find((a) => a.id === s.current && !s.studied.includes(a.id)) ||
    topics.find((a) => !s.studied.includes(a.id)) ||
    topics[0];
  const Arrow = s.en ? ArrowRight : ArrowLeft;
  const label = (k: string) => routes[k][s.en ? 2 : 1];
  function tile(k: string) {
    return (
      <a className="tile" href={"#" + k} key={k}>
        <img src={img(k)} alt="" />
        <span>{label(k)}</span>
        <ArrowUpRight />
      </a>
    );
  }
  if (r === "menu")
    return (
      <>
        <input
          type="search"
          className="search"
          placeholder={t("جستجو در ابزارها…", "Find a tool…")}
          aria-label="Search"
          value={query}
          onChange={(e) => Q(e.target.value)}
        />
        {groups.map((g, i) => {
          const a = g
            .split(" ")
            .filter((k) =>
              routes[k]
                .slice(0, 3)
                .join(" ")
                .toLowerCase()
                .includes(query.trim().toLowerCase()),
            );
          return a.length ? (
            <section key={g}>
              <h2>
                {t(
                  ["یادگیری", "تمرین و مرور", "ابزارهای من"][i],
                  ["Learn", "Practice", "My tools"][i],
                )}
              </h2>
              <div className="tiles">{a.map(tile)}</div>
            </section>
          ) : null;
        })}
        <p className="noresult">{t("چیزی پیدا نشد", "No results")}</p>
      </>
    );
  const lesson = topics.filter((a) => a.lesson === next?.lesson),
    n = lesson.filter((a) => s.studied.includes(a.id)).length;
  const goal = today(s.rewards);
  return (
    <>
      <div className="hero">
        <div>
          <small>
            {active
              ? t("آزمون ناتمام", "Unfinished exam")
              : next
                ? t("درس ", "Lesson ") +
                  next.lesson +
                  "　•　" +
                  t("مبحث ", "Topic ") +
                  next.id.split("-")[2]
                : t("محدودهٔ خالی", "Empty scope")}
          </small>
          <h2>
            {active
              ? t("دانشت رو محک بزن", "Test yourself")
              : next
                ? t(
                    ["", "شناخت آدم‌ها", "سبک زندگی سالم", "هنر و فرهنگ"][
                      next.lesson
                    ],
                    next.title,
                  )
                : t("برنامهٔ مطالعه", "Study plan")}
          </h2>
          <p dir="ltr">{next?.en}</p>
          <a
            className="primary"
            href={
              active
                ? "#exam/session"
                : next
                  ? "#lesson/topic:" + next.id
                  : "#settings"
            }
          >
            <Play weight="fill" size={18} />
            {active
              ? t("ادامه آزمون", "Resume exam")
              : s.studied.length || s.current
                ? t("ادامه یادگیری", "Continue")
                : t("شروع یادگیری", "Start learning")}
            <Arrow />
          </a>
        </div>
        <svg className="blob" viewBox="0 0 100 100" aria-hidden="true">
          <path d="M5 45 C2 10 70 -10 92 42 C120 99 0 120 5 45Z" />
        </svg>
        <img className="mascot" alt="Lex" src={img("welcome")} />
      </div>
      <div className="quick">
        {["grammar", "vocabulary", "writing", "reading"].map(tile)}
      </div>
      <div className="split">
        <a href="#analytics" className="daily">
          <img alt="" src={img("success")} />
          <h3>{t("هدف امروز", "Daily goal")}</h3>
          <span>
            <bdi dir="ltr">{goal} / 3</bdi>　
            {t("فعالیت امتیازدار", "XP activities")}
          </span>
          <progress
            aria-label={t("هدف امروز", "Daily goal")}
            max="3"
            value={goal}
          />
        </a>
        <a className="daily mint" href="#flashcards">
          <img alt="" src={img("flashcards")} />
          <h3>{t("مرور امروز", "Today’s review")}</h3>
          <span>
            {due
              ? due + " " + t("کارت آماده", "cards ready")
              : t("فعلاً کارتی برای مرور نداری", "All caught up")}
          </span>{" "}
          <Arrow />
        </a>
      </div>
      <h2>{t("قدم بعدی", "Up next")}</h2>
      <div className="tiles trio">
        {["books", "exams", weak ? "mistakes" : "games"].map(tile)}
      </div>
      {lesson.length > 0 && (
        <p>
          {t("پیشرفت این درس", "Lesson progress")}　
          <bdi dir="ltr">
            {n} / {lesson.length}
          </bdi>{" "}
          <progress value={n} max={lesson.length} />
        </p>
      )}
    </>
  );
}
