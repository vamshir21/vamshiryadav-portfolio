import Link from "next/link";

export default function BlogIndex() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <h1 className="hero-title" style={{ fontSize: '4rem' }}>Blog</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <article className="lego-card" style={{ padding: '1.5rem' }}>
          <h2 className="batman-font" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
            <Link href="/blog/from-tier-3-to-real-world-ai" style={{ color: 'var(--text-light)' }}>
              From a Tier-3 College to Real-World AI Engineering
            </Link>
          </h2>
          <Link href="/blog/from-tier-3-to-real-world-ai" className="lego-button lego-button-secondary" style={{ fontSize: '0.9rem', padding: '0.4rem 0.8rem', marginTop: '1rem', display: 'inline-block' }}>
            Read More
          </Link>
        </article>

        <article className="lego-card" style={{ padding: '1.5rem' }}>
          <h2 className="batman-font" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
            <Link href="/blog/backend-for-aiml" style={{ color: 'var(--text-light)' }}>
              Learning Backend Engineering as an AIML Student
            </Link>
          </h2>
          <Link href="/blog/backend-for-aiml" className="lego-button lego-button-secondary" style={{ fontSize: '0.9rem', padding: '0.4rem 0.8rem', marginTop: '1rem', display: 'inline-block' }}>
            Read More
          </Link>
        </article>

        <article className="lego-card" style={{ padding: '1.5rem' }}>
          <h2 className="batman-font" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
            <Link href="/blog/first-tech-role" style={{ color: 'var(--text-light)' }}>
              What I&apos;m Looking for in My First Tech Role
            </Link>
          </h2>
          <Link href="/blog/first-tech-role" className="lego-button lego-button-secondary" style={{ fontSize: '0.9rem', padding: '0.4rem 0.8rem', marginTop: '1rem', display: 'inline-block' }}>
            Read More
          </Link>
        </article>
      </div>
    </div>
  );
}
