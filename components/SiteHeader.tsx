"use client";

import { useEffect, useState } from "react";
import { portfolio } from "@/data/portfolio";

const items = [
  ["home", "Home"],
  ["work", "Work"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["education", "Background"],
  ["contact", "Contact"],
] as const;

/** Floating bar, as on kakros.id: the section being read is underlined. */
export default function SiteHeader() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = items
      .map(([id]) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    // A thin band across the middle of the screen: the section touching it is
    // the one being read, however tall it is.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));

    // The contact band is short and may never reach the middle of the screen.
    const onScroll = () => {
      const root = document.documentElement;
      if (window.innerHeight + window.scrollY >= root.scrollHeight - 4) setActive("contact");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-header__bar">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          {portfolio.brand}<span>.</span>
        </a>
        <button
          type="button"
          className="menu-button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span /><span />
        </button>
        <nav id="site-nav" className={open ? "nav nav--open" : "nav"} aria-label="Main">
          {items.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
