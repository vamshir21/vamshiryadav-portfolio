import { memo } from "react";
import batSvg from "./bat.svg?raw";
import type { Id } from "./catalog";
const paths: Partial<Record<Id, string>> = {
  cases: "M2 20V5H9L12 8H22V20ZM2 8H12",
  resume: "M5 2H15L20 7V22H5ZM15 2V7H20M8 10H17M8 14H17M8 18H14",
  terminal: "M1 5H23V19H1ZM5 9L9 12L5 15M11 15H17",
  blog: "M3 5H21V21H3ZM7 2V7M12 2V7M17 2V7M6 11H18M6 15H18",
  contact: "M1 5H23V19H1ZM1 5L12 13L23 5M1 19L9 11M23 19L15 11",
  skills:
    "M5 5H19V19H5ZM9 9H15V15H9ZM9 1V5M15 1V5M9 19V23M15 19V23M1 9H5M1 15H5M19 9H23M19 15H23",
  lab: "M8 2H16M10 2V10L3 21H21L14 10V2M7 15H17",
  monitor: "M1 3H23V18H1ZM12 18V21M7 21H17M4 11H8L10 7L14 14L16 10H20",
  bin: "M3 6H21M9 3H15M5 6L6 21H18L19 6M10 9V18M14 9V18",
};
// Inline the favicon geometry so mobile browsers need no external SVG fragment.
const batPath = new DOMParser()
  .parseFromString(batSvg, "image/svg+xml")
  .querySelector("path")!.getAttribute("d")!;
export function BatMark() {
  return (
    <svg className="bat-mark" viewBox="0 24 100 52" fill="currentColor" aria-hidden>
      <path d={batPath} />
    </svg>
  );
}

export function Icon({ id }: { id: Id }) {
  return (
    <svg className={id === "identity" ? "pixel bat-icon" : "pixel"} viewBox="0 0 24 24" aria-hidden>
      <path d="M14 22H23V16" fill="none" stroke="#cf001c" strokeWidth="1.3" />
      {id === "identity" ? (
        <path d={batPath} transform="scale(.24)" fill="currentColor" />
      ) : (
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          d={paths[id] || paths.resume}
        />
      )}
    </svg>
  );
}

type Point = [number, number];
type Curve = [Point, Point, Point, Point];
function at([a, b, c, d]: Curve, t: number): Point {
  const u = 1 - t;
  return [0, 1].map(
    (i) =>
      u ** 3 * a[i] +
      3 * u * u * t * b[i] +
      3 * u * t * t * c[i] +
      t ** 3 * d[i],
  ) as Point;
}
const root: Point = [-90, 370],
  elbow: Point = [235, 252],
  tip: Point = [356, 132],
  end: Point = [653, 6];
const spars: Curve[] = [
  [root, [40, 362], [175, 337], elbow],
  [elbow, [284, 247], [338, 210], tip],
  [tip, [456, 70], [555, 27], end],
];
const ribs: Curve[] = [
  [root, [-59, 392], [-39, 413], [0, 430]],
  [elbow, [251, 366], [254, 457], [245, 540]],
  [tip, [435, 249], [488, 304], [503, 405]],
  [end, [577, 48], [585, 147], [614, 203]],
];
const hems: Curve[] = [
  [
    [0, 430],
    [132, 396],
    [231, 419],
    [245, 540],
  ],
  [
    [245, 540],
    [307, 360],
    [473, 299],
    [503, 405],
  ],
  [
    [503, 405],
    [495, 303],
    [525, 239],
    [614, 203],
  ],
];
// Blend the four boundary curves to draw the mesh of each wing panel.
function patch(i: number, u: number, v: number) {
  const a = at(spars[i], u),
    b = at(hems[i], u),
    l = at(ribs[i], v),
    r = at(ribs[i + 1], v);
  return [0, 1]
    .map((k) =>
      Math.round(
        (1 - v) * a[k] +
          v * b[k] +
          (1 - u) * l[k] +
          u * r[k] -
          (1 - v) * ((1 - u) * spars[i][0][k] + u * spars[i][3][k]) -
          v * ((1 - u) * hems[i][0][k] + u * hems[i][3][k]),
      ),
    )
    .join(",");
}
const grid = spars
  .map((_, i) =>
    Array.from({ length: 12 }, (_, j) =>
      [0, 1]
        .map(
          (dir) =>
            "M" +
            Array.from({ length: 32 }, (_, k) =>
              dir ? patch(i, j / 12, k / 31) : patch(i, k / 31, j / 12),
            ).join(" "),
        )
        .join(""),
    ).join(""),
  )
  .join("");
export const Blueprint = memo(function Blueprint() {
  return (
    <svg
      className="wing"
      aria-hidden
      viewBox="-55 -74 730 720"
      fill="none"
      stroke="currentColor"
    >
      <g strokeDasharray="9 4">
        <path d="M10 482A310 310 0 0 1 355 39H483V-35M356 -65V140M245 570H416V356M-35 610Q40 500 142 506V565H465M468 11H653M150 116H384M379 489H588M295 596V382" />
      </g>
      <path d={grid} strokeWidth=".82" opacity=".78" />
      {[...spars, ...hems, ...ribs].map(([a, b, c, d], i) => (
        <g key={i}>
          <path d={"M" + a + "C" + b + " " + c + " " + d} strokeWidth="2.3" />
          <path
            d={"M" + a + "C" + b + " " + c + " " + d}
            transform={
              "translate(" + (i > 5 ? -6 : 0) + " " + (i < 3 ? 6 : -5) + ")"
            }
          />
        </g>
      ))}
      {[
        tip,
        elbow,
        [172, 116],
        [510, 489],
        [142, 506],
        [485, 11],
        [416, 570],
      ].map(([x, y], i) => (
        <g key={i} transform={"translate(" + x + " " + y + ")"}>
          <path d="M-25 0H25M0 -25V25" />
          {i < 3 ? (
            <>
              <circle r="13" strokeWidth="2" />
              <circle r="5" />
            </>
          ) : (
            <rect x="-5" y="-5" width="10" height="10" />
          )}
        </g>
      ))}
    </svg>
  );
});
