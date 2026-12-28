import { useState, useEffect, useRef } from "react";
import { type Props } from "./index";
import { type Q, norm } from "../content";
import { shuffle, schedule, remaining } from "../engines";
import { award } from "../db";
export const available = () =>
  window.speechSynthesis
    ?.getVoices()
    .find((v) => v.localService && v.lang.startsWith("en"));
export function Sound({ text, t }: { text: string; t: Props["t"] }) {
  const [rate, R] = useState(1),
    [msg, M] = useState(""),
    [accent, A] = useState("en-US");
  return (
    <details>
      <summary>{t("تلفظ", "Audio")}</summary>
      <select aria-label="Accent" onChange={(e) => A(e.target.value)}>
        <option>en-US</option>
        <option>en-GB</option>
      </select>
      <input
        aria-label="Speed"
        type="range"
        min=".5"
        max="1.5"
        step=".1"
        value={rate}
        onChange={(e) => R(+e.target.value)}
      />
      <button
        onClick={() => {
          const voice = available();
          if (!voice) return M(t("صدای محلی موجود نیست", "No local voice"));
          speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(text);
          u.voice =
            speechSynthesis
              .getVoices()
              .find((v) => v.localService && v.lang === accent) || voice;
          u.rate = rate;
          u.onerror = () => M(t("پخش نشد", "Playback failed"));
          speechSynthesis.speak(u);
        }}
      >
        {t("پخش", "Play")}
      </button>
      <button
        onClick={() =>
          window.speechSynthesis?.paused
            ? speechSynthesis.resume()
            : window.speechSynthesis?.pause()
        }
      >
        {t("مکث / ادامه", "Pause / Resume")}
      </button>
      <span role="status">{msg}</span>
    </details>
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
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    let alive = true,
      kill = () => {};
    if (motion && ref.current)
      Promise.all([import("gsap"), import("gsap/Flip")]).then(
        ([{ gsap }, { Flip }]) => {
          if (!alive || !ref.current) return;
          gsap.registerPlugin(Flip);
          const el = ref.current,
            state = Flip.getState(el);
          el.style.width = flip ? "100%" : "85%";
          const a = Flip.from(state, { duration: 0.25, scale: true });
          kill = () => a.kill();
        },
      );
    return () => {
      alive = false;
      kill();
    };
  }, [flip, motion, q?.id]);
  return (
    <article>
      {due.length} / {Object.keys(s.cards).length}
      <button onClick={() => R(!reverse)}>⇆</button>
      <button onClick={() => S(!stars)}>{stars ? "★" : "☆"}</button>
      {q && (
        <>
          <p />
          <button ref={ref} onClick={() => F(!flip)}>
            {flip !== reverse
              ? q.meaning || q.correctAnswer
              : q.lemma || q.stem}
          </button>
          <button
            onClick={() =>
              save((d) => {
                const c = d.cards[q.id];
                c.star = !c.star;
              })
            }
          >
            {s.cards[q.id].star ? "★" : "☆"}
          </button>
          <p />
          {flip &&
            [0, 3, 4, 5].map((g, i) => (
              <button
                key={g}
                onClick={async () => {
                  await save((d) => {
                    const c = d.cards[q.id];
                    if (c.due > Date.now()) return;
                    Object.assign(c, schedule(c, g));
                    if (g) award(d, "card/" + q.id);
                  });
                  F(false);
                }}
              >
                {t(
                  ["دوباره", "سخت", "خوب", "آسان"][i],
                  ["Again", "Hard", "Good", "Easy"][i],
                )}
              </button>
            ))}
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
            {m}
          </button>
        ),
      )}
      {q && tokens.length > 1 ? (
        <>
          <h3>{[q.meaning, q.lemma, q.topicId, q.stem][mode]}</h3>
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
