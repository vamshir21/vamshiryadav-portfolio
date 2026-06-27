export default function ResumePage() {
  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <h1 className="hero-title" style={{ fontSize: '4rem' }}>Resume</h1>

      <div>
        <a
          href="/resume/Vamshi_R_Yadav_Resume.pdf"
          download
          className="lego-button"
        >
          Download Resume (PDF)
        </a>
      </div>

      <div className="lego-card" style={{ padding: 0, overflow: 'hidden' }}>
        <iframe
          src="/resume/Vamshi_R_Yadav_Resume.pdf"
          style={{ width: '100%', height: '80vh', border: 'none', display: 'block' }}
        />
      </div>
    </section>
  );
}
