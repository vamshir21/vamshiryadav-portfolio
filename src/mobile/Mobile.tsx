import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Volume2,
  VolumeX,
  Square,
  Copy,
  Minus,
  X,
  LayoutGrid,
  House,
  Bed,
  ChevronRight,
} from "lucide-react";
import { AppBody } from "../Apps";
import { Intro } from "../Intro";
import { ids, names, type Id } from "../catalog";
import {
  defaults,
  mix,
  pauseAudio,
  startDispatch,
  read,
  save,
  sound,
  type Settings,
} from "../audio";
import { Glyph, Emblem } from "./Blueprint";
import { Station } from "./Station";
import "./mobile.css";

const launcher: Id[] = [
  "identity",
  "cases",
  "resume",
  "skills",
  "terminal",
  "blog",
  "lab",
  "contact",
  "settings",
];
const labels = { ...names, skills: "Skills", blog: "Notes", lab: "Lab" };
const phoneDefaults = { ...defaults, muted: true, focus: true };
type Screen = "intro" | "room" | "home" | "apps" | "hidden" | Id;
type View = { screen: Screen; path: string };
function current(): View {
  const path = location.pathname.replace(/\/$/, "") || "/";
  const key = path.split("/")[1] || location.hash.slice(1);
  const screen =
    (
      {
        about: "identity",
        projects: "cases",
        writing: "blog",
        home: "home",
        start: "home",
        apps: "apps",
        room: "room",
        hidden: "hidden",
      } as Record<string, Screen>
    )[key] ||
    ids.find((i) => i === key) ||
    "room";
  return { screen, path };
}
function isApp(id: Screen): id is Id {
  return ids.includes(id as Id) && id !== "start";
}
function Clock() {
  const [time, tick] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => tick(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <time>
      {time.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}
    </time>
  );
}
export default function Mobile() {
  const [s, update] = useState<Settings>(() => ({
    ...phoneDefaults,
    ...read("vry.phone", {}),
    ...(!defaults.motion && { motion: false }),
  }));
  const [view, setView] = useState<View>(() => {
    const v = current();
    return (v.screen === "room" || v.screen === "home") && s.motion
      ? { screen: "intro", path: "/" }
      : v;
  });
  const { screen, path } = view;
  const [running, setRunning] = useState<Partial<Record<Id, string>>>(() =>
    isApp(screen) ? { [screen]: path } : {},
  );
  const [welcome, restore] = useState(true),
    [large, expand] = useState(false),
    [zoom, lean] = useState(false),
    [found, discover] = useState<string[]>(() => read("discoveries", []));
  const [paused, pause] = useState(document.hidden),
    [signal, flash] = useState(false);
  const soundHeld = useRef(false);
  const root = useRef<HTMLElement>(null),
    scroll = useRef<Record<string, number>>({}),
    press = useRef(0),
    timer = useRef(0);
  const low =
    s.quality === "Low" ||
    (s.quality === "Auto" &&
      (navigator.hardwareConcurrency <= 4 ||
        matchMedia("(update: slow)").matches));
  const room = screen === "room",
    intro = screen === "intro",
    desktop = !room && !intro;
  const active = isApp(screen) ? screen : null;
  const [context, setContext] = useState<AudioContext>();
  const [audioReady, setAudioReady] = useState(false);
  const muted = s.muted || s.volume === 0 || !audioReady;
  function unlockAudio(settings: Settings) {
    // Request playback during a trusted tap, including after an interruption.
    const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
    if (session) {
      try {
        session.type = "playback";
      } catch {
        // Some embedded browsers only permit the default audio session.
      }
    }
    setContext(mix(settings, true));
  }
  useEffect(() => {
    if (!context) return;
    const sync = () => setAudioReady(context.state === "running");
    sync();
    context.addEventListener("statechange", sync);
    return () => context.removeEventListener("statechange", sync);
  }, [context]);
  const listen = !muted && s.ambient;
  useEffect(() => {
    if (listen) return startDispatch();
  }, [listen]);

  function change(p: Partial<Settings>) {
    if (p.muted === false) unlockAudio({ ...s, ...p });
    update((values) => ({ ...values, ...p }));
  }
  function egg(key: string) {
    discover((prev) => (prev.includes(key) ? prev : [...prev, key]));
    if (key === "iamthenight") {
      flash(true);
      window.setTimeout(() => flash(false), 2400);
    }
  }
  function show(v: View) {
    if (document.activeElement instanceof HTMLElement)
      document.activeElement.blur();

    if (isApp(v.screen))
      setRunning((list) => ({ ...list, [v.screen]: v.path }));
    setView(v);
  }
  function go(screen: Screen, path = "/#" + screen, replace = false) {
    if (path !== location.pathname + location.hash)
      history[replace ? "replaceState" : "pushState"]({ vry: true }, "", path);
    show({ screen, path });
  }
  function home() {
    restore(true);
    expand(false);
    go("home");
  }
  function open(id: Id, href?: string) {
    if (id === "start") return home();
    sound("open");
    go(id, href || running[id] || (id === "cases" ? "/projects" : "/" + id));
  }
  function minimize() {
    expand(false);
    go("home", "/#home", true);
  }
  function close() {
    if (active) {
      const list = { ...running };
      delete list[active];
      setRunning(list);
      delete scroll.current[path];
    }
    sound("close");
    minimize();
  }
  function back() {
    if (screen === "cases" && path.startsWith("/projects/"))
      return go("cases", "/projects", true);
    if (screen === "blog" && path.startsWith("/blog/"))
      return go("blog", "/blog", true);
    if (history.state?.vry) history.back();
    else minimize();
  }
  function finish() {
    go("room", "/#room", true);
  }
  function replay() {
    if (document.activeElement instanceof HTMLElement)
      document.activeElement.blur();
    setView({ screen: "intro", path: "/" });
  }
  function enter() {
    if (zoom) return;
    sound("boot");
    if (!s.motion || !s.camera) return home();
    lean(true);
    timer.current = window.setTimeout(() => {
      lean(false);
      home();
    }, 950);
  }
  function audio() {
    change({ muted: !muted, ...(!s.volume && { volume: 45 }) });
  }
  useEffect(() => {
    save("vry.phone", s);
    mix(s);
  }, [s]);
  useEffect(() => save("discoveries", found), [found]);
  // Phones often restore the same tab after the user leaves the browser.
  // Replay only on landing screens, never over an open app or an active intro.
  useEffect(() => {
    if (!s.motion || (!room && screen !== "home")) return;
    function resume() {
      if (document.hidden) return;
      clearTimeout(timer.current);
      lean(false);
      setView({ screen: "intro", path: "/" });
    }
    document.addEventListener("visibilitychange", resume);
    return () => document.removeEventListener("visibilitychange", resume);
  }, [s.motion, screen, room]);
  useEffect(() => {
    function pop() {
      clearTimeout(timer.current);
      lean(false);
      show(current());
    }
    function visibility() {
      pause(document.hidden);
      pauseAudio(document.hidden);
    }
    function viewport() {
      const el = root.current,
        v = window.visualViewport;
      if (!el || !v || v.scale !== 1) return;
      el.style.height = v.height + "px";
      el.style.top = v.offsetTop + "px";
      if (document.activeElement?.matches(".terminal input"))
        document.activeElement.scrollIntoView({ block: "nearest" });
    }
    window.addEventListener("popstate", pop);
    document.addEventListener("visibilitychange", visibility);
    window.visualViewport?.addEventListener("resize", viewport);
    window.visualViewport?.addEventListener("scroll", viewport);
    viewport();
    return () => {
      clearTimeout(press.current);
      clearTimeout(timer.current);
      window.removeEventListener("popstate", pop);
      document.removeEventListener("visibilitychange", visibility);
      window.visualViewport?.removeEventListener("resize", viewport);
      window.visualViewport?.removeEventListener("scroll", viewport);
    };
  }, []);
  useLayoutEffect(() => {
    if (!active) return;
    const el = document
      .getElementById(active)
      ?.querySelector<HTMLElement>(".body");
    if (el) el.scrollTop = scroll.current[path] || 0;
    if (active === "terminal")
      el?.querySelector("input")?.focus({ preventScroll: true });
  }, [active, path]);
  const Speaker = muted ? VolumeX : Volume2;
  function cancel() {
    clearTimeout(press.current);
  }
  return (
    <main
      ref={root}
      className={[
        "phone",
        screen === "intro" ? "noting" : "",
        low ? "economy" : "",
        paused ? "paused" : "",
        !s.motion ? "quiet" : "",
        zoom ? "entering" : "",
        signal ? "night" : "",
      ].join(" ")}
      onClickCapture={(event) => {
        if (!audioReady && !s.muted && s.volume && !(event.target as Element).closest("[data-sound]"))
          unlockAudio(s);
      }}
      onKeyDown={(e) => {
        if (!s.muted) {
          if (!audioReady) unlockAudio(s);
          if (e.key.length === 1) sound();
        }
        if (e.key === "Escape") {
          if (intro) finish();
          else if (desktop) back();
        }
      }}
    >
      {intro && <Intro mobile skip={finish} done={finish} />}
      {room && (
        <Station s={s} enter={enter} replay={replay} egg={egg} low={low} />
      )}
      {!desktop && (
        <button
          data-sound
          className="phone-mute"
          aria-label={muted ? "Unmute" : "Mute"}
          onClick={audio}
        >
          <Speaker />
        </button>
      )}
      <div className={"handset " + (s.scan ? "lines" : "")} hidden={!desktop}>
        <div
          className="launch"
          hidden={screen !== "home"}
          onContextMenu={(e) => {
            e.preventDefault();
            go("hidden");
          }}
          onPointerDown={(e) => {
            if (!(e.target as Element).closest("button"))
              press.current = window.setTimeout(() => go("hidden"), 650);
          }}
          onPointerUp={cancel}
          onPointerCancel={cancel}
          onPointerMove={(e) => {
            if (Math.abs(e.movementY) > 4) cancel();
          }}
        >
          <div className="phone-top">
            VRY OS 21.0
            <i />
            <Clock />
          </div>
          {welcome ? (
            <section id="start" className={"greeting " + (large ? "big" : "")}>
              <header>
                <b>START HERE</b>
                <button title="Minimize" onClick={() => restore(false)}>
                  <Minus />
                </button>
                <button
                  title={large ? "Restore" : "Maximize"}
                  onClick={() => expand(!large)}
                >
                  {large ? <Copy /> : <Square />}
                </button>
                <button title="Close" onClick={() => restore(false)}>
                  <X />
                </button>
              </header>
              <div className="welcome">
                <h1>VAMSHI R YADAV</h1>
                <p>
                  <span>Software Engineer</span>Backend + AI/ML
                </p>
                <div>
                  <button onClick={() => open("cases", "/projects")}>
                    Projects
                  </button>
                  <button onClick={() => open("resume")}>Resume</button>
                </div>
              </div>
            </section>
          ) : (
            <button className="bring-back" onClick={home}>
              + START HERE
            </button>
          )}
          <div className="app-grid">
            {launcher.map((id) => (
              <button key={id} onClick={() => open(id)}>
                <Glyph id={id} />
                {labels[id]}
              </button>
            ))}
          </div>
          <Emblem />
        </div>
        {ids.map(
          (id) =>
            running[id] &&
            (id !== "monitor" || active === id) && (
              <section
                key={id}
                id={id}
                className="phone-window"
                hidden={active !== id}
                aria-label={names[id]}
              >
                <header>
                  <button title="Back" onClick={back}>
                    <ArrowLeft />
                  </button>
                  <b>{names[id]}</b>
                  <button title="Minimize" onClick={minimize}>
                    <Minus />
                  </button>
                  <button title="Close" onClick={close}>
                    <X />
                  </button>
                </header>
                <div
                  className="body"
                  onScroll={(e) => {
                    if (active === id)
                      scroll.current[path] = e.currentTarget.scrollTop;
                  }}
                >
                  <AppBody
                    id={id}
                    t={{
                      mobile: true,
                      open,
                      close,
                      settings: { ...s, focus: true },
                      change: (p) => change(p === defaults ? phoneDefaults : p),
                      found,
                      egg,
                      replay,
                      path: running[id]!,
                    }}
                  />
                </div>
              </section>
            ),
        )}
        {(screen === "apps" || screen === "hidden") && (
          <section className="phone-window switcher">
            <header>
              <button title="Back" onClick={back}>
                <ArrowLeft />
              </button>
              <b>{screen === "apps" ? "Applications" : "System access"}</b>
              <button title="Close" onClick={home}>
                <X />
              </button>
            </header>
            <div className="body">
              {screen === "apps" && Object.keys(running).length > 0 && (
                <>
                  <h3>Running</h3>
                  {Object.keys(running).map((id) => (
                    <button key={id} onClick={() => open(id as Id)}>
                      <Glyph id={id as Id} />
                      {names[id as Id]}
                      <ChevronRight />
                    </button>
                  ))}
                </>
              )}
              {screen === "apps" && <h3>All apps</h3>}
              {(screen === "apps"
                ? ids
                : (["log", "notes", "secret", "bin"] as Id[])
              ).map((id) => (
                <button key={id} onClick={() => open(id)}>
                  <Glyph id={id} />
                  {names[id]}
                  <ChevronRight />
                </button>
              ))}
            </div>
          </section>
        )}
        <nav aria-label="Workstation">
          <button onClick={() => go("room")}>
            <Bed />
            Room
          </button>
          <button onClick={home}>
            <House />
            Home
          </button>
          <button
            title="Task switcher"
            onClick={() => (screen === "apps" ? back() : go("apps"))}
          >
            <LayoutGrid />
            Apps
          </button>
          <button
            data-sound
            title={muted ? "Unmute" : "Mute"}
            onPointerDown={() => {
              soundHeld.current = false;
              press.current = window.setTimeout(() => {
                soundHeld.current = true;
                open("settings");
              }, 620);
            }}
            onPointerCancel={cancel}
            onPointerUp={cancel}
            onContextMenu={(e) => e.preventDefault()}
            onClick={() => {
              if (!soundHeld.current) audio();
              soundHeld.current = false;
            }}
          >
            <Speaker />
            Sound
          </button>
        </nav>
      </div>
    </main>
  );
}
