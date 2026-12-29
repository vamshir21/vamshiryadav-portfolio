import { useEffect, useRef } from "react";

// Only paint the window. Coordinates follow the crop of station.webp.
export function Rain({ low }: { low: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    const random = Math.random;
    const streaks = Array.from({ length: low ? 65 : 185 }, () => ({
      x: random() * 500, y: random() * 500, depth: random(),
    }));
    const beads = Array.from({ length: low ? 18 : 55 }, () => ({
      x: random() * 500, y: random() * 500, radius: 0.6 + random() * 1.8,
      phase: random() * 20,
    }));

    let last = 0, frame = 0;
    const paint = (now: number) => {
      frame = requestAnimationFrame(paint);
      if (now - last < (low ? 62 : 32)) return;
      const dt = Math.min(0.08, (now - last) / 1000);
      last = now;
      const wind = 0.075 + 0.055 * Math.sin(now / 2300);
      ctx.clearRect(0, 0, 500, 500);
      ctx.strokeStyle = "#d3ebff";
      for (const drop of streaks) {
        const speed = 340 + drop.depth * 670;
        const length = speed * 0.023;
        drop.y += dt * speed;
        drop.x -= dt * speed * wind;
        if (drop.y > 500 + length || drop.x < -5) {
          drop.y = 0;
          drop.x = random() * 555;
        }
        ctx.globalAlpha = 0.12 + drop.depth * 0.32;
        ctx.lineWidth = 0.6 + drop.depth;
        ctx.beginPath();
        ctx.moveTo(drop.x + wind * length, drop.y - length);
        ctx.lineTo(drop.x, drop.y);
        ctx.stroke();
      }
      for (const bead of beads) {
        const slide = Math.max(0, Math.sin(now / 810 + bead.phase)) ** 5;
        bead.y += dt * slide * bead.radius ** 3 * 13;
        if (bead.y > 530) {
          bead.y = 0;
          bead.x = random() * 500;
        }
        const x = bead.x + Math.sin(bead.y / 14);
        ctx.globalAlpha = 0.26;
        ctx.lineWidth = bead.radius;
        ctx.beginPath();
        ctx.moveTo(x, bead.y);
        ctx.lineTo(x, bead.y - slide * 12 * bead.radius);
        ctx.stroke();
        ctx.globalAlpha = 0.65;
        ctx.fillStyle = "#071627";
        ctx.beginPath();
        ctx.arc(x, bead.y, bead.radius, 0, 2 * Math.PI);
        ctx.fill();
        ctx.fillStyle = "#e3f6ff";
        ctx.fillRect(x - bead.radius / 2, bead.y, bead.radius, bead.radius * 0.7);
      }
    };
    frame = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(frame);
  }, [low]);
  return <canvas ref={ref} aria-hidden width="500" height="500" />;
}
