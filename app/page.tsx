import Link from "next/link";

const skills = [
  {
    title: "Programming Languages",
    items: ["Python", "C++", "C", "Java"],
  },
  {
    title: "Machine Learning & AI",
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
    title: "Web Development",
    items: ["Flask", "FastAPI", "HTML", "CSS", "Chrome Extension Development"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS", "GCP", "Azure", "Docker", "CI/CD"],
  },
  {
    title: "Tools & Technologies",
    items: [
      "Git",
      "GitHub",
      "REST APIs",
      "Web Scraping",
      "PDF/Document Processing",
    ],
  },
  {
    title: "Soft Skills",
    items: [
      "Problem Solving",
      "Team Collaboration",
      "Technical Communication",
      "Agile Development",
    ],
  },
];

const projects = [
  {
    name: "Terms & Conditions Analyzer — AI Chrome Extension",
    timeframe: "2024",
    stack: ["Chrome APIs", "FastAPI", "BART", "NLP"],
    problem:
      "Users often accept lengthy digital agreements without understanding key clauses or risks.",
    built:
      "Built a production-ready Chrome extension that extracts and analyzes terms in real time, backed by a FastAPI service with sub-2-second response times.",
    outcome:
      "Delivered structured summaries, risk tagging for data privacy and liability, and sectioned outputs for better readability and awareness.",
    link: "https://github.com/vamshir21/T-C-analyzer",
  },
  {
    name: "NewsCred+ — Fake News Detection & Credibility Scoring",
    timeframe: "2024",
    stack: ["Python", "NLP", "ML", "Flask", "Cloud"],
    problem:
      "News consumers need reliable ways to detect misinformation and assess source credibility.",
    built:
      "Engineered a multi-modal verification system that evaluates articles, performs web scraping, reverse image checks, and sentiment analysis.",
    outcome:
      "Achieved 85%+ accuracy with credibility scoring, cloud deployment for real-time processing, and feedback-based retraining to adapt to new patterns.",
    link: "https://github.com/vamshir21/newscred",
  },
  {
    name: "Smart Study Notes Summarizer",
    timeframe: "2024",
    stack: ["Python", "NLP", "BART", "T5", "Transformers"],
    problem:
      "Students struggle to quickly digest lengthy academic PDFs and lecture notes.",
    built:
      "Created an intelligent summarization tool with robust PDF/DOCX extraction and cleaning to generate concise, structured summaries.",
    outcome:
      "Improved readability by 60% and optimized inference to summarize 50+ page documents in under 10 seconds without sacrificing quality.",
    link: "https://github.com/vamshir21/study-notes-summarizer",
  },
];

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
      {/* HERO SECTION */}
      <section className="lego-card" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <p style={{ color: 'var(--lego-yellow)', fontWeight: 'bold', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>
          AI/ML Engineer • NLP • Production AI
        </p>
        <h1 className="hero-title">
          Vamshi R Yadav
        </h1>
        <p className="hero-subtitle" style={{ margin: '0 auto 2rem auto' }}>
          Motivated AI/ML engineer with hands-on experience building production-ready
          applications using NLP, transformer models, and cloud technologies. I
          specialize in end-to-end solutions that move from research to deployment
          while delivering measurable real-world impact.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/resume" className="lego-button">
            Download Resume
          </Link>
          <Link href="#projects" className="lego-button lego-button-secondary">
            View Projects
          </Link>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        <div className="lego-card">
          <h2 className="section-title">About Me</h2>
          <p style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
            I am pursuing a Bachelor of Engineering in Artificial Intelligence and
            Machine Learning at Mysore University School of Engineering. I enjoy
            designing intelligent systems that automate complex processes, from
            extracting insights out of legal documents to detecting misinformation
            at scale. My focus is on reliability, clarity, and building systems that
            help people make better decisions.
          </p>
          <p style={{ color: 'var(--text-muted)' }}>
            I bring strengths in NLP, transformers, and cloud deployment, and I work
            well in collaborative environments where technical communication and
            problem solving are critical.
          </p>
        </div>
        <div className="lego-card" style={{ backgroundColor: 'var(--bg-dark)' }}>
          <h3 className="section-title" style={{ fontSize: '2rem' }}>Quick Facts</h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
            <li>
              <span style={{ display: 'block', color: 'var(--lego-yellow)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 'bold' }}>
                Location
              </span>
              Mysore, Karnataka, India
            </li>
            <li>
              <span style={{ display: 'block', color: 'var(--lego-yellow)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 'bold' }}>
                Education
              </span>
              B.E. in AI &amp; ML, Expected 2026
            </li>
            <li>
              <span style={{ display: 'block', color: 'var(--lego-yellow)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 'bold' }}>
                CGPA
              </span>
              8.0 / 10.0
            </li>
            <li>
              <span style={{ display: 'block', color: 'var(--lego-yellow)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 'bold' }}>
                Coursework
              </span>
              Machine Learning, Deep Learning, NLP, Data Structures &amp;
              Algorithms, Cloud Computing, Software Engineering
            </li>
          </ul>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="lego-card">
        <div style={{ marginBottom: '2rem' }}>
          <h2 className="section-title">Skills</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            A focused toolkit spanning AI, backend engineering, and cloud deployment.
          </p>
        </div>
        <div className="grid-2">
          {skills.map((skill) => (
            <div key={skill.title} className="lego-card" style={{ boxShadow: 'var(--shadow-lego-sm)', padding: '1.5rem' }}>
              <h3 style={{ color: 'var(--lego-yellow)', fontSize: '1.2rem', marginBottom: '1rem' }}>
                {skill.title}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {skill.items.map((item) => (
                  <span key={item} className="lego-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects">
        <div style={{ marginBottom: '2rem' }}>
          <h2 className="section-title">Projects</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Practical ML systems designed to make complex information more accessible.
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {projects.map((project) => (
            <article key={project.name} className="lego-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.8rem', color: 'var(--text-light)', marginBottom: '0.5rem' }} className="batman-font">
                    {project.name}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontWeight: 'bold' }}>
                    {project.timeframe}
                  </p>
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="lego-button lego-button-secondary"
                  style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}
                >
                  View on GitHub
                </a>
              </div>
              <div className="grid-project-details">
                <div>
                  <h4 style={{ color: 'var(--lego-yellow)', textTransform: 'uppercase', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    Problem
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                    {project.problem}
                  </p>
                </div>
                <div>
                  <h4 style={{ color: 'var(--lego-yellow)', textTransform: 'uppercase', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    Outcome
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                    {project.outcome}
                  </p>
                </div>
                <div>
                  <h4 style={{ color: 'var(--lego-yellow)', textTransform: 'uppercase', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    What I Built
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                    {project.built}
                  </p>
                </div>
                <div>
                  <h4 style={{ color: 'var(--lego-yellow)', textTransform: 'uppercase', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    Tech Stack
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                    {project.stack.map((tech) => (
                      <span key={tech} className="lego-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section id="education" className="lego-card">
        <h2 className="section-title">Education</h2>
        <div style={{ marginTop: '2rem' }}>
          <div className="lego-card" style={{ boxShadow: 'var(--shadow-lego-sm)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h3 className="batman-font" style={{ fontSize: '1.5rem', color: 'var(--text-light)' }}>
                  Mysore University School of Engineering
                </h3>
                <p style={{ color: 'var(--text-muted)' }}>
                  Bachelor of Engineering in Artificial Intelligence and Machine Learning
                </p>
              </div>
              <span style={{ color: 'var(--lego-yellow)', fontWeight: 'bold' }}>
                Expected Graduation: 2026
              </span>
            </div>
            <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>
              <strong style={{ color: 'var(--text-light)' }}>CGPA:</strong> 8.0 / 10.0
            </p>
            <p style={{ marginTop: '0.5rem', color: 'var(--text-muted)' }}>
              <strong style={{ color: 'var(--text-light)' }}>Relevant Coursework:</strong> Machine Learning, Deep Learning, Natural Language
              Processing, Data Structures &amp; Algorithms, Cloud Computing, Software Engineering
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="lego-card" style={{ borderColor: 'var(--lego-yellow)', boxShadow: 'var(--shadow-lego-yellow)' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h2 className="section-title">Contact</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            I&apos;m open to software engineering and ML engineering opportunities.
          </p>
        </div>
        <div className="grid-2">
          <div>
            <p style={{ color: 'var(--lego-yellow)', textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: 'bold' }}>
              Email
            </p>
            <a href="mailto:vamshiryadav@gmail.com" style={{ display: 'block', fontSize: '1.1rem', fontWeight: 'bold', marginTop: '0.5rem' }}>
              vamshiryadav@gmail.com
            </a>
          </div>
          <div>
            <p style={{ color: 'var(--lego-yellow)', textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: 'bold' }}>
              Phone
            </p>
            <p style={{ fontSize: '1.1rem', fontWeight: 'bold', marginTop: '0.5rem' }}>
              +91-8904-169121
            </p>
          </div>
          <div>
            <p style={{ color: 'var(--lego-yellow)', textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: 'bold' }}>
              LinkedIn
            </p>
            <a href="https://linkedin.com/in/Vamshi-Yadav-r" target="_blank" rel="noreferrer" style={{ display: 'block', fontSize: '1.1rem', fontWeight: 'bold', marginTop: '0.5rem' }}>
              linkedin.com/in/Vamshi-Yadav-r
            </a>
          </div>
          <div>
            <p style={{ color: 'var(--lego-yellow)', textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: 'bold' }}>
              GitHub
            </p>
            <a href="https://github.com/vamshir21" target="_blank" rel="noreferrer" style={{ display: 'block', fontSize: '1.1rem', fontWeight: 'bold', marginTop: '0.5rem' }}>
              github.com/vamshir21
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
