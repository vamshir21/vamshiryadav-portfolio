import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ContactLink } from "./ContactLink";

const links = [
  ["/", "Home"],
  ["/#about", "About"],
  ["/#skills", "Skills"],
  ["/#projects", "Work"],
  ["/#writing", "Writing"],
  ["/resume", "Resume"],
];

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className="nav">
        <Link className="brand" to="/">
          Vamshi R Yadav
        </Link>
        <nav className="nav-links">
          {links.map(([to, label]) => (
            <a key={label} href={to}>
              {label}
            </a>
          ))}
          <ContactLink>Contact</ContactLink>
        </nav>
        <ContactLink className="nav-cta">Light the signal</ContactLink>
        <button className="burger" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          {open ? "Close" : "Menu"}
        </button>
      </header>
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        {links.map(([to, label]) => (
          <a key={label} href={to} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <ContactLink onClick={() => setOpen(false)}>Contact</ContactLink>
      </div>
    </>
  );
}
