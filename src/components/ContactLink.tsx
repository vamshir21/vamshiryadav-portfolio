import type { ReactNode } from "react";
import { SITE } from "../data";

export function openMail() {
  window.location.assign(SITE.gmail);
}

export function ContactLink({
  className,
  children,
  onClick,
}: {
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <a
      className={className}
      href={SITE.gmail}
      target="_blank"
      rel="noreferrer"
      onClick={onClick}
    >
      {children}
    </a>
  );
}
