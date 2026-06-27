"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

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
  {
    name: "Chilli Disease Detection & Recommendation System",
    timeframe: "2024",
    stack: ["Python", "Flask", "Machine Learning", "OpenCV", "Scikit-learn"],
    problem:
      "Farmers lack immediate, accurate identification of chilli plant diseases, leading to crop loss.",
    built:
      "Built a Flask-based ML application where farmers upload plant images to receive instant predictions and treatment recommendations.",
    outcome:
      "Enabled real-time inference via an interactive web interface, providing automated disease prediction and actionable preventive measures.",
    link: "#",
  },
];

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    // 3 second Bat-Signal loading screen
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Track scroll for the Batarang
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        }
      });
    }, { threshold: 0.1 });

    const hiddenElements = document.querySelectorAll('.animate-slide-up, .animate-zoom-in, .animate-spin');
    hiddenElements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      hiddenElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      {/* 3 SECOND LOADING SCREEN */}
      <div style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#000',
        zIndex: 99999,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        transition: 'opacity 0.8s ease-out, visibility 0.8s ease-out',
        opacity: loading ? 1 : 0,
        visibility: loading ? 'visible' : 'hidden',
      }}>
        <img src="/classic_logo.jpg" alt="Batman Logo Loading" style={{ 
          width: '250px',
          borderRadius: '50%',
          filter: 'drop-shadow(0px 0px 20px rgba(255, 215, 0, 0.8))',
          animation: 'bat-zoom-in 2s infinite alternate ease-in-out'
        }} />
        <p className="batman-font" style={{ marginTop: '2rem', color: 'var(--lego-yellow)', fontSize: '2rem', letterSpacing: '0.2em' }}>
          LIGHTING THE SIGNAL...
        </p>
      </div>

      {/* SCROLLING BATARANG */}
      <div className="batarang-container" style={{
        position: 'fixed',
        right: '2rem',
        top: '20vh',
        zIndex: 9000,
        pointerEvents: 'none',
        transform: `translateY(${scrollY * 0.8}px) rotate(${scrollY * 0.5}deg)`,
        transition: 'transform 0.1s linear',
        opacity: loading ? 0 : 1,
      }}>
        <img src="/classic_logo.jpg" alt="Scrolling Batman Logo" style={{ 
          width: '80px',
          borderRadius: '50%',
          filter: 'drop-shadow(3px 3px 0px #000)' 
        }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem', overflowX: 'hidden' }}>
      
      {/* HERO SECTION */}
      <section className="lego-card animate-zoom-in" style={{ padding: '4rem 2rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-50px', right: '-50px', opacity: 0.1, zIndex: 0, transform: 'rotate(15deg)' }}>
          <Image src="/batman_hero.png" alt="Batman Background" width={400} height={400} />
        </div>
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Image src="/batman_hero.png" alt="Batman Hero Profile" width={150} height={150} style={{ borderRadius: '50%', border: '4px solid var(--lego-yellow)', boxShadow: 'var(--shadow-lego)', marginBottom: '2rem' }} />
          <p style={{ color: 'var(--lego-yellow)', fontWeight: 'bold', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>
            AI/ML Engineer • NLP • Production AI
          </p>
          <h1 className="hero-title animate-spin glitch" data-text="Vamshi R Yadav" style={{ display: 'inline-block' }}>
            Vamshi R Yadav <span style={{ fontSize: '2rem', display: 'block', color: 'var(--text-muted)' }}>(But you can call me Batman)</span>
          </h1>
          <p className="hero-subtitle" style={{ margin: '0 auto 2rem auto' }}>
            Motivated AI/ML engineer by day, crime-fighting vigilante by night (metaphorically). 
            I specialize in end-to-end solutions that move from research to deployment. 
            I don't do 'losing'. I do 'winning'. Because I'm Batman.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/resume" className="lego-button">
              Download Resume (Or Bat-Files)
            </Link>
            <Link href="#projects" className="lego-button lego-button-secondary">
              View Bat-Gadgets
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        <div className="lego-card animate-slide-up">
          <h2 className="section-title glitch" data-text="About My Secret Identity">About My Secret Identity</h2>
          <p style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
            I am pursuing a Bachelor of Engineering in Artificial Intelligence and
            Machine Learning at Mysore University School of Engineering. I enjoy
            designing intelligent systems that automate complex processes, from
            extracting insights out of legal documents to detecting misinformation
            at scale. My focus is on reliability, clarity, and building systems that
            help people make better decisions (and catch villains).
          </p>
          <p style={{ color: 'var(--text-muted)' }}>
            I bring strengths in NLP, transformers, and cloud deployment, and I work
            well in collaborative environments where technical communication and
            problem solving are critical. Also, did I mention my 9-pack?
          </p>
        </div>
        <div className="lego-card animate-slide-up" style={{ backgroundColor: 'var(--bg-dark)', animationDelay: '0.2s' }}>
          <h3 className="section-title" style={{ fontSize: '2rem' }}>Bat-Computer Specs</h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
            <li>
              <span style={{ display: 'block', color: 'var(--lego-yellow)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 'bold' }}>
                Batcave Location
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
              Machine Learning, Deep Learning, NLP, Data Structures &amp; Algorithms, Cloud Computing... (You get it, I'm smart)
            </li>
          </ul>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="lego-card animate-zoom-in">
        <div style={{ marginBottom: '2rem' }}>
          <h2 className="section-title glitch" data-text="Utility Belt Skills">Utility Belt Skills</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            A focused toolkit spanning AI, backend engineering, and cloud deployment. 
            Never leave the Batcave without them.
          </p>
        </div>
        <div className="grid-2">
          {skills.map((skill, index) => (
            <div key={skill.title} className="lego-card animate-slide-up" style={{ boxShadow: 'var(--shadow-lego-sm)', padding: '1.5rem', animationDelay: `${index * 0.1}s` }}>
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
          <h2 className="section-title animate-slide-up glitch" data-text="Projects *First try!*">Projects <span style={{ fontSize: '1.2rem', color: 'var(--lego-yellow)', textTransform: 'none', letterSpacing: 'normal' }}>*First try!*</span></h2>
          <p className="animate-slide-up" style={{ color: 'var(--text-muted)' }}>
            Practical ML systems designed to make complex information more accessible. 
            (Or as I call them, Bat-Gadgets for the web).
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {projects.map((project, index) => (
            <article key={project.name} className="lego-card animate-slide-up" style={{ animationDelay: `${index * 0.15}s` }}>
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
                    Problem (The Joker)
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                    {project.problem}
                  </p>
                </div>
                <div>
                  <h4 style={{ color: 'var(--lego-yellow)', textTransform: 'uppercase', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    Outcome (Justice)
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                    {project.outcome}
                  </p>
                </div>
                <div>
                  <h4 style={{ color: 'var(--lego-yellow)', textTransform: 'uppercase', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    What I Built (The Gadget)
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                    {project.built}
                  </p>
                </div>
                <div>
                  <h4 style={{ color: 'var(--lego-yellow)', textTransform: 'uppercase', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    Tech Stack (Wayne Tech)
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

      {/* CONTACT SECTION */}
      <section id="contact" className="lego-card animate-zoom-in" style={{ borderColor: 'var(--lego-yellow)', boxShadow: 'var(--shadow-lego-yellow)' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h2 className="section-title">Contact The Bat</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            I&apos;m open to software engineering and ML engineering opportunities. Just light the signal.
          </p>
        </div>
        <div className="grid-2">
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <p style={{ color: 'var(--lego-yellow)', textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: 'bold' }}>
              Bat-Email
            </p>
            <a href="mailto:vamshiryadav@gmail.com" style={{ display: 'block', fontSize: '1.1rem', fontWeight: 'bold', marginTop: '0.5rem' }}>
              vamshiryadav@gmail.com
            </a>
          </div>
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <p style={{ color: 'var(--lego-yellow)', textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: 'bold' }}>
              Bat-Phone
            </p>
            <p style={{ fontSize: '1.1rem', fontWeight: 'bold', marginTop: '0.5rem' }}>
              +91-8904-169121
            </p>
          </div>
          <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <p style={{ color: 'var(--lego-yellow)', textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: 'bold' }}>
              LinkedIn
            </p>
            <a href="https://linkedin.com/in/Vamshi-Yadav-r" target="_blank" rel="noreferrer" style={{ display: 'block', fontSize: '1.1rem', fontWeight: 'bold', marginTop: '0.5rem' }}>
              linkedin.com/in/Vamshi-Yadav-r
            </a>
          </div>
          <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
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
    </>
  );
}
