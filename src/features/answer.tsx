import type { Q } from "../content";
import { shuffle } from "../engines";
import { Order } from "./pieces";
import type { Props } from ".";
export function Answer({
  q,
  t,
  value,
  onChange,
  locked = false,
  seed = 57,
}: {
  q: Q;
  t: Props["t"];
  value: string;
  onChange: (v: string) => void;
  locked?: boolean;
  seed?: number;
}) {
  const picture = q.reviewStatus === "author" && q.id.startsWith("qScenePic");
  const choices = shuffle(q.options, seed);
  const order = q.type === "order" && q.reviewStatus === "author";
  return (
    <div className="challenge">
      <div className="prompt">
        <img
          src={
            "./art/lex" +
            (picture
              ? 12
              : q.difficulty === "advanced"
                ? 10
                : q.type === "order"
                  ? 9
                  : 11) +
            ".svg"
          }
          alt=""
        />
        <h2 dir="auto">{q.stem}</h2>
      </div>
      <fieldset
        disabled={locked}
        className={picture ? "pictureGrid" : "answerList"}
        aria-label={t("پاسخ", "Answer")}
      >
        {order ? (
          <Order {...{ q, value, onChange, t }} />
        ) : choices.length ? (
          choices.map((o) => (
            <button
              type="button"
              key={o}
              aria-pressed={value === o}
              className={(value === o ? "selected " : "") + "option"}
              onClick={() => onChange(o)}
            >
              {picture && /^[a-z]+$/.test(o) && (
                <img src={"./art/" + o + ".svg"} alt="" />
              )}
              <span dir="auto">{o}</span>
            </button>
          ))
        ) : (
          <input
            autoComplete="off"
            aria-label="Answer"
            dir="auto"
            placeholder={t("پاسخت را بنویس…", "Type your answer…")}
            defaultValue={value}
            onChange={(e) => onChange(e.target.value)}
          />
        )}
      </fieldset>
    </div>
  );
}
