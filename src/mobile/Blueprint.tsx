import { memo } from "react";
import { Icon } from "../Artwork";
import type { Id } from "../catalog";
export function Glyph({ id }: { id: Id }) {
  if (id !== "skills" && id !== "settings" && id !== "lab")
    return <Icon id={id} />;
  return (
    <svg
      className="pixel"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      aria-hidden
    >
      <path stroke="#dd0019" d="M15 22H23V16" />
      {id === "settings" ? (
        <>
          <path d="M9 2H15V5L17 6L19 4L22 8L20 10V14L22 16L19 20L17 18L15 19V22H9V19L7 18L5 20L2 16L4 14V10L2 8L5 4L7 6L9 5Z" />
          <circle cx="12" cy="12" r="4" />
        </>
      ) : (
        <path
          d={
            id === "skills"
              ? "M1 4H23V20H1ZM8 9L5 12L8 15M16 9L19 12L16 15M14 7L10 17"
              : "M8 2H16M10 2V10L3 21H21L14 10V2M10 16H12M14 18H16M12 12H13"
          }
        />
      )}
    </svg>
  );
}

// A mirrored mesh of ribs, interpolated between the leading and trailing edges.
function mesh() {
  const loft = (t: number, a: number, b: number, c: number) =>
    a * (1 - t) ** 2 + 2 * b * t * (1 - t) + c * t * t;
  const lines = [];
  for (let panel = 0; panel < 3; panel++) {
    function point(t: number, v: number) {
      // The central panel fans out from the hinge. Its outer rib is
      // also the inner edge of the tip panel, so the mesh never crosses.
      const top =
        panel === 0
          ? [loft(t, 0, 53, 91), loft(t, 0, 1, -39)]
          : panel === 1
            ? [91, -39]
            : [loft(t, 91, 137, 190), loft(t, -39, -51, -46)];
      const lower =
        panel === 0
          ? [loft(t, 0, 21, 86), loft(t, 81, 12, 55)]
          : panel === 1
            ? [loft(t, 86, 101, 151), loft(t, 55, -3, 29)]
            : [loft(t, 151, 144, 190), loft(t, 29, -19, -46)];
      return [top[0] * (1 - v) + lower[0] * v, top[1] * (1 - v) + lower[1] * v]
        .map((n) => n.toFixed(1))
        .join(",");
    }
    for (let j = 0; j <= 11; j++)
      for (let direction = 0; direction < 2; direction++) {
        const d =
          "M" +
          Array.from({ length: 19 }, (_, k) =>
            direction ? point(j / 11, k / 18) : point(k / 18, j / 11),
          ).join(" ");
        lines.push(
          <path
            key={lines.length}
            d={d}
            strokeWidth={j === 0 || j === 11 ? 1.4 : 0.48}
          />,
        );
      }
  }
  return lines;
}
const ribs = mesh();
export const Emblem = memo(function Emblem() {
  return (
    <svg
      aria-hidden
      className="emblem"
      viewBox="-210 -100 420 210"
      fill="none"
      stroke="currentColor"
      strokeWidth=".85"
    >
      <path d="M0 -98V107M-25 -46H25M-20 85H20" />
      {[1, -1].map((side) => (
        <g key={side} transform={"scale(" + side + " 1)"}>
          <path
            strokeDasharray="5 2"
            d="M0 -70A135 135 0 0 1 91 -39V62M91 -39V-62H178V65H0"
          />
          <path d="M157 -62H195M178 -79V-42M159 65H195M178 46V85M91 35V75" />
          <rect x="176" y="-64" width="4" height="4" />
          <rect x="176" y="63" width="4" height="4" />
          {ribs}
          <path d="M0 5Q53 6 93 -34Q137 -47 182 -45M95 -37L90 44M91 -34L145 27M0 74Q23 9 85 50Q101 -6 147 24Q142 -19 183 -44" />
          <circle cx="91" cy="-39" r="7" strokeWidth="1.5" />
          <circle cx="91" cy="-39" r="3" />
        </g>
      ))}
      <circle r="7" strokeWidth="1.5" />
      <circle r="3" />
      <circle cy="-46" r="6" />
    </svg>
  );
});
