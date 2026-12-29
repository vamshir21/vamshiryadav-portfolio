import { useEffect, useState, useRef, lazy, Suspense } from "react";
import { SITE, POSTS } from "./data";
import { cases, bio, education, names, groups, ids, type Id } from "./catalog";
import { defaults, type Settings } from "./audio";
import { Icon } from "./Artwork";
const PDF = lazy(() => import("./Pdf"));
export type Tools = {
  mobile?: boolean;
  open: (id: Id, path?: string) => void;
  close: () => void;
  settings: Settings;
  change: (s: Partial<Settings>) => void;
  replay: () => void;
  found: string[];
  egg: (key: string) => void;
  path: string;
};
const external = { target: "_blank", rel: "noopener" };
export function AppBody({ id, t }: { id: Id; t: Tools }) {
  const { open, settings: s, change, path } = t;
  const [q, query] = useState(""),
    [filter, set] = useState(""),
    [view, toggle] = useState(false);
  const search = (
    <input
      type="search"
      placeholder="Search…"
      aria-label="Search"
      value={q}
      onChange={(e) => query(e.target.value)}
    />
  );
  const matches = (v: string) => v.toLowerCase().includes(q.toLowerCase());
  const project = cases.find((c) => c.path === path);
  const post = POSTS.find((p) => "/blog/" + p.slug === path);
  switch (id) {
    case "start":
      return (
        <div className="welcome">
          <h1>VAMSHI R YADAV</h1>
          <p>
            Software Engineer
            <br />
            Backend + AI/ML
          </p>
          <div>
            <button onClick={() => open("cases")}>View projects</button>
            <button onClick={() => open("resume")}>Resume</button>
          </div>
        </div>
      );
    case "identity":
      return (
        <>
          <small>PERSONNEL DOSSIER / 021</small>
          <div className="portrait" aria-label="Redacted portrait">
            CLASSIFIED
          </div>
          <h1>{SITE.name}</h1>
          <p>{bio}</p>
          <blockquote>
            Learn deeply. Build independently. Ship continuously.
          </blockquote>
          <div className="tools">
            <button className="red" onClick={() => open("cases")}>
              Explore projects →
            </button>
            <button onClick={() => open("resume")}>Résumé</button>
            <button onClick={() => open("contact")}>Contact</button>
          </div>
          <h3>Education</h3>
          {education} · {SITE.cgpa}
          <p>{SITE.coursework}</p>
          <h3>Interests</h3>Backend architecture, artificial intelligence,
          machine learning, system design, operating systems, Linux internals,
          networking, hardware experiments, distributed systems and cloud
          computing.
        </>
      );
    case "cases": {
      if (project)
        return (
          <>
            <button onClick={() => open("cases", "/projects")}>
              ← Case files
            </button>{" "}
            <small>FILE {project.number}</small>
            <h1>{project.title}</h1>
            <p>{project.subtitle}</p>
            <b>{project.stack.join(" / ")}</b>
            <h3>Challenge</h3>
            {project.problem}
            <h3>Solution & architecture</h3>
            {project.built}
            <h3>Engineering decision</h3>
            {project.decision}
            {"outcome" in project && (
              <>
                <h3>Result</h3>
                {project.outcome}
              </>
            )}
            <p>
              <a {...external} href={project.url}>
                {project.repo
                  ? "GitHub repository"
                  : "Project in profile README"}{" "}
                ↗
              </a>{" "}
              · <a href={project.path}>Permalink</a>
            </p>
            {"image" in project &&
              (t.mobile ? (
                <div
                  className="gallery"
                  aria-label={project.title + " screenshots"}
                >
                  {[
                    project.image,
                    project.number === "001" ? "/cine.webp" : "/lean.webp",
                  ].map((src, i) => (
                    <a key={src} href={src} {...external}>
                      <img
                        loading="lazy"
                        src={src}
                        alt={project.title + " screenshot " + (i + 1)}
                      />
                      {i + 1} / 2 · Open image ↗
                    </a>
                  ))}
                </div>
              ) : (
                <img
                  width="100%"
                  src={project.image}
                  alt={project.title + " interface"}
                />
              ))}
          </>
        );
      const list = cases.filter(
        (c) =>
          matches(c.title + " " + c.stack.join(" ")) &&
          (!filter || c.stack.includes(filter)),
      );
      return (
        <>
          <div className="tools">
            {search}
            <select
              aria-label="Filter technology"
              value={filter}
              onChange={(e) => set(e.target.value)}
            >
              <option value="">All stacks</option>
              {[...new Set(cases.flatMap((c) => c.stack))].sort().map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
            <button onClick={() => toggle(!view)}>
              {view ? "List" : "Icons"}
            </button>
          </div>
          <div className={view ? "folders" : "rows"}>
            {list.map((c) => (
              <a
                key={c.path}
                href={c.path}
                onClick={(e) => {
                  if (!e.ctrlKey && !e.metaKey) {
                    e.preventDefault();
                    open(id, c.path);
                  }
                }}
              >
                <Icon id="cases" />
                <small>{c.number}</small>
                {c.title}
              </a>
            ))}
          </div>
          {!list.length && "No matching files."}
        </>
      );
    }
    case "skills":
      return (
        <>
          {Object.entries(groups).map(([key, values]) => (
            <section key={key}>
              <h3>{key}</h3>
              <div className="tools">
                {values.map((v) => (
                  <button
                    key={v}
                    className={q === v ? "red" : ""}
                    onClick={() => query(v === q ? "" : v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
              {values.includes(q) && (
                <div className="inset">
                  <b>{q}</b>
                  {cases.some((c) => c.stack.includes(q)) ? (
                    cases
                      .filter((c) => c.stack.includes(q))
                      .map((c) => (
                        <p key={c.path}>
                          <button onClick={() => open("cases", c.path)}>
                            {c.title} ↗
                          </button>{" "}
                          {c.built}
                        </p>
                      ))
                  ) : (
                    <p>
                      Listed in my {key.toLowerCase()} toolkit.{" "}
                      <a href={SITE.github} {...external}>
                        GitHub profile ↗
                      </a>
                    </p>
                  )}
                </div>
              )}
            </section>
          ))}
        </>
      );
    case "blog":
      return post ? (
        <article className={view ? "reading" : ""}>
          <button onClick={() => open(id, "/blog")}>← Archive</button>{" "}
          <button onClick={() => toggle(!view)}>
            {view ? "Standard" : "Reading mode"}
          </button>
          <h1>{post.title}</h1>
          <small>
            {post.date} /{" "}
            {Math.ceil(post.body.join(" ").split(/\s+/).length / 200)} min read
          </small>
          {post.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </article>
      ) : (
        <>
          {search}
          {POSTS.filter((p) => matches(p.title + p.body.join(" "))).map((p) => (
            <article key={p.slug}>
              <h2>
                <a
                  href={"/blog/" + p.slug}
                  onClick={(e) => {
                    e.preventDefault();
                    open(id, "/blog/" + p.slug);
                  }}
                >
                  {p.title}
                </a>
              </h2>
              <small>
                {p.date} /{" "}
                {Math.ceil(p.body.join(" ").split(/\s+/).length / 200)} min read
              </small>
              <p>{p.excerpt}</p>
            </article>
          ))}
        </>
      );
    case "lab":
      return (
        <>
          <small>EXPERIMENT LOG</small>
          <h1>Systems under study</h1>
          {[
            [
              "jarvis",
              "Jarvis",
              "Exploring NLP, retrieval, memory and tool use in a personal agent.",
            ],
            [
              "rag-pipeline-demo",
              "Local documentation search",
              "Indexing Git Markdown with LangChain and ChromaDB for questions answered with Gemini.",
            ],
            [
              "footfall_counter",
              "Footfall counter",
              "Tracking people across virtual boundaries with computer vision.",
            ],
          ].map(([url, n, body]) => (
            <p key={url}>
              <a {...external} href={SITE.github + "/" + url}>
                {n} ↗
              </a>{" "}
              / Experiment
              <br />
              {body}
            </p>
          ))}
          <h3>Built / Linux & hardware</h3>
          <button onClick={() => open("cases", cases[1].path)}>
            BatDesk →
          </button>{" "}
          Ubuntu control and telemetry over a local network.
        </>
      );
    case "contact":
      return (
        <>
          <small>COMMUNICATIONS / DIRECT LINE</small>
          <h1>LIGHT THE SIGNAL.</h1>
          <p>{SITE.email}</p>
          <div className="tools">
            <a href={SITE.mailto}>Open mail client ↗</a>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(SITE.email);
                  query("Copied");
                } catch {
                  query("Select the address above to copy");
                }
              }}
            >
              {q || "Copy email"}
            </button>
          </div>
          <p>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
          </p>
          <p>
            <a {...external} href={SITE.github}>
              GitHub ↗
            </a>{" "}
            /{" "}
            <a {...external} href={SITE.linkedin}>
              LinkedIn ↗
            </a>
          </p>
          Mysuru, Karnataka, India
        </>
      );
    case "settings":
      return (
        <>
          {(["volume", "rain", "ui"] as const).map((k, i) => (
            <label key={k}>
              {["Master", "Rain", "Interface"][i]} {s[k]}%
              <input
                type="range"
                value={s[k]}
                onChange={(e) => change({ [k]: +e.target.value })}
              />
            </label>
          ))}
          {(
            [
              "muted",
              "ambient",
              "scan",
              "curve",
              "camera",
              "motion",
              "focus",
            ] as const
          ).map((k, i) =>
            t.mobile && k === "focus" ? null : (
              <label key={k}>
                {
                  [
                    "Mute",
                    "Ambient effects",
                    "Scanlines",
                    "Glass curvature",
                    "Camera movement",
                    "Motion",
                    "Focus mode",
                  ][i]
                }
                <input
                  type="checkbox"
                  checked={s[k]}
                  onChange={() => change({ [k]: !s[k] })}
                />
              </label>
            ),
          )}
          <label>
            Graphics
            <select
              value={s.quality}
              onChange={(e) => change({ quality: e.target.value })}
            >
              {["Auto", "Low", "High"].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <div className="tools">
            <button onClick={t.replay}>Replay intro</button>
            <button onClick={() => change(defaults)}>Reset preferences</button>
          </div>
        </>
      );
    case "resume":
      return (
        <Suspense fallback={<a href={SITE.resume}>Open PDF</a>}>
          <PDF mobile={t.mobile} />
        </Suspense>
      );
    case "monitor":
      return <Metrics focus={s.focus} />;
    case "terminal":
      return <Terminal t={t} />;
    case "bin":
      return (
        <>
          <h2>Abandoned ideas</h2>
          <p>final_final_v9.zip — a version control system</p>
          <p>cloud_coffee.py — latency too high</p>
          <button
            onClick={() => {
              t.egg("Forbidden file");
              open("secret");
            }}
          >
            DO_NOT_OPEN.txt
          </button>
        </>
      );
    case "secret":
      return (
        <>
          <h2>You opened it.</h2>The city has a second power grid. Type
          iamthenight into the workstation.
          <p>
            <button onClick={() => open("log")}>View discovery log</button>
          </p>
        </>
      );
    case "notes":
      return (
        <div className="hand">
          Desk bus / rev. 21
          <br />
          sensor → FastAPI → tablet
          <br />
          <s>poll every millisecond</s>
          <br />
          Leave a little CPU for the city.
          <br />
          Try ls -a in Terminal.
        </div>
      );
    case "log":
      return (
        <>
          <h2>Discoveries / {t.found.length}</h2>
          {t.found.map((f) => (
            <p key={f}>✓ {f}</p>
          ))}
        </>
      );
  }
}
function Metrics({ focus }: { focus: boolean }) {
  const [metrics, set] = useState("Sampling…");
  useEffect(() => {
    let start = performance.now(),
      frames = 0,
      id = 0;
    function loop(now: number) {
      frames++;
      if (now - start >= 1000) {
        set(
          [
            "Frame rate   " +
              Math.round((frames * 1000) / (now - start)) +
              " FPS",
            "Viewport     " + innerWidth + " × " + innerHeight,
            "Uptime       " + Math.floor(now / 1000) + " s",
            "Rendering    " +
              (focus
                ? "HTML focus"
                : document.querySelector(".rendered")
                  ? "WebGL + HTML"
                  : "HTML fallback"),
            "DOM ready    " +
              Math.round(
                (
                  performance.getEntriesByType(
                    "navigation",
                  )[0] as PerformanceNavigationTiming
                )?.domContentLoadedEventEnd || 0,
              ) +
              " ms",
          ].join("\n"),
        );
        frames = 0;
        start = now;
      }
      id = requestAnimationFrame(loop);
    }
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [focus]);
  return <pre>{metrics}</pre>;
}
function Terminal({ t }: { t: Tools }) {
  const [lines, write] = useState(["VRY shell 21.0 / type help"]),
    [cmd, type] = useState(""),
    [dir, cd] = useState("~");
  const history = useRef<string[]>([]),
    cursor = useRef(0),
    field = useRef<HTMLInputElement>(null);
  useEffect(() => {
    field.current?.scrollIntoView({ block: "nearest" });
  }, [lines]);
  const files: Record<string, string> = {
    "about.txt": bio,
    "contact.txt": SITE.email,
    ".dev/notes": "The radio isn't the only thing listening. Try sonar.",
  };
  for (const c of cases)
    files["projects/" + c.number] = c.title + " — " + c.built;
  const commands: Record<string, string> = {
    whoami: SITE.name,
    about: bio,
    skills: Object.values(groups).flat().join(", "),
    projects: cases.map((c) => c.number + " " + c.title).join("\n"),
    education,
    contact: SITE.email,
    github: SITE.github,
    linkedin: SITE.linkedin,
    date: new Date().toString(),
    neofetch:
      "VRY OS 21.0 / " +
      innerWidth +
      "×" +
      innerHeight +
      " / " +
      Math.floor(performance.now() / 1000) +
      "s",
    sudo: "Nice try, stranger. Alfred holds the keys.",
  };
  const all = [
    ...Object.keys(commands),
    "help",
    "resume",
    "ls",
    "cd",
    "cat",
    "clear",
    "history",
    "exit",
  ];
  const base = dir === "~" ? "" : dir + "/";
  const items = Object.keys(files)
    .filter((f) => f.startsWith(base))
    .map((f) => f.slice(base.length).split("/")[0]);
  function run(command = cmd) {
    const [key, arg = ""] = command.trim().split(/\s+/);
    history.current.push(command);
    cursor.current = history.current.length;
    type("");
    let out = Object.hasOwn(commands, key)
      ? commands[key]
      : "Unknown command. Try help.";
    switch (key) {
      case "help":
        out = all.join("  ");
        break;
      case "ls":
        out = [
          ...new Set(items.filter((i) => arg === "-a" || !i.startsWith("."))),
        ].join("  ");
        break;
      case "cat":
        out = Object.hasOwn(files, base + arg)
          ? files[base + arg]
          : "File not found";
        break;
      case "cd":
        if (["", "..", "~", "/"].includes(arg)) cd("~");
        else if (["projects", ".dev"].includes(arg)) {
          cd(arg);
          if (arg === ".dev") t.egg("Developer directory");
        } else out = "No directory";
        if (out.startsWith("Unknown")) out = "";
        break;
      case "resume":
        t.open("resume");
        out = "Opening PDF";
        break;
      case "clear":
        write([]);
        return;
      case "history":
        out = history.current.join("\n");
        break;
      case "exit":
        t.close();
        return;
      case "sonar":
      case "alfred":
      case "gotham":
      case "iamthenight":
        t.egg(key);
        out =
          (
            {
              sonar: "One echo. Right behind you.",
              alfred: "Tea, sir?",
              gotham: "Rain forecast for the next 365 nights.",
            } as Record<string, string>
          )[key] || "Signal received.";
        break;
    }
    write([...lines, dir + " $ " + command, out]);
  }
  return (
    <div className="terminal" onClick={() => field.current?.focus()}>
      <pre>{lines.join("\n")}</pre>
      {t.mobile && (
        <div className="suggestions">
          {[
            "help",
            "projects",
            "skills",
            "about",
            "contact",
            "history",
            "clear",
          ].map((command) => (
            <button key={command} onClick={() => run(command)}>
              {command}
            </button>
          ))}
        </div>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run();
        }}
      >
        {dir} ${" "}
        <input
          aria-label="Command"
          autoCapitalize="none"
          spellCheck={false}
          autoCorrect="off"
          enterKeyHint="send"
          autoFocus
          autoComplete="off"
          ref={field}
          value={cmd}
          onChange={(e) => type(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Tab" && cmd) {
              const parts = cmd.split(" "),
                last = parts.pop()!,
                match = (parts.length ? items : all).find((x) =>
                  x.startsWith(last),
                );
              if (match && match !== last) {
                e.preventDefault();
                type([...parts, match].join(" "));
              }
            }
            if (["ArrowUp", "ArrowDown"].includes(e.key)) {
              e.preventDefault();
              cursor.current = Math.max(
                0,
                Math.min(
                  history.current.length,
                  cursor.current + (e.key === "ArrowUp" ? -1 : 1),
                ),
              );
              type(history.current[cursor.current] || "");
            }
          }}
        />
      </form>
    </div>
  );
}
