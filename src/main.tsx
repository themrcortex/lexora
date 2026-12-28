import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  House,
  BookOpen,
  Layers,
  Timer,
  Menu,
  ArrowUpRight,
  AudioLines,
} from "lucide-react";
import { Slot } from "@radix-ui/react-slot";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import "@fontsource/vazirmatn/arabic-400.css";
import "@fontsource/inter/latin-400.css";
import "./design/style.css";
import { useStore } from "./db";
const Page = React.lazy(() => import("./features"));
export const routes = Object.fromEntries(
  "dashboard خانه|lessons درس‌ها|flashcards کارت‌ها|focus تمرکز|menu بیشتر|exams آزمون|dictionary فرهنگ|games بازی|notes یادداشت|mistakes اشتباهات|analytics گزارش|settings تنظیمات|vocabulary واژگان|grammar دستور|reading خواندن|listening شنیدن|writing نوشتن|conversation مکالمه|workbook کار|pronunciation تلفظ|lesson/topic مبحث|exam/session جلسه|results نتیجه"
    .split("|")
    .map((s) => s.split(" ")),
);
const icons = [House, BookOpen, Layers, Timer, Menu];
export const go = (r: string) => (location.hash = r);
function App() {
  const [s, save, error] = useStore();
  const [hash, set] = useState(location.hash);
  useEffect(() => {
    window.onhashchange = () => {
      set(location.hash);
      scrollTo(0, 0);
      window.speechSynthesis?.cancel();
    };
    return () => {
      window.onhashchange = null;
    };
  }, []);
  const r = hash.slice(1) || "dashboard",
    en = s.en,
    t = (a: string, b: string) => (en ? b : a);
  document.documentElement.lang = en ? "en" : "fa";
  document.documentElement.dir = en ? "ltr" : "rtl";
  const motion =
    s.motion && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const link = (k: string, i: number) => {
    const I = icons[i] || ArrowUpRight;
    return (
      <Slot
        key={k}
        className={twMerge(
          clsx("flex items-center gap-2", r === k && "selected"),
        )}
      >
        <a href={"#" + k}>
          <I size={20} />
          {t(routes[k], k)}
        </a>
      </Slot>
    );
  };
  return (
    <div data-theme={s.theme} className={motion ? "motion" : ""}>
      <nav>
        <strong dir="ltr">
          <AudioLines /> Lexora
        </strong>
        {Object.keys(routes).slice(0, 5).map(link)}
      </nav>
      <main>
        <header>
          <span dir="ltr">VISION 2　 /　 ۱۴۰۵</span>
          <button
            onClick={() =>
              save((d) => {
                d.en = !en;
              })
            }
          >
            {en ? "فارسی" : "EN"}
          </button>
        </header>
        <h1>{t(routes[r] || "خانه", r)}</h1>
        <small>
          {t(
            "چاپ دهم ۱۴۰۵ • بارم نوبت اول تأیید نشده است",
            "1405 edition • First-term marks unverified",
          )}
        </small>
        {error && <p role="alert">{error}</p>}
        <React.Suspense fallback="…">
          <Page key={r} {...{ r, s, save, t, motion }} />
        </React.Suspense>
        {["dashboard", "menu"].includes(r) && (
          <section>
            {Object.keys(routes)
              .slice(5, -3)
              .map((k, i) => link(k, i + 5))}
          </section>
        )}
      </main>
    </div>
  );
}
class Safe extends React.Component<{ children: React.ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <a href="/">بازگشت / Reload</a>
    ) : (
      this.props.children
    );
  }
}
createRoot(document.getElementById("root")!).render(
  <Safe>
    <App />
  </Safe>,
);
if (import.meta.env.PROD && "serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js");
