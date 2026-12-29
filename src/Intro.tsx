import { useEffect, useState } from "react";
import { sound } from "./audio";
const pages = [
  "Hey, stranger.",
  "I'm Vamshi R Yadav.",
  "An AI & Machine Learning graduate\nfrom Mysuru, India.",
  "I build things that think, learn\nand occasionally break.",
  "I spend my days solving problems\nwith code.",
  "And my nights...",
  "Well, Gotham isn't going to\nsave itself.",
  "You can call me Batman.",
];
// Single-line pen paths on a 10 × 16 writing grid.
const strokes: Record<string, string> = {
  a: "M8 7Q5 3 2 9T7 10L8 6Q6 16 10 12",
  b: "M1 13Q3 -4 4 1T2 10Q9 1 8 9T2 13",
  c: "M8 7Q6 3 2 9T9 12",
  d: "M8 8Q5 3 2 9T7 10L10 0Q5 17 10 12",
  e: "M1 10Q9 9 7 6T2 8T3 14L9 12",
  f: "M0 18Q4 -4 9 2M0 8L8 7",
  g: "M8 7Q5 3 2 9T7 10L8 6Q7 23 1 18L10 12",
  h: "M1 13L4 0L1 13Q9 0 8 10T10 13",
  i: "M4 6Q1 17 7 12M5 2L5 3",
  k: "M1 14L4 0M9 5L3 10L9 14",
  l: "M1 11Q7 -2 4 0T2 13L6 12",
  m: "M0 14L2 6L1 12Q7 1 5 12Q10 1 9 13",
  n: "M1 14L2 6L1 13Q9 0 8 10T10 13",
  o: "M7 6Q3 4 2 10T8 11T5 6",
  p: "M0 19L3 6L2 10Q10 2 8 9T2 13",
  r: "M1 14L3 6L2 12Q5 4 9 6",
  s: "M9 6Q0 6 5 10T1 13",
  t: "M6 1Q0 19 9 12M1 7L9 6",
  u: "M3 6Q0 20 8 9L9 6L8 13",
  v: "M2 6L4 14Q9 9 9 5",
  w: "M1 6Q0 20 5 9Q7 19 10 6",
  y: "M2 6Q0 20 8 9L9 6Q6 24 0 17L9 12",
  H: "M2 1L0 14M10 0L8 14M0 8L10 6",
  I: "M1 2L10 1M6 2L4 13M0 14L9 13",
  V: "M1 1L3 14L11 0",
  R: "M1 14L3 1Q15 0 3 8L10 14",
  Y: "M0 1L5 8L11 0M5 8L3 14",
  A: "M0 14L7 0L9 14M1 9L10 8",
  M: "M0 14L3 1L5 10L11 0L10 14",
  L: "M4 0L1 14L10 13",
  W: "M1 0L2 14L6 6L8 14L13 0",
  G: "M10 4Q7 -4 2 6T8 12L9 8L5 9",
  B: "M1 14L3 1Q15 0 3 7Q16 9 1 14",
  "&": "M11 14Q0 4 5 1T6 6T1 13T10 7",
  "'": "M4 0L3 4",
  ",": "M4 13L2 17",
  ".": "M3 13L4 14",
};
function ink(line: string) {
  let x = 0;
  const d = [...line]
    .map((c) => {
      const offset = x;
      x += "il.,' ".includes(c) ? 5 : 10;
      let n = 0;
      return (strokes[c] || "").replace(/-?\d+/g, (v) =>
        String(+v + (n++ % 2 ? 0 : offset)),
      );
    })
    .join(" ");
  return { x, d };
}
export function Intro({ done, skip }: { done: () => void; skip: () => void }) {
  const [page, set] = useState(0);
  useEffect(() => {
    sound("pencil");
    const a = setTimeout(() => sound("tear"), 1430),
      b = setTimeout(() => (page === 7 ? done() : set(page + 1)), 1800);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [page]);
  return (
    <div className="intro">
      <div className="book">
        <div className="sheet" key={page}>
          <small>0{page + 1}</small>
          <svg viewBox={pages[page].length < 24 ? "50 0 240 80" : "0 0 340 80"}>
            {pages[page].split("\n").map((line, i) => {
              const { x, d } = ink(line);
              return (
                <path
                  key={i}
                  d={d}
                  transform={
                    "translate(" +
                    (340 - x) / 2 +
                    " " +
                    (pages[page].includes("\n") ? 16 + i * 28 : 30) +
                    ") skewX(-12)"
                  }
                  pathLength="1"
                  style={{
                    animationDelay: i * 0.56 + "s",
                    animationDuration: pages[page].includes("\n")
                      ? ".56s"
                      : "1s",
                  }}
                />
              );
            })}
            <path className="under" pathLength="1" d="M120 72 Q167 57 231 62" />
          </svg>
        </div>
      </div>
      <button onClick={skip}>Skip intro　→</button>
    </div>
  );
}
export function Boot() {
  return (
    <pre className="boot">
      {[
        "V.R.Y. SYSTEMS",
        "PERSONAL WORKSTATION",
        "FIRMWARE V.21.0",
        "",
        "INITIALIZING HARDWARE...",
        "MEMORY CHECK........OK",
        "LOADING FILESYSTEM...OK",
        "ESTABLISHING CONNECTION...",
        "IDENTITY VERIFIED.",
        "",
        "WELCOME BACK, VAMSHI.",
      ].map((l, i) => (
        <span key={i} style={{ animationDelay: 0.28 + i * 0.15 + "s" }}>
          {l + "\n"}
        </span>
      ))}
    </pre>
  );
}
