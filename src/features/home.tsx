import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  PencilLine,
  PuzzlePiece,
  Exam,
  Chats,
  Star,
  CheckCircle,
  ArrowUpRight,
} from "../app/icons";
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
  const [switchTo, choose] = useState(0);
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
  const unit = Number(switchTo) || next?.lesson || 1;
  const lesson = topics.filter((a) => a.lesson === unit);
  const n = lesson.filter((a) => s.studied.includes(a.id)).length;
  const goal = today(s.rewards);
  const days = new Set(s.rewards.map((x) => x.slice(0, 10)));
  let streak = 0;
  const date = new Date();
  if (!days.has(date.toISOString().slice(0, 10)))
    date.setUTCDate(date.getUTCDate() - 1);
  while (days.has(date.toISOString().slice(0, 10))) {
    streak++;
    date.setUTCDate(date.getUTCDate() - 1);
  }
  const start = lesson.find((a) => !s.studied.includes(a.id)) || lesson[0];
  if (!start)
    return <a href="#settings">{t("انتخاب محدوده مطالعه", "Study range")}</a>;
  const current = next?.lesson === unit ? next : start;
  const course = t(
    ["", "شناخت آدم‌ها", "سبک زندگی سالم", "هنر و فرهنگ"][unit],
    start.title,
  );
  return (
    <div className="journey" data-unit={unit}>
      <section>
        <div className="hero unitHead">
          <div>
            <small>
              {t("درس ", "Unit ")}
              {unit}　·　
              <bdi dir="ltr">
                {n} / {lesson.length}
              </bdi>
            </small>
            <h2>{course}</h2>
          </div>
          <a href="#lessons" aria-label={t("راهنمای درس", "Guidebook")}>
            <BookOpen size={34} />
          </a>
        </div>
        {active && (
          <a href="#exam/session" className="resume">
            {t("ادامهٔ جلسهٔ ناتمام", "Continue session")} <Arrow />
          </a>
        )}
        <div className="portable">
          <a href="#analytics">
            <img alt="" src="./art/clock.svg" />
            {streak} {t("روز", "days")}
          </a>
          <a href="#analytics">
            <img alt="" src="./art/gift.svg" />
            <bdi dir="ltr">{Math.min(3, goal)} / 3</bdi>
          </a>
          <a href="#flashcards">
            <img alt="" src="./art/bag.svg" />
            {due} {t("کارت", "cards")}
          </a>
        </div>
        <div className="switcher">
          {[1, 2, 3]
            .filter((u) => topics.some((a) => a.lesson === u))
            .map((u) => (
              <button
                key={u}
                aria-pressed={unit === u}
                onClick={() => choose(u)}
              >
                {t("درس ", "Unit ")}
                {u}
              </button>
            ))}
        </div>
        <div className="trail">
          {lesson.map((item, i) => {
            const done = s.studied.includes(item.id),
              focus = item === current && !done;
            const Icon = done
              ? CheckCircle
              : item.skill === "review"
                ? Exam
                : item.skill === "reading"
                  ? BookOpen
                  : item.skill === "writing"
                    ? PencilLine
                    : item.skill === "conversation"
                      ? Chats
                      : item.skill === "grammar"
                        ? PuzzlePiece
                        : Star;
            return (
              <div key={item.id} className={"stop p" + (i % 8)}>
                {i % 4 === 2 && (
                  <img
                    className={"buddy " + (i % 8 === 2 ? "east" : "west")}
                    src={
                      "./art/lex" +
                      ((unit - 1) * 3 + Math.floor(i / 4)) +
                      ".svg"
                    }
                    alt=""
                  />
                )}
                <a
                  href={"#lesson/topic:" + item.id}
                  aria-current={focus ? "step" : undefined}
                  className={focus ? "now" : done ? "done" : ""}
                  aria-label={(done ? t("مرور ", "Review ") : "") + item.en}
                >
                  {focus && <b className="bubble">{t("شروع", "START")}</b>}
                  <span>
                    <Icon size={34} />
                  </span>
                  <small dir="ltr">{item.en}</small>
                </a>
              </div>
            );
          })}
        </div>
        {unit < 3 && topics.some((a) => a.lesson === unit + 1) && (
          <button
            className="primary wide"
            onClick={() => {
              choose(unit + 1);
              scrollTo(0, 0);
            }}
          >
            {t("درس بعدی", "Next unit")} <Arrow />
          </button>
        )}
      </section>
      <div className="sideGoals">
        <div className="daybar">
          <img src="./art/clock.svg" alt="" />
          <b>
            {streak} {t("روز پیوسته", "day streak")}
          </b>
          <a href="#analytics">{t("پیشرفت", "Progress")}</a>
        </div>
        <a className="mission" href="#analytics">
          <img src="./art/gift.svg" alt="" />
          <h3>{t("هدف امروز", "Daily goal")}</h3>
          <span>
            <bdi dir="ltr">{Math.min(3, goal)} / 3</bdi>　
            {t("فعالیت", "activities")}
          </span>
          <progress
            max="3"
            value={Math.min(3, goal)}
            aria-label={t("هدف امروز", "Daily goal")}
          />
        </a>
        <a href="#flashcards" className="mission">
          <img src="./art/bag.svg" alt="" />
          <h3>{t("مرور امروز", "Today’s review")}</h3>
          <span>
            {due
              ? due + " " + t("کارت آماده", "cards ready")
              : t("فعلاً کارت آماده نداری", "No cards due")}
          </span>
        </a>
        <div className="training">
          <h3>{t("تمرین بیشتر", "More practice")}</h3>
          {["exams", weak ? "mistakes" : "games", "books"].map(tile)}
        </div>
      </div>
    </div>
  );
}
