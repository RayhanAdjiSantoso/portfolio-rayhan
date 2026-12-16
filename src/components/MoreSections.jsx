import { about, certifications, experience, languages, navLinks, profile, toolkit } from "../data/portfolio";
import { scrollToId } from "../hooks";
import Icon from "./Icon";
import { SectionHeader } from "./Sections";

// ─── EXPERIENCE ──────────────────────────────────────────────────────────────
export function Experience() {
  return (
    <section id="experience" className="section section--alt" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeader
          index="04"
          eyebrow="Experience"
          id="experience-title"
          title="Where I've shipped real systems."
          lead="From internships to building production platforms, every role has combined data work with hands-on engineering."
        />
        <ol className="timeline">
          {experience.map((exp) => (
            <li key={exp.company} className={`tl-item ${exp.current ? "tl-item--current" : ""} reveal`}>
              <div className="tl-item__marker" aria-hidden="true" />
              <div className="tl-item__when">
                <span className="mono"><Icon name="calendar" size={14} /> {exp.period}</span>
                <span className="mono muted"><Icon name="mapPin" size={14} /> {exp.location}</span>
                {exp.current && <span className="pill pill--good"><span className="status-dot" aria-hidden="true" /> Current role</span>}
              </div>
              <article className="tl-card">
                <header>
                  <h3 className="tl-card__title">{exp.title}</h3>
                  <p className="tl-card__company">{exp.company}</p>
                </header>
                {exp.summary && <p className="tl-card__summary">{exp.summary}</p>}
                {exp.metrics && (
                  <ul className="tl-card__metrics">
                    {exp.metrics.map((m) => (
                      <li key={m.label}>
                        <strong>{m.value}</strong>
                        <span>{m.label}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <ul className="check-list">
                  {exp.achievements.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
                {exp.tech.length > 0 && (
                  <div className="tags tags--sm">
                    {exp.tech.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ─── TOOLKIT ─────────────────────────────────────────────────────────────────
export function Toolkit() {
  return (
    <section id="toolkit" className="section" aria-labelledby="toolkit-title">
      <div className="container">
        <SectionHeader
          index="05"
          eyebrow="Technical Toolkit"
          id="toolkit-title"
          title="The stack behind the work."
          lead="Technologies I have used in the projects and roles above, grouped by what they're for."
        />
        <div className="toolkit-grid">
          {toolkit.map((g, i) => (
            <div key={g.group} className="tool-group card reveal" style={{ "--delay": `${(i % 3) * 70}ms` }}>
              <div className="tool-group__head">
                <span className="tool-group__icon"><Icon name={g.icon} size={18} /></span>
                <h3>{g.group}</h3>
                <span className="mono muted">{String(g.items.length).padStart(2, "0")}</span>
              </div>
              <ul className="tags">
                {g.items.map((it) => (
                  <li key={it} className="tag tag--lg">{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CERTIFICATIONS & EDUCATION ──────────────────────────────────────────────
export function Credentials() {
  const edu = about.education;
  return (
    <section id="credentials" className="section section--alt" aria-labelledby="credentials-title">
      <div className="container">
        <SectionHeader
          index="06"
          eyebrow="Certifications & Education"
          id="credentials-title"
          title="Foundations and continuous learning."
        />
        <div className="credentials">
          <div className="credentials__side">
            <article className="edu-card card reveal">
              <span className="edu-card__icon"><Icon name="graduation" size={24} /></span>
              <p className="card__label mono">Education</p>
              <h3>{edu.school}</h3>
              <p className="edu-card__field">{edu.field}</p>
              <dl className="edu-card__facts">
                <div><dt className="mono">Status</dt><dd>{edu.status}</dd></div>
                <div><dt className="mono">GPA</dt><dd>{edu.gpa}</dd></div>
                <div><dt className="mono">Location</dt><dd>{edu.location}</dd></div>
              </dl>
            </article>

            <article className="lang-card card reveal">
              <p className="card__label mono"><Icon name="globe" size={14} /> Languages</p>
              <ul>
                {languages.map((l) => (
                  <li key={l.name}>
                    <strong>{l.name}</strong>
                    <span className="mono">{l.detail}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <ul className="cert-grid">
            {certifications.map((c, i) => {
              const inner = (
                <>
                  <span className="cert__icon"><Icon name="award" size={20} /></span>
                  <div>
                    <p className="cert__cat mono">{c.category}</p>
                    <h3 className="cert__name">{c.name}</h3>
                    {c.issuer && <p className="cert__issuer">{c.issuer}</p>}
                  </div>
                  {c.url && <Icon name="arrowUpRight" size={16} className="cert__arrow" />}
                </>
              );
              return (
                <li key={c.name} className="reveal" style={{ "--delay": `${(i % 2) * 70}ms` }}>
                  {c.url ? (
                    <a className="cert card" href={c.url} target="_blank" rel="noopener noreferrer">{inner}</a>
                  ) : (
                    <div className="cert card">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────
export function Contact() {
  const channels = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: "mail", external: false },
    { label: "LinkedIn", value: "Rayhan Adji Santoso", href: profile.linkedin, icon: "linkedin", external: true },
    { label: "GitHub", value: "RayhanAdjiSantoso", href: profile.github, icon: "github", external: true },
    { label: "WhatsApp", value: profile.phone, href: profile.whatsapp, icon: "phone", external: true },
    { label: "Instagram", value: "@rayhanadjii", href: profile.instagram, icon: "instagram", external: true },
  ];
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__panel reveal">
          <div className="contact__glow" aria-hidden="true" />
          <div className="contact__copy">
            <p className="eyebrow">
              <span className="mono">07</span>
              <span className="eyebrow__line" aria-hidden="true" />
              Let's Work Together
            </p>
            <h2 id="contact-title" className="contact__title">
              Have a data challenge or a <span className="text-gradient">technology idea?</span>
            </h2>
            <p className="contact__lead">
              Let's turn your business challenges into data-driven insights and practical technology solutions. I'm open to
              full-time roles, project collaborations and conversations about data and web development.
            </p>
            <div className="contact__ctas">
              <a href={`mailto:${profile.email}`} className="btn btn--primary btn--lg">
                <Icon name="mail" size={18} /> Send me an email
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--lg">
                <Icon name="linkedin" size={18} /> Connect on LinkedIn
              </a>
            </div>
          </div>

          <ul className="contact__channels">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  className="channel"
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <span className="channel__icon"><Icon name={c.icon} size={18} /></span>
                  <span className="channel__text">
                    <span className="mono">{c.label}</span>
                    <span>{c.value}</span>
                  </span>
                  <Icon name="arrowUpRight" size={16} className="channel__arrow" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="nav__mark" aria-hidden="true">RA</span>
          <div>
            <p className="footer__name">{profile.name}</p>
            <p className="muted">{profile.role}</p>
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="footer__links">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(l.id);
                  }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="footer__copy mono muted">© {new Date().getFullYear()} {profile.name} · Built with React & Vite</p>
      </div>
    </footer>
  );
}
