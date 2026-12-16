import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "../data/portfolio";
import { prefersReducedMotion } from "../hooks";
import Icon from "./Icon";
import { SectionHeader } from "./Sections";

// ─── ATLAS ARCHITECTURE ILLUSTRATION ─────────────────────────────────────────
// A schematic of what the platform does, not a screenshot of the product.
function AtlasDiagram() {
  const sources = ["Meta Ads", "Shopee Ads", "TikTok Ads"];
  const outputs = [
    { icon: "dashboard", label: "Cross-client dashboard" },
    { icon: "zap", label: "Report generator" },
    { icon: "tool", label: "Browser extensions" },
  ];
  return (
    <div className="atlas-diagram" aria-hidden="true">
      <div className="atlas-diagram__col">
        <span className="atlas-diagram__label mono">Sources</span>
        {sources.map((s) => (
          <div key={s} className="atlas-node atlas-node--src">{s}</div>
        ))}
      </div>
      <div className="atlas-diagram__flow"><i /><i /><i /></div>
      <div className="atlas-diagram__core">
        <span className="atlas-diagram__label mono">Platform</span>
        <div className="atlas-core">
          <strong>ATLAS</strong>
          <span>Pipelines · API · PostgreSQL</span>
          <div className="atlas-core__stack mono">
            <span>React</span><span>Node.js</span><span>Apps Script</span>
          </div>
        </div>
      </div>
      <div className="atlas-diagram__flow"><i /><i /><i /></div>
      <div className="atlas-diagram__col">
        <span className="atlas-diagram__label mono">Outputs</span>
        {outputs.map((o) => (
          <div key={o.label} className="atlas-node atlas-node--out">
            <Icon name={o.icon} size={14} /> {o.label}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── DEMO MEDIA ──────────────────────────────────────────────────────────────
// Poster image + play affordance. On hover (fine pointers only, motion allowed)
// a muted preview of the real demo plays; the video file is only requested at
// that moment, so the page never downloads demos the visitor doesn't look at.
const canHoverPreview = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(hover: hover) and (pointer: fine)").matches &&
  !prefersReducedMotion();

function DemoMedia({ project, onOpen, className = "", label = "Watch demo", eager = false }) {
  const videoRef = useRef(null);
  const [previewing, setPreviewing] = useState(false);
  const [imgErr, setImgErr] = useState(false);
  const hasVideo = Boolean(project.videoUrl);

  const start = () => {
    if (!hasVideo || !canHoverPreview()) return;
    setPreviewing(true);
  };
  const stop = () => {
    setPreviewing(false);
    const v = videoRef.current;
    if (v) v.pause();
  };

  useEffect(() => {
    const v = videoRef.current;
    if (!previewing || !v) return;
    const seek = () => {
      try {
        v.currentTime = project.previewStart || 0;
      } catch {
        /* metadata not ready yet */
      }
      v.play().catch(() => {});
    };
    if (v.readyState >= 1) seek();
    else v.addEventListener("loadedmetadata", seek, { once: true });
    return () => v.removeEventListener("loadedmetadata", seek);
  }, [previewing, project.previewStart]);

  return (
    <button
      type="button"
      className={`demo ${previewing ? "is-previewing" : ""} ${className}`}
      onClick={(e) => onOpen(project, e.currentTarget, true)}
      onMouseEnter={start}
      onMouseLeave={stop}
      onFocus={start}
      onBlur={stop}
      aria-label={hasVideo ? `Play the ${project.videoDuration || ""} demo video of ${project.title}` : `Open details for ${project.title}`}
    >
      {project.thumbnail && !imgErr ? (
        <img
          className="demo__poster"
          src={project.thumbnail}
          alt=""
          width="1280"
          height="720"
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onError={() => setImgErr(true)}
        />
      ) : (
        <span className="demo__placeholder mono">{project.title}</span>
      )}
      {previewing && (
        <video
          ref={videoRef}
          className="demo__preview"
          src={project.videoUrl}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        />
      )}
      <span className="demo__shade" />
      {hasVideo && (
        <span className="demo__play">
          <span className="demo__play-icon"><Icon name="play" size={18} /></span>
          <span className="demo__play-label">{label}</span>
        </span>
      )}
      {hasVideo && project.videoDuration && (
        <span className="demo__dur mono">
          <Icon name="play" size={10} /> {project.videoDuration}
        </span>
      )}
      <span className="demo__cat mono">{project.category}</span>
    </button>
  );
}

// ─── CARDS ───────────────────────────────────────────────────────────────────
function FeaturedProject({ project, onOpen, flip = false, badge }) {
  return (
    <article className={`featured reveal ${flip ? "featured--flip" : ""}`} aria-labelledby={`p-${project.id}`}>
      <div className="featured__copy">
        <div className="featured__meta">
          <span className="pill pill--accent">{badge}</span>
          <span className="mono muted">{project.context}</span>
        </div>
        <h3 id={`p-${project.id}`} className="featured__title">
          {project.title}
          <span>{project.subtitle}</span>
        </h3>
        <p className="featured__desc">{project.description}</p>

        <ul className="check-list featured__features" aria-label="Key features">
          {project.features.slice(0, 3).map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>

        {project.impact?.length > 0 && (
          <ul className="featured__impact" data-count={project.impact.length}>
            {project.impact.map((m) => (
              <li key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="featured__foot">
          <div className="tags">
            {project.tech.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
          <button type="button" className="btn btn--primary" onClick={(e) => onOpen(project, e.currentTarget)}>
            View Project Details <Icon name="arrowRight" size={16} />
          </button>
        </div>
      </div>
      <div className="featured__visual">
        <DemoMedia project={project} onOpen={onOpen} className="demo--featured" label="Watch the full demo" />
        <p className="featured__caption mono">
          Product demo · {project.videoDuration} · real app, dummy data
        </p>
      </div>
    </article>
  );
}

function ProjectCard({ project, onOpen, index, showFeatures = true }) {
  return (
    <article className="project reveal" style={{ "--delay": `${(index % 3) * 70}ms` }} aria-labelledby={`p-${project.id}`}>
      <DemoMedia project={project} onOpen={onOpen} className="project__media" />

      <div className="project__body">
        <p className="project__context mono">{project.context}</p>
        <h3 id={`p-${project.id}`} className="project__title">{project.title}</h3>
        <p className="project__sub">{project.subtitle}</p>
        <p className="project__desc">{project.description}</p>
        {showFeatures ? (
          <ul className="check-list project__features" aria-label="Key features">
            {project.features.slice(0, 3).map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        ) : (
          <dl className="project__facts">
            <div>
              <dt className="mono">Problem</dt>
              <dd>{project.problem}</dd>
            </div>
            <div>
              <dt className="mono">My role</dt>
              <dd>{project.contribution}</dd>
            </div>
          </dl>
        )}
        <div className="project__foot">
          <div className="tags tags--sm">
            {project.tech.slice(0, 4).map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
            {project.tech.length > 4 && <span className="tag tag--more">+{project.tech.length - 4}</span>}
          </div>
          <button type="button" className="text-link text-link--accent" onClick={(e) => onOpen(project, e.currentTarget)}>
            View details <Icon name="arrowRight" size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}

// ─── MODAL ───────────────────────────────────────────────────────────────────
function ProjectModal({ project, autoPlay, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    document.body.classList.add("no-scroll");
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll(
          'button, [href], video, [tabindex]:not([tabindex="-1"])'
        );
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [onClose]);

  const p = project;
  return (
    <div className="modal" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className="modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        ref={dialogRef}
      >
        <button ref={closeRef} type="button" className="modal__close icon-btn" onClick={onClose} aria-label="Close project details">
          <Icon name="close" size={20} />
        </button>

        <div className="modal__media">
          {p.videoUrl ? (
            <video
              key={p.videoUrl}
              controls
              playsInline
              muted
              autoPlay={autoPlay}
              preload="metadata"
              poster={p.thumbnail || undefined}
              aria-label={`Demo video of ${p.title}`}
            >
              <source src={p.videoUrl} type="video/mp4" />
              Your browser does not support embedded video.
            </video>
          ) : p.id === "atlas" ? (
            <div className="modal__diagram">
              <AtlasDiagram />
            </div>
          ) : null}
        </div>

        <div className="modal__body">
          <p className="mono modal__context">{p.context} · {p.category}</p>
          <h3 id="modal-title" className="modal__title">{p.title}</h3>
          <p className="modal__sub">{p.subtitle}</p>
          <p className="modal__desc">{p.description}</p>
          {p.demoNote && <p className="modal__note mono">{p.demoNote}</p>}

          {p.impact?.length > 0 && (
            <ul className="modal__impact">
              {p.impact.map((m) => (
                <li key={m.label}>
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="modal__grid">
            <section>
              <h4 className="mono"><Icon name="target" size={15} /> Problem</h4>
              <p>{p.problem}</p>
            </section>
            <section>
              <h4 className="mono"><Icon name="sparkle" size={15} /> Solution</h4>
              <p>{p.solution}</p>
            </section>
            <section>
              <h4 className="mono"><Icon name="check" size={15} /> Key features</h4>
              <ul className="check-list">
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </section>
            <section>
              <h4 className="mono"><Icon name="code" size={15} /> Technical implementation</h4>
              <p>{p.implementation}</p>
              <p className="modal__role"><strong>My role:</strong> {p.contribution}</p>
            </section>
          </div>

          {p.id === "atlas" && p.videoUrl && (
            <section className="modal__arch">
              <h4 className="mono"><Icon name="layers" size={15} /> Platform overview</h4>
              <AtlasDiagram />
            </section>
          )}

          <div className="tags">
            {p.tech.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SECTION ─────────────────────────────────────────────────────────────────
export default function Work() {
  const [active, setActive] = useState(null);
  const triggerRef = useRef(null);

  const open = useCallback((project, trigger, play = false) => {
    triggerRef.current = trigger;
    setActive({ project, play });
  }, []);

  const close = useCallback(() => {
    setActive(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  const featured = projects.filter((p) => p.featured);
  const mil = projects.filter((p) => p.group === "mil" && !p.featured);
  const earlier = projects.filter((p) => p.group !== "mil" && !p.featured);

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <SectionHeader
          index="03"
          eyebrow="Featured Work"
          id="work-title"
          title="Products and systems I've built."
          lead="Each project started as a real problem: slow reporting, manual records, inefficient routes. Each ended as working software. Every MIL Digital project below has a demo recorded from the running app with dummy data."
        />
        {featured.map((p, i) => (
          <FeaturedProject
            key={p.id}
            project={p}
            onOpen={open}
            flip={i % 2 === 1}
            badge={i === 0 ? "Flagship project" : "Featured project"}
          />
        ))}

        {mil.length > 0 && (
          <>
            <div className="work-subhead reveal">
              <h3>More from MIL Digital</h3>
              <p className="mono">{mil.length} production projects · hover to preview, click to watch</p>
            </div>
            <div className="project-grid">
              {mil.map((p, i) => (
                <ProjectCard key={p.id} project={p} onOpen={open} index={i} />
              ))}
            </div>
          </>
        )}

        {earlier.length > 0 && (
          <>
            <div className="work-subhead reveal">
              <h3>Earlier projects</h3>
              <p className="mono">Internships, academic and self projects</p>
            </div>
            <div className="project-grid">
              {earlier.map((p, i) => (
                <ProjectCard key={p.id} project={p} onOpen={open} index={i} showFeatures={false} />
              ))}
            </div>
          </>
        )}
      </div>
      {active && <ProjectModal project={active.project} autoPlay={active.play} onClose={close} />}
    </section>
  );
}
