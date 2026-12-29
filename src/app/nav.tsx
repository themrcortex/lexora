import {
  House,
  Books,
  Cards,
  Timer,
  SquaresFour,
  Exam,
  BookOpen,
  GameController,
  Notebook,
  WarningCircle,
  ChartBar,
  Gear,
  TextAa,
  PuzzlePiece,
  Article,
  Headphones,
  PencilLine,
  Chats,
  ClipboardText,
  Microphone,
  CheckCircle,
  type Icon,
} from "./icons";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { Slot } from "@radix-ui/react-slot";
export const cn = (...s: (string | boolean)[]) => twMerge(clsx(s));
const data: [string, string, string, Icon, string?][] = [
  ["dashboard", "خانه", "Home", House, "welcome"],
  ["lessons", "درس‌ها", "Lessons", Books, "path"],
  ["books", "کتابخانه", "Library", Books, "reading-lexi"],
  ["flashcards", "فلش‌کارت", "Flashcards", Cards],
  ["focus", "تمرکز", "Focus", Timer],
  ["menu", "ابزارها", "Explore", SquaresFour, "onboarding"],
  ["exams", "تمرین و آزمون", "Practice", Exam],
  ["pairs", "جفت واژه‌ها", "Match pairs", Cards, "flashcards"],
  ["dictionary", "فرهنگ لغت", "Dictionary", BookOpen],
  ["games", "بازی‌ها", "Games", GameController],
  ["notes", "یادداشت‌ها", "Notes", Notebook],
  ["mistakes", "اشتباهات", "Mistakes", WarningCircle, "errors"],
  ["analytics", "پیشرفت من", "Progress", ChartBar, "statistics"],
  ["settings", "تنظیمات", "Settings", Gear],
  ["vocabulary", "واژگان", "Vocabulary", TextAa],
  ["grammar", "گرامر", "Grammar", PuzzlePiece],
  ["reading", "خواندن", "Reading", Article],
  ["writing", "نوشتن", "Writing", PencilLine],
  ["conversation", "مکالمه", "Conversation", Chats],
  ["workbook", "کتاب کار", "Workbook", ClipboardText, "notes"],
  ["pronunciation", "تلفظ", "Pronunciation", Microphone],
  ["lesson/topic", "آموزش مبحث", "Study topic", Books, "reading-lexi"],
  ["exam/session", "جلسه آزمون", "Exam session", Exam, "exams"],
  ["results", "نتیجه آزمون", "Results", CheckCircle, "achievements"],
];
export const routes = Object.fromEntries(data.map((row) => [row[0], row]));
export const go = (r: string) => (location.hash = r);
const art: Record<string, string> = {
  path: "globe",
  scholar: "lex0",
  champion: "lex8",
  planner: "lex9",
  focus: "clock",
  exams: "pencil",
  grammar: "brush",
  conversation: "letter",
  vocabulary: "bag",
  writing: "pencil",
  workbook: "book",
  reading: "book",
  dictionary: "book",
  notes: "letter",
  games: "drum",
  books: "lex0",
  achievements: "gift",
  flashcards: "bag",
  onboarding: "globe",
  rest: "lex2",
  empty: "lex0",
  pronunciation: "lex11",
  completion: "gift",
  errors: "heart",
  statistics: "clock",
  settings: "globe",
  menu: "globe",
  lessons: "globe",
  pairs: "apple",
  results: "gift",
  analytics: "clock",
  mistakes: "heart",
};
export const img = (k: string) =>
  art[k]
    ? "./art/" + art[k] + ".svg"
    : "./clay/" + (routes[k]?.[4] ?? k) + ".webp";
export const groups = [
  "books lessons grammar vocabulary reading writing conversation pronunciation workbook",
  "flashcards exams pairs games mistakes results",
  "dictionary notes focus analytics settings",
];
export function NavLink({ k, en, r }: { k: string; en: boolean; r: string }) {
  const [, fa, english, I] = routes[k],
    title = en ? english : fa;
  return (
    <Slot className={cn("navlink", k === r && "selected")}>
      <a
        aria-label={title}
        aria-current={k === r ? "page" : undefined}
        title={title}
        href={"#" + k}
      >
        <I weight="duotone" size={25} />
        <span>{k === "exams" && !en ? "تمرین" : title}</span>
      </a>
    </Slot>
  );
}
