import { useEffect } from "react";
import { SITE } from "../data";
import { openMail } from "../components/ContactLink";

export function ContactRedirect() {
  useEffect(() => {
    openMail();
  }, []);

  return (
    <div className="page">
      <p className="kicker">Contact</p>
      <h1>Opening mail</h1>
      <p className="lede">
        If nothing happens, write directly to{" "}
        <a href={SITE.gmail} target="_blank" rel="noreferrer">
          {SITE.email}
        </a>
        .
      </p>
    </div>
  );
}
