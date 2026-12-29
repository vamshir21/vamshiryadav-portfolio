import { SITE, PROJECTS, SKILLS } from "./data";
export const names = {
  identity: "Identity",
  cases: "Projects",
  skills: "Arsenal.exe",
  resume: "Resume",
  terminal: "Terminal",
  blog: "Field Notes",
  lab: "Laboratory",
  contact: "Contact",
  monitor: "System Monitor",
  settings: "Settings",
  bin: "Recycle Bin",
  secret: "DO_NOT_OPEN.txt",
  notes: "Schematic.txt",
  log: "Discovery Log",
  start: "Start Here",
};
export type Id = keyof typeof names;
export const ids = Object.keys(names) as Id[];
export const groups: Record<string, string[]> = {
  "Programming languages": [...SKILLS[0].items, "JavaScript", "TypeScript"],
  "Backend engineering": [
    "FastAPI",
    "Flask",
    "Node.js",
    "Express",
    "REST APIs",
  ],
  "Frontend development": ["React", "Vite", "HTML", "CSS", "Chrome APIs"],
  "AI & Machine Learning": [
    "NLP",
    "Transformers",
    "BART",
    "T5",
    "PyTorch",
    "OpenCV",
    "Scikit-learn",
    "TensorFlow",
    "Sentiment Analysis",
  ],
  Databases: ["SQLite", "SQLAlchemy", "MySQL"],
  "Cloud & DevOps": [...SKILLS[3].items, "Linux", "systemd"],
  "Development tools": ["Git", "GitHub", "Web Scraping", "PDF", "VLC"],
};
const [desk, terms, news, study, leaf] = PROJECTS;
export const cases = [
  {
    title: "CineTrack",
    subtitle: "Local-first media library",
    repo: "CineTrack",
    stack: ["React", "TypeScript", "FastAPI", "SQLite", "VLC"],
    problem:
      "Watching a local collection on several devices means keeping track of files and where playback stopped.",
    built:
      "A React library talks to FastAPI on the local network. SQLite keeps watch history and playback progress alongside the catalogue.",
    decision:
      "Keeping the library on the LAN lets devices share a collection without uploading the video files.",
    image: "/library.jpg",
  },
  {
    ...desk,
    repo: "batdesk",
    stack: [...desk.stack, "Python"],
    decision:
      "A tablet-sized surface groups system controls around live gauges so the host can be operated away from its keyboard.",
  },
  {
    title: "LeanBoard",
    subtitle: "Kanban with explicit state transitions",
    repo: "project-tracker",
    stack: ["React", "Python", "Flask", "SQLAlchemy", "SQLite"],
    problem:
      "Generated tasks are useful only if they fit the workflow of the team.",
    built:
      "A React board sends tasks to Flask, with SQLAlchemy mapping records into SQLite. AI assists with drafting and refining tasks.",
    decision:
      "A finite state machine governs transitions independently of the text generation step.",
    image: "/board.png",
  },
  {
    ...leaf,
    title: "Chilli Leaf Disease Detection",
    repo: "chilli-powdery-mildew_2.0",
    subtitle: "Powdery mildew severity assessment",
    stack: ["Python", "PyTorch", "OpenCV"],
    built:
      "The second iteration isolates the leaf, segments mildew and estimates the affected fraction of the leaf area.",
    decision:
      "Separating leaf and mildew masks makes it possible to inspect errors from field backgrounds before grading severity.",
    outcome: "A reproducible single-image inference pipeline.",
  },
  {
    ...terms,
    repo: "T-C-analyzer",
    stack: [...terms.stack, "Python", "Transformers"],
    decision:
      "The extension captures terms in context while the API handles the heavier summarisation work.",
  },
  {
    title: "Insurance Document Parser",
    repo: "insurance_parser",
    subtitle: "Motor and health policy extraction",
    stack: ["Python", "PDF", "JSON"],
    problem:
      "Text extracted from insurance PDFs contains irregular spacing and inconsistent financial fields.",
    built:
      "A Python pipeline normalises the input, applies policy-specific rules and validates the extracted fields against a schema.",
    decision: "Explicit rules keep each output field traceable to policy text.",
    outcome: "Structured JSON for motor and health policies.",
  },
  {
    title: "Invoice QC Service",
    repo: "",
    subtitle: "Quality control for German invoices",
    stack: ["Python", "FastAPI", "PDF"],
    problem:
      "An invoice can contain every mandatory field and still have inconsistent totals.",
    built:
      "A FastAPI service extracts fields from German invoice PDFs and checks mandatory values, calculations and business rules.",
    decision:
      "Separate extraction from validation so a missing field and a calculation error can be identified independently.",
  },
  {
    title: "Currency Exchange API",
    repo: "currency-api",
    subtitle: "USD to ARS quote aggregation",
    stack: ["JavaScript", "Node.js", "Express", "MySQL"],
    problem:
      "Buy and sell prices differ across providers and change throughout the day.",
    built:
      "A background job collects quotes every minute. Express endpoints read MySQL records to report quotes, averages and percentage slippage.",
    decision:
      "Scheduled ingestion keeps upstream requests off the path of each API read.",
  },
  {
    ...news,
    repo: "newscred",
    stack: [...news.stack, "Web Scraping", "Sentiment Analysis"],
    decision:
      "Pair text signals with reverse image checks to examine claims and their visual context separately.",
  },
  {
    ...study,
    repo: "Smart-Study-Notes-Summarizer",
    stack: [...study.stack, "PDF"],
    decision:
      "Clean extracted document text before summarisation to limit the influence of formatting noise.",
  },
].map((c, i) => ({
  ...c,
  number: String(i + 1).padStart(3, "0"),
  url: c.repo ? SITE.github + "/" + c.repo : SITE.github + "/vamshir21#readme",
  path: "/projects/" + (c.repo || "invoice-qc").toLowerCase(),
}));
export const bio =
  "Software Engineer specialising in Backend Engineering and AI/ML. Mysuru, Karnataka, India.";
export const education =
  "Artificial Intelligence & Machine Learning graduate · " + SITE.school;
