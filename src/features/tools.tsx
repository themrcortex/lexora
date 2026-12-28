import { useState, useEffect, useRef } from "react";
import type { Props } from ".";
import { type Q, norm } from "../content";
import { shuffle, schedule, remaining } from "../engines";
import { award } from "../db";
import { img } from "../app/nav";
import speech from "../content/speech.json";
import { SpeakerHigh, Star, ArrowsLeftRight } from "@phosphor-icons/react";
export const available = () =>
  window.speechSynthesis
    ?.getVoices()
    .find((v) => v.localService && v.lang.startsWith("en"));
export function Sound({ text, t }: { text: string; t: Props["t"] }) {
  const src = Object.prototype.hasOwnProperty.call(speech, text)
    ? speech[text as keyof typeof speech]
    : null;
  const [rate, R] = useState(1),
    [msg, M] = useState(""),
    [accent, A] = useState("en-US");
  const player = useRef<HTMLAudioElement>(null);
  useEffect(() => {
    const a = player.current;
    return () => {
      a?.pause();
      window.speechSynthesis?.cancel();
    };
  }, [text]);
  return (
    <div className="sound">
      {src && (
        <audio ref={player} preload="none" src={"./speech/" + src + ".wav"} />
      )}
      <button
        aria-label={t("پخش دوباره", "Play again")}
        onClick={() => {
          const a = player.current;
          if (a) {
            document.querySelectorAll("audio").forEach((el) => el.pause());
            a.currentTime = 0;
            a.playbackRate = rate;
            a.play().catch(() => M(t("پخش نشد", "Playback error")));
            return;
          }
          const v = available();
          if (!v)
            return M(t("صدای محلی در دسترس نیست", "Local voice unavailable"));
          speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(text);
          u.voice =
            speechSynthesis
              .getVoices()
              .find((v) => v.localService && v.lang === accent) || v;
          u.rate = rate;
          speechSynthesis.speak(u);
        }}
      >
        <SpeakerHigh weight="duotone" size={23} />
      </button>
      <button
        onClick={() => {
          const a = player.current;
          if (a) {
            a.playbackRate = rate;
            if (a.paused) a.play().catch(() => M("Audio error"));
            else a.pause();
          } else if (window.speechSynthesis?.paused) speechSynthesis.resume();
          else window.speechSynthesis?.pause();
        }}
      >
        {t("مکث / ادامه", "Pause / Resume")}
      </button>
      <select
        aria-label="Speed"
        value={rate}
        onChange={(e) => {
          R(+e.target.value);
          if (player.current) player.current.playbackRate = +e.target.value;
        }}
      >
        {[0.65, 0.85, 1, 1.25].map((n) => (
          <option key={n} value={n}>
            {n}×
          </option>
        ))}
      </select>
      {!src && (
        <select aria-label="Accent" onChange={(e) => A(e.target.value)}>
          <option>en-US</option>
          <option>en-GB</option>
        </select>
      )}
      <span role="status">{msg}</span>
    </div>
  );
}
type Pack = Props & { pool: Q[] };
export function Cards({ pool, s, save, t, motion }: Pack) {
  const [flip, F] = useState(false),
    [reverse, R] = useState(false),
    [stars, S] = useState(false);
  const due = pool.filter(
      (q) => s.cards[q.id]?.due <= Date.now() && (!stars || s.cards[q.id].star),
    ),
    q = due[0];
  const ref = useRef<HTMLButtonElement>(null),
    start = useRef(0);
  const grade = async (g: number) => {
    if (!q || !flip) return;
    await save((d) => {
      const c = d.cards[q.id];
      if (c.due > Date.now()) return;
      Object.assign(c, schedule(c, g));
      if (g) award(d, "card/" + q.id);
    });
    F(false);
  };
  useEffect(() => {
    let alive = true,
      kill = () => {};
    if (motion && ref.current)
      Promise.all([import("gsap"), import("gsap/Flip")]).then(
        ([{ gsap }, { Flip }]) => {
          if (!alive || !ref.current) return;
          const el = ref.current;
          gsap.registerPlugin(Flip);
          const ctx = gsap.context(() => {
            const state = Flip.getState(el);
            el.style.width = flip ? "100%" : "94%";
            Flip.from(state, { duration: 0.45 });
            gsap.fromTo(
              el,
              { rotationY: flip ? -85 : 85, transformPerspective: 900 },
              { rotationY: 0, duration: 0.5, clearProps: "transform" },
            );
          });
          kill = () => ctx.revert();
        },
      );
    return () => {
      alive = false;
      kill();
    };
  }, [flip, motion, q?.id]);
  return (
    <article className="center">
      <h2>
        {due.length} / {Object.keys(s.cards).length}
      </h2>
      <button
        aria-label="Reverse"
        aria-pressed={reverse}
        onClick={() => R(!reverse)}
      >
        <ArrowsLeftRight size={22} />
      </button>
      <button aria-pressed={stars} onClick={() => S(!stars)}>
        <Star weight="duotone" />
        {t("نشان‌دار", "Starred")}
      </button>
      {q ? (
        <>
          <button
            ref={ref}
            className="deck"
            onKeyDown={(e) => {
              if (["1", "2", "3", "4"].includes(e.key))
                grade([0, 3, 4, 5][+e.key - 1]);
            }}
            onTouchStart={(e) => (start.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - start.current;
              if (Math.abs(dx) > 55) {
                if (flip) grade(dx > 0 ? 4 : 0);
                else F(true);
              }
            }}
            onClick={() => F(!flip)}
          >
            <span>
              {flip !== reverse
                ? q.meaning || q.correctAnswer
                : q.lemma || q.stem}
            </span>
            <small>
              {flip ? q.example : t("برای دیدن پاسخ لمس کن", "Tap to reveal")}
            </small>
          </button>
          <button
            aria-label="Star"
            onClick={() =>
              save((d) => {
                d.cards[q.id].star = !d.cards[q.id].star;
              })
            }
          >
            <Star weight={s.cards[q.id].star ? "fill" : "regular"} />
          </button>
          {flip &&
            [0, 3, 4, 5].map((g, i) => (
              <button key={g} onClick={() => grade(g)}>
                {t(
                  ["دوباره", "سخت", "خوب", "آسان"][i],
                  ["Again", "Hard", "Good", "Easy"][i],
                )}
              </button>
            ))}
          <Sound text={q.lemma || q.stem} t={t} />
        </>
      ) : (
        <>
          <p />
          <img className="art" src={img("rest")} alt="" />
          <p>{t("فعلاً کارتی برای مرور نداری", "No cards due")}</p>
          <a href="#dictionary">
            {t("افزودن از فرهنگ لغت", "Add from dictionary")}
          </a>
        </>
      )}
    </article>
  );
}
export function Game({ pool, save, t }: Pack) {
  const [mode, D] = useState(0),
    [i, I] = useState(0),
    [used, U] = useState<number[]>([]),
    [result, M] = useState(""),
    [end, E] = useState(0),
    [now, N] = useState(Date.now);
  useEffect(() => {
    const id = setInterval(() => N(Date.now()), 500);
    return () => clearInterval(id);
  }, []);
  const list = pool.filter((q) =>
    mode < 2
      ? q.lemma && q.meaning
      : mode === 2
        ? q.example
        : q.category === "grammar" && q.options.length,
  );
  const q = list[i % list.length],
    target =
      (q && [q.lemma, q.meaning, q.example, q.correctAnswer][mode]) || "";
  const tokens = q
    ? shuffle(
        [
          Array.from(target),
          [...new Set([target, ...list.map((a) => a.meaning!)])].slice(0, 5),
          target.split(/\s+/),
          q.options,
        ][mode],
        i + 8,
      )
    : [];
  function reset() {
    U([]);
    M("");
    E(0);
  }
  return (
    <article>
      {["Word Builder", "Word Match", "Sentence Builder", "Grammar Rush"].map(
        (m, j) => (
          <button
            className={j === mode ? "selected" : ""}
            key={m}
            onClick={() => {
              D(j);
              reset();
              I(0);
            }}
          >
            <img
              width="40"
              alt=""
              src={img(["vocabulary", "flashcards", "writing", "grammar"][j])}
            />{" "}
            {m}
          </button>
        ),
      )}
      {q && tokens.length > 1 ? (
        <>
          <h2>{[q.meaning, q.lemma, q.meaning || q.topicId, q.stem][mode]}</h2>
          <button onClick={() => E(end ? 0 : Date.now() + 30000)}>
            {end ? remaining(end, now) + "s ×" : "30s"}
          </button>
          <p dir="ltr">
            {used.map((j) => tokens[j]).join(mode === 2 ? " " : "")}
          </p>
          <div dir="ltr">
            {tokens.map((a, j) => (
              <button
                key={j}
                disabled={used.includes(j) || !!result || (!!end && now >= end)}
                onClick={() => {
                  const next = [...used, j];
                  U(next);
                  if (mode % 2 || next.length === tokens.length) {
                    const ok =
                      norm(
                        next.map((k) => tokens[k]).join(mode === 2 ? " " : ""),
                      ) === norm(target);
                    M((ok ? "✓ " : "✗ " + target + " ") + q.explanationFa);
                    if (ok) save((d) => award(d, "game/" + mode + "/" + q.id));
                  }
                }}
              >
                {a === " " ? "␣" : a}
              </button>
            ))}
          </div>
          <p role="status">{result}</p>
          <button
            onClick={() => {
              reset();
              I(i + 1);
            }}
          >
            {t("بعدی", "Next")}
          </button>
        </>
      ) : (
        <p>{t("داده کافی نیست", "Insufficient data")}</p>
      )}
    </article>
  );
}
