import { useEffect, useState } from "react";
import { openDB } from "idb";
import type { Props } from ".";
import readers from "../content/readers.json";
import dialogs from "../content/dialogs.json";
import media from "../content/media.json";
import words from "../content/words.json";
import { Sound } from "./tools";
import { answerKey } from "../engines";
const questions = [
  "Which language does the speaker use with grandparents?",
  "How much is the small dictionary?",
  "How much bread should they buy?",
  "When will they ride together?",
  "When did the speaker climb the first mountain?",
  "When did the walks begin?",
  "When will the tiles be ready?",
  "Where will they go first if the gallery opens late?",
  "How many students are needed in all?",
];
const variants = [
  "",
  "13 dollars|$13",
  "2 loaves|two loaves of bread|2 loaves of bread",
  "on Monday",
  "",
  "in September",
  "on Friday",
  "carpet market",
  "12 students|12|twelve",
];
const db = () =>
  openDB("lexora-books", 1, {
    upgrade(d) {
      d.createObjectStore("texts");
    },
  });
export function Grammar({
  lesson,
  t,
}: {
  lesson: string | number;
  t: Props["t"];
}) {
  return (
    <a
      className="lessonlink"
      href={
        /^[123]$/.test(String(lesson))
          ? "#lesson/topic:v2-" + lesson + "-6"
          : "#grammar"
      }
    >
      {t("مشاهده گرامر", "View grammar")} ←
    </a>
  );
}
export function Bookshelf({ t, id }: Props) {
  const [books, set] = useState<string[][]>(),
    [error, E] = useState(""),
    [page, P] = useState(24),
    [query, S] = useState(""),
    [lesson, L] = useState("1");
  useEffect(() => {
    db()
      .then((d) => d.get("texts", 1))
      .then(set)
      .catch(() => E("IndexedDB unavailable"));
  }, []);
  const tabs = [
    t("خواندن", "Reading"),
    t("شنیدن", "Listening"),
    t("نمایهٔ واژگان", "Word index"),
    t("کتاب‌های من", "My books"),
  ];
  const tab = ["read", "listen", "words", "local"].indexOf(id || "read");
  const label = (n: number) =>
    (n > 200 ? t("کار", "Workbook") : t("درسی", "Student")) + " · " + (n % 200);
  const matches = Object.entries(words).filter(([k]) =>
    k.includes(query.toLowerCase().trim()),
  );
  const find = books?.flatMap((b, j) =>
    b.flatMap((p, i) =>
      p.toLowerCase().includes(query.trim().toLowerCase())
        ? [200 * j + i + 1]
        : [],
    ),
  );
  const pages = (ns: number[]) =>
    ns.map((n) => (
      <button key={n} aria-pressed={page === n} onClick={() => P(n)}>
        {label(n)}
      </button>
    ));
  return (
    <>
      <div className="actions booktabs">
        {tabs.map((name, i) => (
          <a
            key={name}
            className={tab === i ? "primary" : "pill"}
            href={"#books:" + ["read", "listen", "words", "local"][i]}
          >
            {name}
          </a>
        ))}
      </div>
      {tab < 2 ? (
        <>
          <p>
            {t(
              "تمرین تألیفی با صدای مصنوعی • شماره‌ها بر اساس صفحهٔ PDF هستند.",
              "Original exercises with synthetic speech • PDF page numbers",
            )}
          </p>
          <div className="actions levels">
            {["1", "2", "3"].map((l) => (
              <button key={l} aria-pressed={lesson === l} onClick={() => L(l)}>
                {t("درس ", "Lesson ")}
                {l}
              </button>
            ))}
          </div>
          {(tab === 1 ? dialogs : readers).map((row, i) => {
            if (String(row[0]) !== lesson) return null;
            const listening = tab === 1,
              bookIndex = !listening && i % 2 ? 1 : 0,
              text = String(row[listening ? 3 : 5]),
              answers = listening ? row[4] + "|" + variants[i] : String(row[7]);
            return (
              <article key={i}>
                <small>
                  {label(+row[1] + (!listening && i % 2 ? 200 : 0))}
                </small>
                <h2 dir="ltr">{row[2]}</h2>
                {books ? (
                  <details>
                    <summary>{t("متن صفحهٔ کتاب من", "My book page")}</summary>
                    {books[bookIndex]
                      .slice(+row[1] - 1, +row[1] + (listening ? 0 : 1))
                      .map((txt, k) => (
                        <pre key={k} dir="auto">
                          {txt}
                        </pre>
                      ))}
                  </details>
                ) : (
                  <a className="lessonlink" href="#books:local">
                    {t(
                      "ورود کتاب برای خواندن متن اصلی",
                      "Import to read original",
                    )}
                  </a>
                )}
                {!listening && (
                  <>
                    <h3>{row[3]}</h3>
                    <p>{row[4]}</p>
                    <p dir="ltr">{text}</p>
                  </>
                )}
                <Sound t={t} text={text} />
                <a
                  className="lessonlink"
                  download
                  href={
                    "./speech/" +
                    (listening ? "dialogs" : "readers") +
                    i +
                    ".wav"
                  }
                >
                  {t("دریافت صوت", "Download")} WAV
                </a>
                <Check
                  t={t}
                  answers={answers}
                  question={listening ? questions[i] : String(row[6])}
                  hint={String(row.at(-1))}
                />
                {listening && (
                  <details>
                    <summary>{t("متن تمرین", "Transcript")}</summary>
                    <p dir="ltr">{text}</p>
                  </details>
                )}
                <Grammar lesson={lesson} t={t} />
              </article>
            );
          })}
          {tab === 1 && (
            <details>
              <summary>
                {t(
                  "۲۲ پیوند رشد از کتاب • دسترسی تأیید نشده",
                  "22 textbook links • availability unverified",
                )}
              </summary>
              <div className="actions">
                {media.map(([n, url]) => (
                  <a
                    key={String(url)}
                    className="pill"
                    target="_blank"
                    rel="noreferrer"
                    href={String(url)}
                  >
                    {label(+n)} · {String(url).split("/").pop()}
                  </a>
                ))}
              </div>
            </details>
          )}
        </>
      ) : (
        <>
          {tab === 3 && (
            <article>
              <label>
                {t(
                  "فایل Lexora-books.json را انتخاب کنید. متن فقط روی همین مرورگر ذخیره می‌شود. در جدول‌ها و تصاویر، PDF را ملاک قرار دهید.",
                  "Import Lexora-books.json locally. Refer to the PDF for tables and illustrations.",
                )}
                <input
                  type="file"
                  accept=".json"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    try {
                      if (f.size > 2000000) throw Error();
                      const b = JSON.parse(await f.text());
                      if (
                        !Array.isArray(b) ||
                        b.length !== 2 ||
                        !b.every(
                          (a, j) =>
                            Array.isArray(a) &&
                            a.length === [112, 64][j] &&
                            a.every((v) => typeof v === "string"),
                        )
                      )
                        throw Error();
                      await (await db()).put("texts", b, 1);
                      set(b);
                      E("");
                    } catch {
                      E(t("فایل خوانده نشد", "Could not load file"));
                    }
                  }}
                />
              </label>
              <p role="alert">{error}</p>
              {books && (
                <button
                  onClick={async () => {
                    await (await db()).delete("texts", 1);
                    set(undefined);
                  }}
                >
                  {t("حذف کتاب‌ها از مرورگر", "Remove books")}
                </button>
              )}
            </article>
          )}
          <input
            type="search"
            className="search"
            aria-label="Search books"
            placeholder={t("جست‌وجو", "Search")}
            value={query}
            onChange={(e) => S(e.target.value)}
          />
          {books ? (
            <article>
              <label>
                {t("صفحه", "Page")}
                <select value={page} onChange={(e) => P(+e.target.value)}>
                  {books.map((b, j) =>
                    b.map((_, i) => {
                      const n = 200 * j + i + 1;
                      return (
                        <option key={n} value={n}>
                          {label(n)}
                        </option>
                      );
                    }),
                  )}
                </select>
              </label>
              {tab === 3 && query && (
                <div className="pages">
                  {find?.length} {pages(find || [])}
                </div>
              )}
              <pre dir="auto">
                {books[page > 200 ? 1 : 0][(page % 200) - 1] ||
                  t("این صفحه متن قابل استخراج ندارد.", "No extractable text.")}
              </pre>
            </article>
          ) : (
            <a className="lessonlink" href="#books:local">
              {t("ورود کتاب برای مشاهدهٔ متن صفحه", "Import to view page text")}
            </a>
          )}
          {tab === 2 && (
            <>
              <p>
                {matches.length}{" "}
                {t(
                  "مدخل • برای محدود کردن فهرست تایپ کنید",
                  "entries • type to narrow results",
                )}
              </p>
              <div className="wordlist">
                {matches.slice(0, 100).map(([k, ns]) => (
                  <details key={k}>
                    <summary dir="ltr">
                      {k} · {ns.length}
                    </summary>
                    <div className="pages">{pages(ns)}</div>
                  </details>
                ))}
              </div>
            </>
          )}
        </>
      )}
    </>
  );
}
function Check({
  question,
  answers,
  hint,
  t,
}: {
  question: string;
  answers: string;
  hint: string;
  t: Props["t"];
}) {
  const [v, V] = useState(""),
    [show, A] = useState(false);
  const keys = answers.split("|").filter(Boolean);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        A(true);
      }}
    >
      <label dir="ltr">
        {question}
        <input
          required
          className="search"
          dir="ltr"
          value={v}
          onChange={(e) => {
            V(e.target.value);
            A(false);
          }}
        />
      </label>
      <button>{t("بررسی پاسخ", "Check")}</button>
      <div role="status">
        {show && (
          <>
            <strong>
              {keys.some((a) => answerKey(a) === answerKey(v))
                ? t("درست", "Correct")
                : t("پاسخ مورد انتظار", "Expected")}{" "}
              · {keys[0]}
            </strong>
            <p>{hint}</p>
          </>
        )}
      </div>
    </form>
  );
}
