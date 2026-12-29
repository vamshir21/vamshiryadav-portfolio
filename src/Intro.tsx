import { useState, useRef, type CSSProperties } from "react";
import { sound } from "./audio";

const pages = [
  "Hey, stranger.",
  "I'm Vamshi R Yadav.",
  "An AI & Machine\nLearning graduate\nfrom Mysuru, India.",
  "I build things that\nthink, learn and\noccasionally break.",
  "I spend my days\nsolving problems\nwith code.",
  "And my nights...",
  "Well, Gotham isn't\ngoing to save itself.",
  "You can call me\nBatman.",
];

// Upright, uneven print. Every M is a pen lift, including dots and crossbars.
const letters: Record<string, string> = {
  a: "M8 7Q3 3 1 9L1 12Q4 16 8 10M8 5L8.5 14",
  b: "M1 0L1.5 14M1 9Q4 3 8 6L9 10Q8 15 2 13",
  c: "M8 7Q5 4 2 6L1 10Q1 15 8 13",
  d: "M9 1L8.5 14M8 7Q3 3 1 8L1.5 12Q4 16 8 12",
  e: "M1 10L6 10Q10 8 7 6Q2 3 1 9L2 13Q4 15 8 13",
  f: "M2 14L2 2L4 1L8 1M1 8L7 6",
  g: "M9 7Q5 3 2 7L1 10Q3 16 8 11M8 5L9 14Q9 19 3 19",
  h: "M1 0L2 14M2 8L5 6L8 7L9 14",
  i: "M2 6L2.5 14M2 2L2.2 2.5",
  k: "M1 1L1.5 14M8 5L2 10L8 14",
  l: "M2 1L1.5 10L2 14",
  m: "M1 14L1 5L5 9L8 5L10 13",
  n: "M1 14L1 5L8 14L8 6",
  o: "M6 5Q2 5 1 9L2 13Q6 16 9 11L8 7L5 5",
  p: "M1 6L1 19M1 7Q5 4 8 7L9 10Q7 14 1 13",
  r: "M1 5L2 14M1 9L5 6L8 6",
  s: "M8 6Q4 4 1 7L2 9L7 10Q10 14 2 14",
  t: "M4 2L4 11Q4 15 8 13M0 7L8 6",
  u: "M1 5L2 12Q4 16 8 12L9 5",
  v: "M1 5L5 14L9 5",
  w: "M0 5L3 14L6 8L9 14L11 5",
  y: "M1 6L5 13M9 5L5 15L2 19",
  H: "M1 1L2 14M10 0L9 14M1 7L10 6",
  I: "M1 1L7 0M4 1L4.5 14M1 14L7 13",
  V: "M1 1L5 14L10 0",
  R: "M1 14L1 1Q10 0 9 5Q8 9 2 8M4 8L10 14",
  Y: "M1 0L5 7L10 1M5 7L6 14",
  A: "M0 14L6 1L10 14M2 10L8 9",
  M: "M1 14L1 1L6 10L11 0L12 14",
  L: "M2 0L1 13L10 14",
  W: "M0 1L4 14L7 5L10 13L13 0",
  G: "M10 3L8 1Q3 0 1 7L2 12Q6 16 10 12L10 8L6 9",
  B: "M1 0L1 14M1 1L5 1Q14 4 2 7Q10 6 10 12L2 14",
  "&": "M11 14Q0 4 5 1T6 6T1 13T10 7",
  "'": "M2 0L1 4",
  ",": "M3 13L1 17",
  ".": "M2 13L2.2 14",
};
function advance(c: string) {
  if ("il.,'".includes(c)) return 6;
  if ("MWw".includes(c)) return 15;
  return c === " " ? 8 : 12;
}
function write(text: string) {
  const lines = text.split("\n");
  const marks = [];
  let ms = 350;
  for (const [row, line] of lines.entries()) {
    let x = (260 - [...line].reduce((sum, c) => sum + advance(c), 0)) / 2;
    const y = 61 + (row - (lines.length - 1) / 2) * 32;
    for (const [index, c] of [...line].entries()) {
      if (c === " ") {
        ms += 105;
        x += advance(c);
        continue;
      }
      const seed = (index + 3) * 37 + row * 11 + c.charCodeAt(0);
      const angle = Math.sin(seed) * 4;
      const transform =
        "translate(" +
        x +
        " " +
        (y + Math.cos(seed) * 0.96) +
        ") rotate(" +
        angle +
        " 5 8)";
      for (const [n, stroke] of letters[c].slice(1).split("M").entries()) {
        const duration = Math.round(
          (stroke.length < 12 ? 60 : stroke.length < 24 ? 96 : 143) *
            (1 + 0.14 * Math.cos(seed + n)),
        );
        marks.push({
          d: "M" + stroke,
          transform,
          delay: ms,
          duration,
          weight: 0.72 + 0.35 * (0.5 + 0.5 * Math.sin(seed + n)),
        });
        ms += duration + 18;
      }
      ms += c === "," ? 185 : c === "." ? 80 : 24;
      x += advance(c);
    }
    ms += 225;
  }
  const baseline = 61 + (lines.length - 1) * 16 + 27;
  marks.push({
    d: "M75 " + baseline + " q45 -6 110 -3",
    transform: "",
    delay: ms,
    duration: 330,
    weight: 1.4,
  });
  return { marks, hold: ms + 1120 };
}
const scripts = pages.map(write);
const turn = 440;
const total = scripts.reduce((sum, p) => sum + p.hold + turn, 0);
export function Intro({
  done,
  skip,
  mobile = false,
}: {
  done: () => void;
  skip: () => void;
  mobile?: boolean;
}) {
  const startY = useRef<number | null>(null);
  const [tearing, tear] = useState(false);
  function next() {
    if (!mobile || tearing) return;
    tear(true);
  }
  const [page, setPage] = useState(0);
  const { marks, hold } = scripts[page];
  return (
    <div className="intro">
      <div
        className="book"
        onPointerDown={(e) => {
          startY.current = e.clientY;
        }}
        onPointerUp={(e) => {
          if (startY.current !== null && e.clientY - startY.current < 15)
            next();
          startY.current = null;
        }}
        style={{ animationDuration: total + "ms" }}
      >
        <div
          className={tearing ? "sheet tearing" : "sheet"}
          key={page}
          style={
            { "--hold": hold + "ms", "--turn": turn + "ms" } as CSSProperties
          }
          onAnimationStart={(e) => {
            if (e.animationName === "tear" || e.animationName === "rip")
              sound("tear");
          }}
          onAnimationEnd={(e) => {
            if (e.animationName === "tear" || e.animationName === "rip") {
              tear(false);
              page === pages.length - 1 ? done() : setPage(page + 1);
            }
          }}
        >
          <small>0{page + 1}</small>
          <svg
            viewBox={mobile && page === 0 ? "38 0 184 140" : "0 0 260 140"}
            role="img"
            aria-label={pages[page]}
          >
            {marks.map(({ d, transform, delay, duration, weight }, i) => (
              <path
                key={i}
                d={d}
                transform={transform}
                pathLength="1"
                className={i === marks.length - 1 ? "under" : ""}
                onAnimationStart={() => sound("pencil")}
                style={{
                  strokeWidth: weight,
                  animationDelay: delay + "ms",
                  animationDuration: duration + "ms",
                }}
              />
            ))}
          </svg>
        </div>
      </div>
      {mobile && (
        <button className="advance" onClick={next}>
          Next page
        </button>
      )}
      <button
        className="skip-note"
        onPointerUp={
          mobile
            ? (e) => {
                if (e.pointerType === "touch") skip();
              }
            : undefined
        }
        onClick={skip}
      >
        Skip intro　→
      </button>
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
