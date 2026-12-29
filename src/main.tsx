import { Welcome, EyeBreak, profile } from "./features/welcome";
import React, { useEffect, useState, useRef, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import { SidebarSimple, Translate, Gear } from "./app/icons";
import { routes, img, NavLink, cn } from "./app/nav";
import { useStore } from "./db";
import "@fontsource/vazirmatn/arabic-400.css";
import "@fontsource/vazirmatn/arabic-700.css";
import "@fontsource/vazirmatn/arabic-900.css";
import "@fontsource/plus-jakarta-sans/latin-700.css";
import "./design/style.css";
import "./design/path.css";
const Page = React.lazy(() => import("./features"));
function Entry() {
  const [name, N] = useState(profile);
  return name ? <App name={name} /> : <Welcome start={N} />;
}
function App({ name }: { name: string }) {
  const [s, save, error] = useStore(),
    [hash, H] = useState(location.hash),
    [small, S] = useState(false),
    [online, O] = useState(navigator.onLine);
  const [path, id] = hash.slice(1).split(":"),
    r = Object.prototype.hasOwnProperty.call(routes, path) ? path : "dashboard",
    en = s.en,
    t = (a: string, b: string) => (en ? b : a);
  const motion =
    s.motion &&
    s.theme !== "focus" &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches &&
    r !== "focus";
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    const update = () => {
      H(location.hash);
      scrollTo(0, 0);
    };
    window.onhashchange = update;
    window.ononline = window.onoffline = () => O(navigator.onLine);
    return () => {
      window.onhashchange = window.ononline = window.onoffline = null;
    };
  }, []);
  useLayoutEffect(() => {
    document.documentElement.dir = en ? "ltr" : "rtl";
    document.documentElement.lang = en ? "en" : "fa";
  }, [en]);
  useEffect(() => {
    let alive = true,
      stop = () => {};
    if (motion && r !== "exam/session")
      Promise.all([
        import("gsap"),
        import("gsap/Flip"),
        import("gsap/MorphSVGPlugin"),
      ]).then(([{ gsap }, { Flip }, { MorphSVGPlugin }]) => {
        if (!alive) return;
        gsap.registerPlugin(Flip, MorphSVGPlugin);
        const ctx = gsap.context(() => {
          gsap
            .timeline()
            .from(main.current, {
              y: 13,
              opacity: 0.65,
              duration: 0.46,
              ease: "power3.out",
            })
            .from(
              ".navlink.selected svg",
              { scale: 0.65, duration: 0.36, ease: "back.out(1.6)" },
              0,
            );
          const blob = document.querySelector(".blob path");
          if (blob)
            gsap.to(blob, {
              morphSVG: "M10 55 C-5 5 82 -18 95 35 C118 93 29 120 10 55Z",
              duration: 0.65,
            });
        });
        const onPress = (e: PointerEvent) => {
          const a = (e.target as Element).closest("button,a");
          if (a)
            gsap.fromTo(
              a,
              { scaleX: 1.04, scaleY: 0.91 },
              {
                scale: 1,
                duration: 0.31,
                clearProps: "transform",
                ease: "back.out(2)",
                overwrite: true,
              },
            );
        };
        document.addEventListener("pointerdown", onPress);
        stop = () => {
          ctx.revert();
          document.removeEventListener("pointerdown", onPress);
        };
      });
    return () => {
      alive = false;
      stop();
    };
  }, [hash, motion, r, small, s.theme]);
  const nav = (k: string) => <NavLink key={k} {...{ k, r, en }} />;
  return (
    <div
      data-theme={s.theme}
      className={cn("shell", small && "compact", motion && "motion")}
    >
      <EyeBreak name={name} en={en} />
      <nav>
        <div className="brand" dir="ltr">
          <img alt="" src="./art/lex1.svg" />
          <span>Lexora</span>
        </div>
        {["dashboard", "lessons", "exams", "flashcards", "menu"].map(nav)}
        <aside>
          <small>{t("تمرین و مرور", "Practice")}</small>
          {[
            "focus",
            "games",
            "dictionary",
            "notes",
            "analytics",
            "settings",
          ].map(nav)}
          <button
            aria-label={t("تغییر عرض منو", "Toggle sidebar")}
            onClick={() => S(!small)}
          >
            <SidebarSimple size={23} weight="duotone" />
          </button>
        </aside>
      </nav>
      <main ref={main} data-skill={r}>
        <header>
          <div>
            <h1>
              {r === "dashboard"
                ? t("سلام، " + name + "!", "Hi, " + name + "!")
                : r === "exam/session" && s.sessions.at(-1)?.practice
                  ? t("تمرین", "Practice")
                  : routes[r][en ? 2 : 1]}
            </h1>
          </div>
          <div className="row">
            <a className="xp" href="#analytics" dir="ltr">
              <img alt="" src={img("XP")} />
              {s.rewards.length * 10} XP
            </a>
            <button
              onClick={() =>
                save((d) => {
                  d.en = !en;
                })
              }
            >
              <Translate weight="duotone" />
              {en ? "فا" : "EN"}
            </button>
            <a
              aria-label={t("تنظیمات", "Settings")}
              href="#settings"
              className="gear"
            >
              <Gear size={23} weight="duotone" />
            </a>
          </div>
        </header>
        {!online && <small>{t("آفلاین", "Offline")}</small>}
        {error && <p role="alert">{error}</p>}
        <React.Suspense fallback={<progress />}>
          <Page key={hash} {...{ s, save, r, t, motion, id }} />
        </React.Suspense>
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
      <a href="./">بازگشت / Reload</a>
    ) : (
      this.props.children
    );
  }
}
createRoot(document.getElementById("root")!).render(
  <Safe>
    <Entry />
  </Safe>,
);
if (import.meta.env.PROD && "serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js");
