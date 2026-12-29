import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import type { Q } from "../content";
import type { Props } from ".";
import { correct, shuffle } from "../engines";
import { img } from "../app/nav";
export function Order({
  q,
  value,
  onChange,
  t,
}: {
  q: Q;
  value: string;
  onChange: (s: string) => void;
  t: Props["t"];
}) {
  const tokens = shuffle(q.correctAnswer.split(" "), q.id.length * 51),
    used = value ? value.split(" ") : [];
  const left = tokens.slice();
  for (const w of used) {
    let i = left.indexOf(w);
    if (i >= 0) left.splice(i, 1);
  }
  const add = (w: string) => onChange([...used, w].join(" "));
  return (
    <div dir="ltr">
      <div
        className="example"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const w = e.dataTransfer.getData("text/plain");
          if (left.includes(w)) add(w);
        }}
      >
        {value
          ? used.map((w, i) => (
              <button
                key={i}
                onClick={() =>
                  onChange(used.filter((_, k) => k !== i).join(" "))
                }
              >
                {w}
              </button>
            ))
          : t("واژه‌ها را به ترتیب انتخاب کن", "Select words in order")}
      </div>
      {left.map((w, i) => (
        <button
          draggable
          onDragStart={(e) => e.dataTransfer.setData("text/plain", w)}
          key={i + w}
          onClick={() => add(w)}
        >
          {w}
        </button>
      ))}
      <button
        disabled={!used.length}
        onClick={() => onChange(used.slice(0, -1).join(" "))}
      >
        {t("برگشت", "Undo")}
      </button>
    </div>
  );
}
export function Feedback({
  q,
  reply,
  motion,
  t,
}: {
  q: Q;
  reply: string;
  motion: boolean;
  t: Props["t"];
}) {
  const node = useRef<HTMLDivElement>(null),
    ok = correct(q, reply);
  useEffect(() => {
    let alive = true,
      stop = () => {};
    if (motion && ok !== null)
      import("gsap").then(({ gsap }) => {
        if (!alive) return;
        const ctx = gsap.context(() => {
          if (ok)
            gsap.from(node.current, {
              scale: 0.96,
              duration: 0.55,
              ease: "back.out(2)",
            });
          else
            gsap.fromTo(
              node.current,
              { x: -4 },
              { x: 0, duration: 0.08, yoyo: true, repeat: 4, clearProps: "x" },
            );
        });
        stop = () => ctx.revert();
      });
    return () => {
      alive = false;
      stop();
    };
  }, [q, reply, motion, ok]);
  return (
    <div
      className={
        "example response " + (ok ? "right" : ok === false ? "wrong" : "sample")
      }
      role="status"
      ref={node}
    >
      {ok && <Celebrate motion={motion} />}
      <strong>
        {ok
          ? t("✓ درست بود", "✓ Correct")
          : ok === null
            ? t("نمونه پاسخ", "Sample answer")
            : t("پاسخ درست", "Correct answer")}
      </strong>
      　 <bdi dir="auto">{q.correctAnswer}</bdi>
      <p dir="rtl" lang="fa">
        {q.explanationFa}
      </p>
      {q.rubric}
    </div>
  );
}
export function Celebrate({ motion }: { motion: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!motion || !ref.current) return;
    const c = ref.current,
      ctx = c.getContext("2d");
    if (!ctx) return;
    c.width = innerWidth;
    c.height = innerHeight;
    const start = performance.now();
    let id = 0;
    const frame = (now: number) => {
      const a = (now - start) / 930;
      ctx.clearRect(0, 0, c.width, c.height);
      if (a >= 1) return;
      for (let i = 0; i < 64; i++) {
        ctx.save();
        ctx.globalAlpha = 1 - a * a;
        ctx.fillStyle = ["#7b58ef", "#ffbb2a", "#26c3a6", "#f37394"][i % 4];
        const x = a * (200 + ((i * 57) % Math.max(260, c.width * 0.65)));
        ctx.translate(
          i % 2 ? x : c.width - x,
          c.height * 0.56 - (250 + (i % 9) * 43) * a + 500 * a * a,
        );
        ctx.rotate(i + a * 9);
        ctx.fillRect(-5, -3, 10, 6);
        ctx.restore();
      }
      id = requestAnimationFrame(frame);
    };
    id = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(id);
  }, [motion]);
  return motion
    ? createPortal(
        <canvas
          ref={ref}
          aria-hidden="true"
          style={{
            position: "fixed",
            width: "100vw",
            height: "100dvh",
            inset: 0,
            pointerEvents: "none",
            zIndex: 12,
          }}
        />,
        document.body,
      )
    : null;
}
export function Formula({ lesson, t }: { lesson: number; t: Props["t"] }) {
  const [show, S] = useState(false);
  const blocks = [
    [
      ["How many", "کمیت‌نما"],
      ["tickets", "اسم جمع"],
      ["are there?", "پرسش وجودی"],
    ],
    [
      ["My friends", "فاعل جمع"],
      ["have", "فعل کمکی"],
      ["arrived.", "شکل سوم"],
    ],
    [
      ["If it rains,", "شرط با حال ساده"],
      ["we", "فاعل نتیجه"],
      ["will wait.", "پیامد آینده"],
    ],
  ][lesson - 1];
  return (
    <div className="formula" dir="ltr">
      <p dir="auto">
        {t(
          "روی ساختار بزن تا نقش هر بخش را ببینی",
          "Reveal the parts of this example",
        )}
      </p>
      <button aria-expanded={show} onClick={() => S(!show)}>
        {blocks.map(([w, role]) => (
          <span key={w}>
            {w}
            {show && <small>{role}</small>}
          </span>
        ))}
      </button>
    </div>
  );
}
