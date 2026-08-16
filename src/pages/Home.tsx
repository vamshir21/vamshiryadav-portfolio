import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ABOUT, HERO, POSTS, PROJECTS, SITE, SKILLS } from "../data";
import { ContactLink } from "../components/ContactLink";
import { useSignal } from "../signal";

const fade = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function HomePage() {
  const { setIntensity } = useSignal();

  return (
    <div className="content">
      <section className="hero">
        <motion.div className="hero-copy" initial="hidden" animate="show" variants={fade}>
          <p className="kicker">{HERO.kicker}</p>
          <h1>
            {SITE.name.split(" ").slice(0, 2).join(" ")}
            <br />
            {SITE.name.split(" ").slice(2).join(" ")}
          </h1>
          <p className="aside">{HERO.aside}</p>
          <p className="hero-body">{HERO.body}</p>
          <div className="row">
            <Link className="btn primary" to="/resume">
              View resume
            </Link>
            <a className="btn ghost" href="#projects">
              View the work
            </a>
            <ContactLink className="btn ghost">Contact</ContactLink>
          </div>
        </motion.div>
      </section>

      <section className="section" id="about">
        <div className="section-head">
          <span className="index">01 — About</span>
          <div>
            <h2>The identity</h2>
            <p className="lede">Engineer by daylight. Night shift is metaphorical.</p>
          </div>
        </div>
        <div className="about-grid">
          <div>
            <p>{ABOUT.p1}</p>
            <p>{ABOUT.p2}</p>
          </div>
          <dl className="specs">
            <div className="spec">
              <dt>Location</dt>
              <dd>{SITE.location}</dd>
            </div>
            <div className="spec">
              <dt>Education</dt>
              <dd>
                {SITE.education}
                <br />
                {SITE.school}
              </dd>
            </div>
            <div className="spec">
              <dt>CGPA</dt>
              <dd>{SITE.cgpa}</dd>
            </div>
            <div className="spec">
              <dt>Coursework</dt>
              <dd>{SITE.coursework}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-head">
          <span className="index">02 — Toolkit</span>
          <div>
            <h2>Utility belt</h2>
            <p className="lede">
              A focused stack across models, APIs, and the cloud they live on.
            </p>
          </div>
        </div>
        <div className="skills">
          {SKILLS.map((g) => (
            <article className="skill-card" key={g.name}>
              <h3>{g.name}</h3>
              <div className="chips">
                {g.items.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-head">
          <span className="index">03 — Work</span>
          <div>
            <h2>Systems, not slides</h2>
            <p className="lede">
              Production-shaped ML: extract, score, summarize, control. Built to be called over
              HTTP.
            </p>
          </div>
        </div>
        <div className="projects">
          {PROJECTS.map((p) => (
            <a className="project" key={p.title} href={p.href} target="_blank" rel="noreferrer">
              <span className="year">{p.year}</span>
              <div>
                <h3>{p.title}</h3>
                <p className="sub">{p.subtitle}</p>
              </div>
              <div className="meta">
                <p>
                  <strong>Problem</strong>
                  {p.problem}
                </p>
                <p>
                  <strong>Built</strong>
                  {p.built}
                </p>
                <p>
                  <strong>Outcome</strong>
                  {p.outcome}
                </p>
                <div className="chips">
                  {p.stack.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <span className="year">GitHub →</span>
            </a>
          ))}
        </div>
      </section>

      <section className="section" id="writing">
        <div className="section-head">
          <span className="index">04 — Writing</span>
          <div>
            <h2>Field notes</h2>
            <p className="lede">How I think about school, backends, and the first role.</p>
          </div>
        </div>
        <div className="posts">
          {POSTS.map((post) => (
            <Link className="post-card" to={`/blog/${post.slug}`} key={post.slug}>
              <span className="year">{post.date}</span>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>

      <section
        className="section contact"
        id="contact"
        onMouseEnter={() => setIntensity(1.65)}
        onMouseLeave={() => setIntensity(1)}
      >
        <p className="kicker">05 — Contact</p>
        <h2>
          Light the
          <br />
          signal.
        </h2>
        <p className="lede">
          Open to software engineering and ML engineering. If the work is real systems, I want in.
        </p>
        <div className="contact-links">
          <ContactLink>
            <span>Email</span>
            {SITE.email}
          </ContactLink>
          <a href={SITE.phoneHref}>
            <span>Phone</span>
            {SITE.phone}
          </a>
          <a href={SITE.linkedin} target="_blank" rel="noreferrer">
            <span>LinkedIn</span>
            linkedin.com/in/Vamshi-Yadav-r
          </a>
          <a href={SITE.github} target="_blank" rel="noreferrer">
            <span>GitHub</span>
            github.com/vamshir21
          </a>
        </div>
      </section>

      <footer>
        <p>© 2025 VAMSHI R YADAV. ALL RIGHTS RESERVED (AND BY RIGHTS, I MEAN BAT-RIGHTS)</p>
      </footer>
    </div>
  );
}
