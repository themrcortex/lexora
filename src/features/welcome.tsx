import { useEffect, useRef, useState } from "react";
import { img } from "../app/nav";
export function profile() {
  try {
    return localStorage.getItem("lexora.name")?.trim().slice(0, 32) || "";
  } catch {
    return "";
  }
}
export function Welcome({ start }: { start: (s: string) => void }) {
  const [step, S] = useState(0),
    [name, N] = useState("");
  const slides = [
    [
      "scholar",
      "سلام، من لِکس‌ام!",
      "با هم متن می‌خونیم و معنی واژه‌ها رو توی جمله یاد می‌گیریم.",
    ],
    [
      "champion",
      "هر بار یک قدم",
      "یه سؤال جواب بده، دلیلش رو بخون و واژه‌های سخت رو برای مرور نگه دار.",
    ],
    ["planner", "چی صدات کنم؟", "اسمت فقط توی همین مرورگر می‌مونه."],
  ];
  const [pic, title, copy] = slides[step];
  const touch = useRef(0);
  return (
    <div dir="rtl" data-theme="light" className="shell opening">
      <form
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const delta = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(delta) > 65)
            S(Math.max(0, Math.min(2, step + Math.sign(delta))));
        }}
        onSubmit={(e) => {
          e.preventDefault();
          if (step < 2) return S(step + 1);
          if (name.trim()) {
            try {
              localStorage.setItem("lexora.name", name.trim());
            } catch {}
            start(name.trim());
          }
        }}
      >
        <section key={step} aria-live="polite">
          <div className={"scene s" + step}>
            <img alt="" src={img(pic)} />
          </div>
          <div className="dots">
            {slides.map((_, i) => (
              <i key={i} className={i === step ? "on" : ""} />
            ))}
          </div>
          <h1>{title}</h1>
          <p>{copy}</p>
          {step === 2 && (
            <input
              autoComplete="given-name"
              aria-label="نام"
              placeholder="نام یا نام مستعار"
              required
              maxLength={32}
              dir="auto"
              value={name}
              onChange={(e) => N(e.target.value)}
            />
          )}
        </section>
        <div className="flow">
          {step > 0 && (
            <button type="button" onClick={() => S(step - 1)}>
              قبلی
            </button>
          )}
          <button className="primary" disabled={step === 2 && !name.trim()}>
            {step === 2 ? "شروع اپلیکیشن" : "بعدی"}
          </button>
        </div>
      </form>
    </div>
  );
}
export function EyeBreak({ name, en }: { name: string; en: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    let left = 900000,
      from = 0,
      timer = 0;
    function stop() {
      if (timer) {
        clearTimeout(timer);
        left = Math.max(0, left - (Date.now() - from));
        timer = 0;
      }
    }
    function run() {
      stop();
      if (document.hidden) return;
      from = Date.now();
      timer = window.setTimeout(() => {
        timer = 0;
        left = 900000;
        if (!document.hidden && !dialog.open) dialog.showModal();
        run();
      }, left);
    }
    run();

    document.addEventListener("visibilitychange", run);
    return () => {
      stop();

      document.removeEventListener("visibilitychange", run);
    };
  }, []);
  return (
    <dialog ref={ref} aria-labelledby="breaktitle">
      <img src={img("horizon")} alt="Lex" />
      <h2 id="breaktitle">
        {en ? "A little break with Lex" : "یه استراحت کوچیک با لِکس"}
      </h2>
      <p>
        {en
          ? name +
            ", look up with me! Rest your eyes on something far away for 20 seconds."
          : name +
            "، حواست به چشمات باشه! بیا ۲۰ ثانیه به یه جای دور، مثلاً یه درخت پشت پنجره، نگاه کنیم."}
      </p>
      <form method="dialog">
        <button className="primary">
          {en ? "Back to learning" : "برگردیم به درس"}
        </button>
      </form>
    </dialog>
  );
}
