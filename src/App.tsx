import { useLayoutEffect, useEffect, useRef, useState } from "react";
import {
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Wifi,
  WifiOff,
  Settings as Gear,
  Power,
  Minus,
  Square,
  X,
  Copy,
  Layers,
  Sun,
  Contrast,
} from "lucide-react";
import { Icon, Blueprint } from "./Artwork";
import { ids, names, type Id } from "./catalog";
import { AppBody } from "./Apps";
import { defaults, mix, sound, read, save, type Settings } from "./audio";
import { Intro, Boot } from "./Intro";

type Win = {
  id: Id;
  path: string;
  min: boolean;
  max: boolean;
  x: number;
  y: number;
  w: number;
  h: number;
};
function initial(id: Id, path: string, n = 0): Win {
  if (id === "start")
    return { id, path, min: false, max: false, x: 18, y: 17, w: 47, h: 58 };
  return {
    id,
    path,
    min: false,
    max: false,
    x: 17 + (n % 3) * 2,
    y: 4 + (n % 3) * 4,
    w: 77,
    h: 86,
  };
}
function route(): Id | undefined {
  const key = location.pathname.split("/")[1] || location.hash.slice(1);
  return (
    (
      { about: "identity", projects: "cases", writing: "blog" } as Record<
        string,
        Id
      >
    )[key] || ids.find((id) => id === key)
  );
}
const first = route();
function Room({ quality, dim }: { quality: string; dim: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    let live = true,
      dispose: (() => void) | undefined;
    const render = () => {
      dispose?.();
      if (!el.clientWidth || quality === "Low") return;
      import("./room")
        .then(({ mount }) => {
          if (live) {
            dispose?.();
            dispose = mount(el, quality);
          }
        })
        .catch(() => {});
    };
    const observer = new ResizeObserver(render);
    observer.observe(el);
    return () => {
      live = false;
      dispose?.();
      observer.disconnect();
    };
  }, [quality]);
  useEffect(() => {
    ref.current?.dispatchEvent(new Event("lamp"));
  }, [dim]);
  return <div ref={ref} className="model" />;
}
export default function App() {
  const [s, update] = useState<Settings>(() => ({
    ...defaults,
    ...read(defaults.focus ? "vry.small" : "vry.settings", {}),
    ...(matchMedia("(prefers-reduced-motion: reduce)").matches && {
      motion: false,
    }),
  }));
  const [phase, stage] = useState(
    (!first || first === "start") && s.motion ? "intro" : "desk",
  );
  const [wins, set] = useState<Win[]>(
    first
      ? [initial(first, location.pathname.replace(/\/$/, ""))]
      : [initial("start", "/")],
  );
  const [menu, show] = useState(""),
    [now, tick] = useState(new Date()),
    [found, discover] = useState<string[]>(() => read("discoveries", []));
  const [dim, lamp] = useState(false),
    [fx, effect] = useState(""),
    [bright, light] = useState(1),
    [contrast, tint] = useState(1),
    [idle, sleep] = useState(false);
  const [freq, tune] = useState(0),
    [online, network] = useState(navigator.onLine);
  const desk = useRef<HTMLDivElement>(null),
    scene = useRef<HTMLDivElement>(null),
    last = useRef(Date.now()),
    timer = useRef(0),
    typed = useRef(""),
    touch = useRef(0);
  const top = wins.filter((w) => !w.min).at(-1)?.id,
    focus = s.focus;
  const oldRect = useRef<DOMRect | undefined>(undefined);
  useLayoutEffect(() => {
    const el = scene.current?.querySelector<HTMLElement>(".glass");
    const a = oldRect.current;
    if (!el || !a) return;
    oldRect.current = undefined;
    const b = el.getBoundingClientRect();
    el.animate(
      [
        {
          transformOrigin: "top left",
          transform:
            "translate(" +
            (a.x - b.x) +
            "px," +
            (a.y - b.y) +
            "px) scale(" +
            a.width / b.width +
            "," +
            a.height / b.height +
            ")",
        },
        { transformOrigin: "top left", transform: "none" },
      ],
      { duration: 630, easing: "cubic-bezier(.22,.75,.24,1)" },
    );
  }, [focus]);
  function change(v: Partial<Settings>) {
    if (v.focus !== undefined && v.focus !== focus && s.motion)
      oldRect.current = scene.current
        ?.querySelector(".glass")
        ?.getBoundingClientRect();
    update((prev) => ({ ...prev, ...v }));
  }
  function patch(id: Id, v: Partial<Win>, front = false) {
    set((ws) => {
      const w = ws.find((w) => w.id === id);
      if (!w) return ws;
      return front
        ? [...ws.filter((w) => w.id !== id), { ...w, ...v }]
        : ws.map((w) => (w.id === id ? { ...w, ...v } : w));
    });
  }
  function navigate(path: string) {
    if (location.pathname + location.hash !== path)
      history.pushState(null, "", path);
  }
  function open(id: Id, path?: string, push = true) {
    const w = wins.find((w) => w.id === id),
      dest =
        path ||
        (id === "cases" ? "/projects" : id === "start" ? "/" : "/" + id);
    if (w) patch(id, { min: false, ...(path && { path }) }, true);
    else set((ws) => [...ws, initial(id, dest, ws.length)]);
    if (push) navigate(path || w?.path || dest);
    show("");
    sound("open");
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      (el?.querySelector<HTMLInputElement>(".terminal input") || el)?.focus({
        preventScroll: true,
      });
      if (path) el?.querySelector(".body")?.scrollTo(0, 0);
    });
  }
  function close(id: Id) {
    const ws = wins.filter((w) => w.id !== id);
    set(ws);
    navigate(ws.filter((w) => !w.min).at(-1)?.path || "/");
    sound("close");
  }
  function egg(key: string) {
    discover((a) => (a.includes(key) ? a : [...a, key]));
    clearTimeout(timer.current);
    effect(key);
    timer.current = window.setTimeout(() => effect(""), 3200);
  }
  function skip() {
    stage("desk");
  }
  function replay() {
    last.current = Date.now();
    sleep(false);
    show("");
    stage("intro");
  }
  useEffect(() => {
    if (!s.motion || phase !== "desk" || (top && top !== "start")) return;
    function resume() {
      if (!document.hidden) replay();
    }
    document.addEventListener("visibilitychange", resume);
    return () => document.removeEventListener("visibilitychange", resume);
  }, [phase, top, s.motion]);
  useEffect(() => {
    save(defaults.focus ? "vry.small" : "vry.settings", s);
    mix(s);
  }, [s]);
  useEffect(() => {
    const narrow = matchMedia("(max-width: 900px), (max-height: 549px)");
    function fit() {
      change({ focus: narrow.matches });
    }
    narrow.addEventListener("change", fit);
    return () => narrow.removeEventListener("change", fit);
  }, []);
  useEffect(() => save("discoveries", found), [found]);
  useEffect(() => {
    if (phase !== "rise" && phase !== "boot") return;
    if (phase === "boot") sound("boot");
    const t = setTimeout(
      () => (phase === "rise" ? stage("boot") : skip()),
      phase === "rise" ? 1150 : 2450,
    );
    return () => clearTimeout(t);
  }, [phase]);
  useEffect(() => {
    const t = setInterval(() => {
      const d = new Date();
      if (d.getMinutes() !== now.getMinutes()) tick(d);
      network(navigator.onLine);
      if (!d.getHours() && !d.getMinutes() && !d.getSeconds()) egg("Midnight");
      if (
        Date.now() - last.current > 150000 &&
        s.motion &&
        phase === "desk" &&
        !top
      )
        sleep(true);
      if (
        s.ambient &&
        s.motion &&
        !focus &&
        phase === "desk" &&
        d.getSeconds() === 42
      ) {
        sound("thunder");
        effect("storm");
        setTimeout(() => effect(""), 950);
      }
    }, 1000);
    return () => clearInterval(t);
  }, [phase, s.motion, s.ambient, focus, top, now]);
  useEffect(() => {
    function wake() {
      last.current = Date.now();
      if (idle) sleep(false);
    }
    function down(e: PointerEvent) {
      wake();
      mix(s, true);
      if (!(e.target as HTMLElement).closest("nav,.menu")) show("");
      if (phase === "desk") sound();
    }
    function key(e: KeyboardEvent) {
      wake();
      mix(s, true);
      if (e.key === "Escape") {
        if (phase !== "desk") skip();
        else if (menu) show("");
        else if (focus) change({ focus: false });
        else if (top) patch(top, { min: true });
      }
      if (e.key.length === 1) {
        typed.current = (typed.current + e.key.toLowerCase()).slice(-11);
        if (typed.current.endsWith("iamthenight")) egg("iamthenight");
        if (phase === "desk") sound();
      }
    }
    function pop() {
      open(
        route() || "start",
        location.pathname.replace(/\/$/, "") || "/",
        false,
      );
    }
    window.addEventListener("popstate", pop);
    window.addEventListener("pointerdown", down);
    window.addEventListener("keydown", key);
    window.addEventListener("pointermove", wake);
    return () => {
      window.removeEventListener("popstate", pop);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("keydown", key);
      window.removeEventListener("pointermove", wake);
    };
  }, [s, idle, menu, wins, phase]);
  function move(e: React.PointerEvent, id: Id, resize = false) {
    const w = wins.find((w) => w.id === id)!;
    if (w.max || innerWidth <= 760 || (e.target as Element).closest("button"))
      return;
    const el = e.currentTarget as HTMLElement,
      area = desk.current!.getBoundingClientRect();
    el.setPointerCapture(e.pointerId);
    el.onpointermove = (p) => {
      const dx = ((p.clientX - e.clientX) * 100) / area.width,
        dy = ((p.clientY - e.clientY) * 100) / area.height;
      const clamp = (v: number, min: number, max: number) =>
        Math.min(max, Math.max(min, v));
      patch(
        id,
        resize
          ? {
              w: clamp(w.w + dx, 45, 100 - w.x),
              h: clamp(w.h + dy, 35, 100 - w.y),
            }
          : {
              x: clamp(w.x + dx, 0, 100 - w.w),
              y: clamp(w.y + dy, 0, 100 - w.h),
            },
      );
    };
    el.onlostpointercapture = () => (el.onpointermove = null);
  }
  const time = now.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const objects: [string, number, number, number, number, () => void][] = [
    ["Desk lamp", 10, 37, 16, 36, () => lamp(!dim)],
    ["Coffee", 71, 68, 8, 14, () => {}],
    ["Notepad", 8, 74, 22, 11, replay],
    ["Schematics", 82, 76, 14, 15, () => open("notes")],
    [
      "Radio",
      86,
      59,
      14,
      16,
      () => {
        tune((freq + 1) % 3);
        sound("radio" + freq);
      },
    ],
    ["Floppy disk", 14, 87, 10, 8, () => open("secret")],
    ["City", 71, 8, 29, 50, () => {}],
    [
      "Keyboard",
      29,
      79,
      43,
      15,
      () => {
        sound();
        open("terminal");
      },
    ],
  ];
  return (
    <main
      ref={scene}
      className={[
        focus ? "focus" : "",
        dim ? "dim" : "",
        s.motion ? "" : "still",
        s.ambient ? "ambient" : "",
        s.camera && s.motion ? "tracking" : "",
        phase === "intro" ? "opening" : phase,
        fx === "iamthenight" || fx === "Midnight"
          ? "signal"
          : fx === "storm"
            ? "storm"
            : "",
      ].join(" ")}
    >
      <div
        className={"world " + (fx === "City" ? "city" : "")}
        inert={focus || phase === "intro"}
      >
        {!focus && phase !== "intro" && <Room quality={s.quality} dim={dim} />}
        <div className="rain" />
        <div className="aircraft" />
        {objects.map(([name, x, y, w, h, act]) => (
          <button
            className="object"
            key={name}
            title={name}
            aria-label={name}
            style={{
              left: x + "%",
              top: y + "%",
              width: w + "%",
              height: h + "%",
            }}
            onClick={() => {
              egg(name);
              act();
            }}
          />
        ))}
        {fx === "Coffee" && <div className="steam">〰</div>}
        {fx === "Radio" && (
          <output>
            {
              [
                "88.1 MHz / Static",
                "101.2 MHz / All quiet",
                "92.4 MHz / Roof access granted",
              ][freq]
            }
          </output>
        )}
      </div>
      <div className="machine">
        <div className="housing" inert={focus || phase === "intro"}>
          <div className="dials">
            <button
              title="Brightness"
              onClick={() => {
                light(bright >= 1.2 ? 0.8 : bright + 0.2);
                egg("Brightness");
              }}
            >
              <Sun />
            </button>
            <button
              title="Contrast"
              onClick={() => {
                tint(contrast >= 1.2 ? 0.8 : contrast + 0.2);
                egg("Contrast");
              }}
            >
              <Contrast />
            </button>
            <button
              title="Scanlines"
              onClick={() => {
                change({ scan: !s.scan });
                egg("Horizontal hold");
              }}
            />
            <button
              title="Glass curvature"
              onClick={() => {
                change({ curve: !s.curve });
                egg("Vertical hold");
              }}
            />
            <i className={["desk", "boot"].includes(phase) ? "led" : ""} />
            <button
              title="Power"
              onClick={() => {
                egg("Power cycle");
                sound("off");
                stage(phase === "off" ? (s.motion ? "boot" : "desk") : "off");
              }}
            >
              <Power />
            </button>
          </div>
        </div>
        <div
          className={
            "glass " + (s.scan ? "scan " : "") + (s.curve ? "curve" : "")
          }
          style={{
            filter: "brightness(" + bright + ") contrast(" + contrast + ")",
          }}
        >
          {phase === "boot" && <Boot />}
          <div
            className="os"
            hidden={phase !== "desk"}
            inert={idle}
            onContextMenu={(e) => {
              if (!(e.target as Element).closest(".window")) {
                e.preventDefault();
                show("context");
              }
            }}
          >
            <Blueprint />
            <div className="osline">
              VRY OS 21.0
              <span />
              <button
                className="expand"
                title={focus ? "Return to room" : "Focus mode"}
                onClick={() => change({ focus: !focus })}
              >
                {focus ? <Minimize /> : <Maximize />}
              </button>
            </div>
            <div className="desktop" ref={desk}>
              <div className="icons">
                {(
                  [
                    "identity",
                    "cases",
                    "resume",
                    "terminal",
                    "blog",
                    "contact",
                  ] as Id[]
                ).map((id) => (
                  <button
                    key={id}
                    onClick={(e) => {
                      if (e.detail < 2) open(id);
                    }}
                  >
                    <Icon id={id} />
                    {names[id]}
                  </button>
                ))}
              </div>
              {wins.map((w, i) => (
                <section
                  key={w.id}
                  role="dialog"
                  aria-label={names[w.id]}
                  tabIndex={-1}
                  id={w.id}
                  hidden={w.min}
                  className={
                    "window " +
                    (top === w.id ? "active " : "") +
                    (w.max ? "max" : "")
                  }
                  style={{
                    zIndex: i + 2,
                    left: w.x + "%",
                    top: w.y + "%",
                    width: w.w + "%",
                    height: w.h + "%",
                  }}
                  onPointerDownCapture={() => {
                    if (top !== w.id) patch(w.id, {}, true);
                  }}
                  onFocus={() => {
                    if (top !== w.id) patch(w.id, {}, true);
                  }}
                >
                  <header
                    onPointerDown={(e) => move(e, w.id)}
                    onDoubleClick={(e) => {
                      if (!(e.target as Element).closest("button"))
                        patch(w.id, { max: !w.max });
                    }}
                    onTouchStart={(e) => (touch.current = e.touches[0].clientY)}
                    onTouchEnd={(e) => {
                      if (
                        innerWidth <= 760 &&
                        e.changedTouches[0].clientY - touch.current > 75
                      )
                        patch(w.id, { min: true });
                    }}
                  >
                    <Icon id={w.id} />
                    <b>{names[w.id]}</b>
                    <button
                      title="Minimize"
                      onClick={() => patch(w.id, { min: true })}
                    >
                      <Minus />
                    </button>
                    <button
                      className="maximize"
                      title={w.max ? "Restore" : "Maximize"}
                      onClick={() => patch(w.id, { max: !w.max })}
                    >
                      {w.max ? <Copy /> : <Square />}
                    </button>
                    <button title="Close" onClick={() => close(w.id)}>
                      <X />
                    </button>
                  </header>
                  <div className="body">
                    <AppBody
                      id={w.id}
                      t={{
                        open,
                        close: () => close(w.id),
                        settings: s,
                        change,
                        replay,
                        found,
                        egg,
                        path: w.path,
                      }}
                    />
                  </div>
                  <div
                    className="resize"
                    onPointerDown={(e) => move(e, w.id, true)}
                  />
                </section>
              ))}
            </div>
            {menu && (
              <div className={"menu " + menu}>
                <b>VRY OS　/　21.0</b>
                {(menu === "tasks"
                  ? wins.map((w) => w.id)
                  : menu === "start"
                    ? (["start", ...ids.slice(0, 11)] as Id[])
                    : (["settings", "terminal", "monitor"] as Id[])
                ).map((id) => (
                  <button key={id} onClick={() => open(id)}>
                    <Icon id={id} />
                    {names[id]}
                  </button>
                ))}
                {menu === "tasks" && !wins.length && <p>No open apps</p>}
                {found.length > 0 && (
                  <button onClick={() => open("log")}>
                    Discoveries · {found.length}
                  </button>
                )}
                <button onClick={replay}>Replay intro</button>
              </div>
            )}
            <nav>
              <button
                className="start"
                title="Start menu"
                onClick={() => show(menu === "start" ? "" : "start")}
              >
                VRY
              </button>
              <div className="tasks">
                {wins
                  .filter((w) => w.id !== "start" || w.min)
                  .map((w) => (
                    <button
                      className={top === w.id ? "chosen" : ""}
                      key={w.id}
                      title={names[w.id]}
                      onClick={() =>
                        top === w.id ? patch(w.id, { min: true }) : open(w.id)
                      }
                    >
                      <Icon id={w.id} />
                    </button>
                  ))}
              </div>
              <button
                title="Task switcher"
                onClick={() => show(menu === "tasks" ? "" : "tasks")}
              >
                <Layers />
              </button>
              <button title="Settings" onClick={() => open("settings")}>
                <Gear />
              </button>
              <button
                title={s.muted ? "Unmute" : "Mute"}
                onClick={() => change({ muted: !s.muted })}
              >
                {s.muted ? <VolumeX /> : <Volume2 />}
              </button>
              <button title="System Monitor" onClick={() => open("monitor")}>
                {online ? <Wifi /> : <WifiOff />}
              </button>
              <button
                title={focus ? "Return to room" : "Focus mode"}
                onClick={() => change({ focus: !focus })}
              >
                {focus ? <Minimize /> : <Maximize />}
              </button>
              <time>{time}</time>
            </nav>
          </div>
          {idle && (
            <button className="saver" onClick={() => sleep(false)}>
              <span>VRY OS　{time}</span>
            </button>
          )}
        </div>
      </div>
      {phase === "intro" && (
        <Intro skip={skip} done={() => stage(s.motion ? "rise" : "desk")} />
      )}
      {["boot", "rise"].includes(phase) && (
        <button className="skip" onClick={skip}>
          Skip intro →
        </button>
      )}
    </main>
  );
}
