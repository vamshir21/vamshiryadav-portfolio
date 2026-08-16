import { Link } from "react-router-dom";
import { SITE } from "../data";

export function ResumePage() {
  return (
    <div className="page resume-page">
      <Link className="back" to="/">
        ← Back
      </Link>
      <h1>Resume</h1>
      <p className="lede">One page. No cape required.</p>
      <div className="row" style={{ marginTop: 28, marginBottom: 28 }}>
        <a className="btn primary" href={SITE.resume} download>
          Download PDF
        </a>
        <a className="btn ghost" href={SITE.resume} target="_blank" rel="noreferrer">
          Open in new tab
        </a>
      </div>
      <div className="resume-frame">
        <iframe title="Vamshi R Yadav resume" src={`${SITE.resume}#view=FitH`} />
      </div>
    </div>
  );
}
