import { useEffect, useState } from "react";

export function Preloader({ onDone }: { onDone: () => void }) {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHide(true), 2200);
    const d = setTimeout(onDone, 2800);
    return () => {
      clearTimeout(t);
      clearTimeout(d);
    };
  }, [onDone]);

  return (
    <div className="preloader" style={{ opacity: hide ? 0 : 1, transition: "opacity 0.6s ease" }}>
      <div className="preloader-inner">
        <img src="/bat-wire.png" alt="" className="preloader-mark" />
        <p>Lighting the signal</p>
      </div>
    </div>
  );
}

export function Cursor() {
  const [pos, setPos] = useState({ x: -40, y: -40 });
  const [hot, setHot] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const el = e.target as HTMLElement;
      setHot(Boolean(el.closest("a, button")));
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className={`cursor ${hot ? "hot" : ""}`}
      style={{ left: pos.x, top: pos.y }}
    />
  );
}
