import { Link, useParams } from "react-router-dom";
import { POSTS } from "../data";

export function BlogIndex() {
  return (
    <div className="page">
      <Link className="back" to="/">
        ← Back
      </Link>
      <h1>Field notes</h1>
      <div className="posts" style={{ gridTemplateColumns: "1fr", maxWidth: 720 }}>
        {POSTS.map((post) => (
          <Link className="post-card" to={`/blog/${post.slug}`} key={post.slug}>
            <span className="year">{post.date}</span>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function BlogPost() {
  const { slug } = useParams();
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) {
    return (
      <div className="page">
        <Link className="back" to="/blog">
          ← Writing
        </Link>
        <h1>404</h1>
        <p>That page is in another cave.</p>
      </div>
    );
  }
  return (
    <div className="page">
      <Link className="back" to="/blog">
        ← Writing
      </Link>
      <p className="kicker">{post.date}</p>
      <h1>{post.title}</h1>
      <article>
        {post.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </article>
    </div>
  );
}
