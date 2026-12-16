import { useEffect, useState } from "react";
import { navLinks, profile } from "../data/portfolio";
import { scrollToId } from "../hooks";
import Icon from "./Icon";

export default function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 960 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
    history.replaceState(null, "", id === "home" ? window.location.pathname : `#${id}`);
  };

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""} ${open ? "nav--open" : ""}`}>
      <div className="nav__inner container">
        <a href="#home" className="nav__brand" onClick={(e) => go(e, "home")} aria-label="Rayhan Adji Santoso — back to top">
          <span className="nav__mark" aria-hidden="true">RA</span>
          <span className="nav__name">
            Rayhan Adji Santoso
            <span className="nav__role">Data · BI · Full-Stack</span>
          </span>
        </a>

        <nav aria-label="Primary">
          <ul className="nav__links">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => go(e, l.id)}
                  className={active === l.id ? "is-active" : ""}
                  aria-current={active === l.id ? "true" : undefined}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav__actions">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub profile">
            <Icon name="github" size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn profile">
            <Icon name="linkedin" size={18} />
          </a>
          <a href="#contact" onClick={(e) => go(e, "contact")} className="btn btn--primary btn--sm nav__cta">
            Let's Connect
          </a>
          <button
            type="button"
            className="icon-btn nav__toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? "close" : "menu"} size={20} />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <ul>
          {navLinks.map((l, i) => (
            <li key={l.id} style={{ "--i": i }}>
              <a href={`#${l.id}`} onClick={(e) => go(e, l.id)} className={active === l.id ? "is-active" : ""}>
                <span className="mono">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mobile-menu__foot">
          <a href={`mailto:${profile.email}`} className="btn btn--primary">
            <Icon name="mail" size={18} /> {profile.email}
          </a>
          <div className="mobile-menu__social">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub profile">
              <Icon name="github" size={18} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn profile">
              <Icon name="linkedin" size={18} />
            </a>
            <a href={profile.instagram} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="Instagram profile">
              <Icon name="instagram" size={18} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
