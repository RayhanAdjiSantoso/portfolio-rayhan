import { useState } from "react";
import { profile } from "../data/portfolio";
import { scrollToId } from "../hooks";
import Icon from "./Icon";

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__glow hero__glow--a" />
        <div className="hero__glow hero__glow--b" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__hello intro-anim" style={{ "--d": "0ms" }}>
            <span className="status-dot" aria-hidden="true" />
            Hi, I'm <strong>{profile.name}</strong>
          </p>

          <h1 id="hero-title" className="hero__title intro-anim" style={{ "--d": "80ms" }}>
            <span>{profile.headline[0]}</span>{" "}
            <span className="text-gradient">{profile.headline[1]}</span>
          </h1>

          <ul className="hero__roles intro-anim" style={{ "--d": "160ms" }} aria-label="Roles">
            {profile.roles.map((r, i) => (
              <li key={r}>
                <span className="mono" aria-hidden="true">0{i + 1}</span>
                {r}
              </li>
            ))}
          </ul>

          <p className="hero__intro intro-anim" style={{ "--d": "240ms" }}>
            {profile.intro}
          </p>

          <div className="hero__ctas intro-anim" style={{ "--d": "320ms" }}>
            <a
              href="#work"
              className="btn btn--primary btn--lg"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("work");
              }}
            >
              Explore My Work <Icon name="arrowRight" size={18} />
            </a>
            <a
              href="#contact"
              className="btn btn--ghost btn--lg"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("contact");
              }}
            >
              Let's Connect
            </a>
          </div>

          <div className="hero__links intro-anim" style={{ "--d": "400ms" }}>
            {profile.cv && (
              <a href={profile.cv} download className="text-link">
                <Icon name="download" size={16} /> Download CV
              </a>
            )}
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-link">
              <Icon name="github" size={16} /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">
              <Icon name="linkedin" size={16} /> LinkedIn
            </a>
            <span className="hero__loc">
              <Icon name="mapPin" size={16} /> {profile.location}
            </span>
          </div>
        </div>

        <div className="hero__visual intro-anim" style={{ "--d": "200ms" }}>
          <div className="portrait">
            <div className="portrait__frame">
              {!imgError ? (
                <img
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  width="734"
                  height="1100"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="portrait__fallback" aria-hidden="true">RA</div>
              )}
            </div>

          </div>
        </div>
      </div>

      <a
        href="#highlights"
        className="hero__scroll"
        aria-label="Scroll to highlights"
        onClick={(e) => {
          e.preventDefault();
          scrollToId("highlights");
        }}
      >
        <Icon name="arrowDown" size={16} />
      </a>
    </section>
  );
}
