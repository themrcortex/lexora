const fs = require("node:fs");
fs.mkdirSync("public/art", { recursive: true });
const sky = "#23adef",
  ice = "#9feaff",
  blue = "#216ada",
  leaf = "#68d433",
  green = "#239c5c",
  purple = "#8059eb",
  violet = "#513fbb",
  pink = "#ff6390",
  red = "#f44a5f",
  orange = "#ff923a",
  sun = "#ffce37",
  ink = "#213757",
  white = "#fff",
  snow = "#e3f6fe",
  wood = "#a96042";
const r = (x, y, w, h, c, a = 6) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${a}" fill="${c}"/>`;
const e = (cx, cy, rx, ry, c) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
const p = (d, c) => `<path d="${d}" fill="${c}"/>`;
const l = (d, c, w = 5) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const g = (t, body) => `<g transform="${t}">${body}</g>`;
const f = (n, cb) => Array.from({ length: n }, (_, i) => cb(i)).join("");
const write = (k, body, size = 120) =>
  fs.writeFileSync(
    "public/art/" + k + ".svg",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">${body}</svg>`,
  );
const star = (x, y, s, c = sun) =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    p(
      "M0 -21 Q4 -8 8 -6 L21 -4 Q24 -3 13 6 L14 19 Q14 22 0 14 Q-16 23 -15 17 L-13 6 Q-25 -5 -20 -5 L-7 -7 Z",
      c,
    ),
  );
const art = {
  book: g(
    "rotate(-10 60 60)",
    r(20, 12, 80, 96, blue, 10) +
      r(24, 83, 73, 19, white) +
      r(20, 12, 80, 77, sky, 9) +
      r(29, 12, 7, 77, blue, 2) +
      r(44, 30, 45, 21, white) +
      r(51, 38, 31, 5, ice) +
      p("M73 87h14v22l-7 -5 -7 5z", red),
  ),
  pencil: g(
    "rotate(36 60 60)",
    r(43, 5, 34, 81, sun) +
      r(63, 7, 14, 80, orange) +
      r(43, 5, 34, 20, pink) +
      r(41, 20, 38, 12, blue) +
      p("M43 85h34l-17 30z", "#ffcf98") +
      p("M53 103h14l-7 12z", ink) +
      r(49, 39, 6, 40, "#ffec9a"),
  ),
  bag:
    l("M45 25Q60 -5 75 25", violet, 10) +
    r(9, 60, 102, 40, sky, 9) +
    r(18, 20, 84, 89, violet, 24) +
    r(20, 20, 80, 79, purple, 23) +
    r(29, 65, 62, 34, sun, 10) +
    r(29, 72, 62, 6, orange) +
    r(70, 73, 6, 12, white) +
    star(60, 43, 0.6),
  letter: g(
    "rotate(-7 60 60)",
    r(6, 23, 108, 76, sky, 10) +
      p("M8 32L60 75 112 32V28H8Z", ice) +
      l("M14 90L47 63M105 90L73 63", blue, 4) +
      e(60, 64, 14, 14, red) +
      star(60, 64, 0.41),
  ),
  globe:
    l("M60 92V108M35 109H85", ink, 8) +
    l("M90 13A49 49 0 0 1 28 90", purple, 6) +
    e(57, 49, 42, 42, sky) +
    p(
      "M24 24Q52 -4 73 12L60 23 62 32 42 39 36 58 22 43Z M48 59L62 50 86 66 66 84 57 86Z M90 23Q101 42 98 57L78 45Z",
      leaf,
    ),
  clock:
    e(60, 60, 51, 51, orange) +
    e(60, 57, 49, 49, sun) +
    e(60, 57, 39, 39, white) +
    f(12, (i) => g("rotate(" + i * 30 + " 60 57)", r(58, 21, 4, 7, ice))) +
    l("M60 34V57L78 67", ink, 7) +
    e(60, 57, 6, 6, red),
  water:
    p("M23 18H97L87 106H33Z", ice) +
    p("M31 46Q47 37 63 45T89 45L82 99H38Z", sky) +
    r(39, 53, 6, 35, "#c6f4ff") +
    e(70, 72, 6, 6, ice) +
    e(64, 58, 4, 4, ice),
  apple:
    l("M59 38Q55 21 65 10", wood, 7) +
    p("M59 30Q64 4 94 13Q85 38 59 30", leaf) +
    p(
      "M60 34C4 10 -1 76 37 106Q43 111 60 105Q85 118 99 84C124 26 85 23 60 34",
      red,
    ) +
    e(37, 54, 9, 13, "#ff9da7"),
  bread: g(
    "rotate(-30 60 60)",
    r(5, 32, 110, 62, wood, 30) +
      r(5, 26, 110, 59, orange, 29) +
      f(3, (i) =>
        g("translate(" + 22 * i + " 0)", l("M31 33L38 53", "#ffe198", 10)),
      ),
  ),
  milk:
    r(28, 32, 64, 79, sky) +
    r(28, 40, 45, 71, snow) +
    p("M28 42L45 18H91L74 42Z", ice) +
    p("M74 42L91 18V42Z", blue) +
    r(45, 10, 46, 12, sky) +
    p("M51 53C49 59 28 84 51 86C74 84 53 59 51 53", sky) +
    r(28, 96, 45, 10, ice),
  heart:
    p("M60 105C-44 37 32 -9 60 34C88 -9 164 37 60 105", red) +
    l("M18 57H42L50 42 63 75 74 57H101", white, 6),
  bike:
    f(2, (i) =>
      g(
        "translate(" + i * 66 + " 0)",
        e(27, 79, 24, 24, ink) + e(27, 79, 18, 18, snow),
      ),
    ) +
    l("M27 79L45 46H81L58 79H27M58 79L40 34M93 79L76 26H93", green, 6) +
    l("M31 33H49M86 26H95", ink, 7) +
    e(58, 79, 7, 7, orange),
  carpet: g(
    "rotate(12 60 60)",
    f(8, (i) => r(23 + i * 10, 8, 5, 105, orange)) +
      r(17, 17, 86, 86, red) +
      r(25, 24, 70, 72, sun) +
      r(30, 29, 60, 62, violet) +
      p("M60 31L89 60 60 90 31 60Z", pink) +
      star(60, 59, 0.8),
  ),
  brush: g(
    "rotate(39 60 60)",
    r(53, 42, 14, 71, orange) +
      p("M60 4Q68 18 77 25Q85 54 60 54Q31 54 45 25Z", purple) +
      r(44, 45, 32, 20, sky) +
      r(44, 48, 32, 6, ice),
  ),
  vase:
    p("M35 14H85Q65 33 91 55Q108 78 80 108H40Q12 78 29 55Q55 33 35 14", sky) +
    r(32, 10, 56, 11, blue) +
    r(34, 99, 52, 10, blue) +
    l("M26 65L43 78 60 65 77 78 94 65", sun, 8) +
    r(40, 34, 40, 8, ice),
  drum:
    r(13, 28, 94, 67, red) +
    e(60, 93, 47, 9, red) +
    e(60, 31, 47, 13, snow) +
    l("M15 42L33 86 51 50 71 87 90 47 103 85", sun, 6) +
    l("M12 32Q60 54 108 32M13 87Q60 106 107 87", blue, 7) +
    l("M10 6L47 30M112 6L74 30", wood, 6) +
    e(47, 30, 6, 6, wood) +
    e(74, 30, 6, 6, wood),
  painting:
    r(5, 15, 110, 90, wood) +
    r(11, 21, 98, 78, sun) +
    r(17, 27, 86, 66, ice) +
    e(78, 45, 11, 11, sun) +
    p("M17 81L46 46 84 93H17Z", green) +
    p("M43 93L77 61 103 84V93Z", leaf),
  gift:
    r(19, 43, 82, 64, red) +
    r(14, 32, 92, 24, pink) +
    r(52, 32, 16, 75, sun) +
    l("M60 34C6 27 44 -10 60 34C114 27 76 -10 60 34", sun, 9),
};
for (const [key, value] of Object.entries(art)) write(key, value);
art.badge = star(60, 60, 2, sun);
const scenes = [
  "book",
  "globe",
  "clock",
  "apple",
  "bike",
  "heart",
  "painting",
  "vase",
  "gift",
  "pencil",
  "brush",
  "letter",
  "badge",
];
scenes.forEach((key, i) => {
  const turn = i % 2 ? -1 : 1,
    blink = i % 3 === 2;
  const lex = g(
    "rotate(" + turn * 5 + " 100 110)",
    e(62, 173, 29, 13, sun) +
      e(138, 173, 29, 13, sun) +
      p(
        "M42 70Q41 19 93 23Q87 12 95 6Q107 9 111 22Q129 6 132 22L126 27Q157 34 159 84L166 129Q169 174 102 174Q31 174 35 129Z",
        purple,
      ) +
      e(102, 131, 45, 38, snow) +
      r(48, 46, 105, 66, white, 33) +
      f(2, (j) =>
        g(
          "translate(" + j * 44 + " 0)",
          (blink
            ? l("M69 74Q78 62 87 74", ink, 6)
            : e(80, 73, 9, 14, ink) + e(83, 68, 3, 4, white)) +
            e(j ? 90 : 66, 89, 9, 5, "#ffb0bf"),
        ),
      ) +
      p("M86 89Q100 78 114 89Q102 115 86 89", orange) +
      p("M86 89Q99 76 114 89Q99 98 86 89", sun) +
      l("M36 76C37 6 163 6 164 76", "#29cebb", 9) +
      f(2, (j) =>
        g(
          "translate(" + j * 129 + " 0)",
          r(20, 62, 28, 44, green, 14) + r(21, 62, 24, 34, "#36e7c3", 12),
        ),
      ) +
      g(
        "rotate(" + (blink ? 44 : -45) + " 38 122)",
        e(32, 122, 15, 34, violet),
      ) +
      e(162, 132, 19, 32, violet),
  );
  write(
    "lex" + i,
    star(18, 44, 0.53, turn > 0 ? sun : sky) +
      star(181, 21, 0.58, turn < 0 ? sun : pink) +
      e(13, 79, 4, 4, sky) +
      lex +
      g("translate(85 97) scale(.74)", art[key]),
    200,
  );
});
