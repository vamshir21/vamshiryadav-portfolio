export const SITE = {
  name: "Vamshi R Yadav",
  short: "Vamshi",
  role: "AI/ML Engineer",
  tagline: "NLP · Production AI · End-to-end systems",
  location: "Mysore, Karnataka, India",
  education: "B.E. in AI & ML, Expected 2026",
  school: "Mysore University School of Engineering",
  cgpa: "8.0 / 10.0",
  coursework:
    "Machine Learning, Deep Learning, NLP, Data Structures & Algorithms, Cloud Computing",
  email: "vamshiryadav@gmail.com",
  mailto: "mailto:vamshiryadav@gmail.com",
  gmail:
    "https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=vamshiryadav@gmail.com",
  phone: "+91-8904-169121",
  phoneHref: "tel:+918904169121",
  linkedin: "https://linkedin.com/in/Vamshi-Yadav-r",
  github: "https://github.com/vamshir21",
  resume: "/resume/Vamshi_R_Yadav_Resume.pdf",
};

export const HERO = {
  kicker: "AI/ML Engineer · NLP · Production AI",
  title: "Vamshi R Yadav",
  aside: "You can call me Batman.",
  body: "I design intelligent systems that survive the jump from notebook to production — legal documents, misinformation, long-form notes, the messy stuff. Research is the start. Deployment is the point.",
};

export const ABOUT = {
  p1: "I am pursuing a Bachelor of Engineering in Artificial Intelligence and Machine Learning at Mysore University School of Engineering. I enjoy designing systems that automate hard, high-stakes reading: extracting risk from legal language, scoring the credibility of news, compressing fifty-page notes into something a human can actually use.",
  p2: "The work I care about sits at the intersection of NLP, transformers, and cloud deployment. I like rooms where technical communication is treated as part of the engineering, not a leftover. Reliability first. Clarity second. Then we catch villains.",
};

export const SKILLS = [
  {
    name: "Languages",
    items: ["Python", "C++", "C", "Java"],
  },
  {
    name: "Machine Learning & AI",
    items: [
      "Natural Language Processing",
      "Transformers (BART, T5)",
      "Scikit-learn",
      "TensorFlow",
      "Computer Vision",
      "Sentiment Analysis",
    ],
  },
  {
    name: "Web",
    items: ["FastAPI", "Flask", "HTML", "CSS", "Chrome Extensions"],
  },
  {
    name: "Cloud & DevOps",
    items: ["AWS", "GCP", "Azure", "Docker", "CI/CD"],
  },
  {
    name: "Tools",
    items: ["Git", "GitHub", "REST APIs", "Web Scraping", "PDF / Document Processing"],
  },
  {
    name: "How I work",
    items: [
      "Problem solving",
      "Team collaboration",
      "Technical communication",
      "Agile",
    ],
  },
];

export const PROJECTS = [
  {
    year: "2025",
    title: "BatDesk",
    subtitle: "Personal control plane for an Ubuntu PC",
    problem:
      "A desktop is a cockpit with no dashboard. Brightness, audio, Wi-Fi, power — all buried in different menus, useless from across the room.",
    built: "A tablet-first React console talking to a FastAPI service on the PC: gauges, media, NetworkManager, Bluetooth, and power actions over the LAN.",
    outcome:
      "A 1024×600 touch UI that reads system state and issues Linux commands — monitoring and control as one systems project.",
    stack: ["React", "FastAPI", "Linux", "systemd"],
    href: "https://github.com/vamshir21/batdesk",
  },
  {
    year: "2024",
    title: "Terms & Conditions Analyzer",
    subtitle: "AI Chrome extension",
    problem:
      "People accept thousand-word agreements without seeing the clauses that actually matter — privacy, liability, lock-in.",
    built: "A production Chrome extension that extracts and analyzes terms in real time, backed by a FastAPI service with sub-2-second responses.",
    outcome:
      "Structured summaries, risk tags for data privacy and liability, and sectioned output you can actually read.",
    stack: ["Chrome APIs", "FastAPI", "BART", "NLP"],
    href: "https://github.com/vamshir21/T-C-analyzer",
  },
  {
    year: "2024",
    title: "NewsCred+",
    subtitle: "Fake news detection & credibility scoring",
    problem:
      "Readers need a way to interrogate a story — not a vibe check, a score they can inspect.",
    built: "A multi-modal verification system: article analysis, web scraping, reverse image checks, and sentiment, served through Flask in the cloud.",
    outcome:
      "85%+ accuracy with credibility scoring, real-time processing, and feedback-based retraining as patterns shift.",
    stack: ["Python", "NLP", "ML", "Flask", "Cloud"],
    href: "https://github.com/vamshir21/newscred",
  },
  {
    year: "2024",
    title: "Smart Study Notes Summarizer",
    subtitle: "Long documents, short signal",
    problem:
      "Students drown in academic PDFs and lecture notes. The information is there. The time is not.",
    built: "Robust PDF/DOCX extraction and cleaning, then BART/T5 summarization into structured notes.",
    outcome:
      "Readable output with ~60% better scanability; 50+ page documents summarized in under 10 seconds.",
    stack: ["Python", "NLP", "BART", "T5", "Transformers"],
    href: "https://github.com/vamshir21/study-notes-summarizer",
  },
  {
    year: "2024",
    title: "Chilli Disease Detection",
    subtitle: "Vision for the field",
    problem:
      "Farmers rarely get an immediate, accurate read on chilli plant disease — delay becomes crop loss.",
    built: "A Flask app where a photo becomes a prediction plus treatment guidance, using classical CV and ML.",
    outcome:
      "Real-time inference in the browser, with preventive measures attached to each class.",
    stack: ["Python", "Flask", "OpenCV", "Scikit-learn"],
    href: "https://github.com/vamshir21",
  },
];

export const POSTS = [
  {
    slug: "from-tier-3-to-real-world-ai",
    title: "From a tier-3 college to real-world AI engineering",
    date: "2025",
    excerpt:
      "The map is not the campus. Here is how I treat projects as the actual curriculum — and what I refuse to wait for permission to learn.",
    body: [
      "I study AI and ML at Mysore University School of Engineering. That sentence tells you where I sit. It does not tell you how I work.",
      "The gap between a tier-3 classroom and a production model is not talent. It is reps: shipping something that has users, latency, failure modes, and a README that is not a lie. Terms and conditions that nobody reads. News that might be fake. Notes that are fifty pages too long. Those are not assignments. They are the job.",
      "I do not wait for a perfect lab. I pick a painful reading problem, put a model behind an API, and make the round trip fast enough that a person would actually use it. Transformers are the easy part. The hard part is the last mile: extraction, cleaning, deployment, the two-second budget.",
      "If you are hiring from places that are not already famous, look at the systems. The signal is in what someone built when nobody was grading it.",
    ],
  },
  {
    slug: "backend-for-aiml",
    title: "Learning backend engineering as an AIML student",
    date: "2025",
    excerpt:
      "A model that cannot be called is a demo. FastAPI, Chrome, Linux, and why I treat the server as part of the model.",
    body: [
      "AIML coursework loves the notebook. Industry loves the request. Those are different sports.",
      "Every serious project I have shipped has a backend: FastAPI in front of a summarizer, Flask in front of a classifier, a Linux service that actually talks to PulseAudio and NetworkManager. The model is a function. The product is everything around the function — auth, timeouts, file parsing, GPU presence, the ugly path where PDF extraction fails.",
      "Learning backend as an AIML student is not a detour. It is how you find out whether your accuracy number survives contact with a real document, a real network, a real tablet on the other side of the room.",
      "I want roles where that full loop is the expectation. Train, serve, observe, iterate. Not slide decks of architectures that never left Colab.",
    ],
  },
  {
    slug: "first-tech-role",
    title: "What I am looking for in my first tech role",
    date: "2025",
    excerpt:
      "Software or ML engineering — as long as the work is real systems, clear communication, and problems that matter when they are wrong.",
    body: [
      "I am looking for software engineering and ML engineering roles where NLP is a tool, not a costume. I want to sit close to production: APIs, evaluation, the boring reliability work that makes a model worth trusting.",
      "The problems I already chase are high-stakes reading. Legal text. News credibility. Long documents. Plant disease from a photo. If the system is wrong, a person pays. That is the kind of pressure I want to train under.",
      "I work well in collaborative rooms. I will argue for clarity in the output as hard as I argue for a better F1. I do not need a cape. I need a backlog, a pipeline, and a team that ships.",
      "If that sounds like your team — light the signal. I will show up.",
    ],
  },
];
