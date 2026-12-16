import { about, expertise, highlights } from "../data/portfolio";
import { useCountUp } from "../hooks";
import Icon from "./Icon";

export function SectionHeader({ index, eyebrow, title, lead, align = "left", id }) {
  return (
    <header className={`section-head section-head--${align} reveal`}>
      <p className="eyebrow">
        <span className="mono">{index}</span>
        <span className="eyebrow__line" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className="section-title">{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </header>
  );
}

// ─── HIGHLIGHTS ──────────────────────────────────────────────────────────────
function CountValue({ value, suffix }) {
  const [ref, n] = useCountUp(value);
  return (
    <span ref={ref} className="kpi__value">
      <span className="sr-only">{value}{suffix}</span>
      <span aria-hidden="true">{n}{suffix}</span>
    </span>
  );
}

export function Highlights() {
  return (
    <section id="highlights" className="section section--tight highlights" aria-label="Professional highlights">
      <div className="container">
        <div className="kpi-grid">
          {highlights.map((h, i) => (
            <article key={h.label} className="kpi reveal" style={{ "--delay": `${i * 70}ms` }}>
              <p className="kpi__label mono">{h.label}</p>
              {h.kind === "count" ? (
                <CountValue value={h.value} suffix={h.suffix} />
              ) : (
                <p className="kpi__shift">
                  <span className="kpi__from">{h.from}</span>
                  <Icon name="arrowRight" size={18} className="kpi__arrow" />
                  <span className="kpi__value kpi__value--sm">{h.to}</span>
                </p>
              )}
              <p className="kpi__detail">{h.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT ───────────────────────────────────────────────────────────────────
export function About() {
  const edu = about.education;
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container about">
        <div className="about__main">
          <SectionHeader index="01" eyebrow="About" id="about-title" title={about.lead} />
          <div className="about__text reveal">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <ul className="strengths reveal" aria-label="Strengths">
            {about.strengths.map((s) => (
              <li key={s}>
                <Icon name="check" size={15} /> {s}
              </li>
            ))}
          </ul>
        </div>

        <aside className="about__side">
          <div className="process card reveal">
            <p className="card__label mono">How I work</p>
            <ol>
              {about.process.map((p) => (
                <li key={p.step}>
                  <span className="process__step mono">{p.step}</span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="edu-mini card reveal">
            <span className="edu-mini__icon"><Icon name="graduation" size={22} /></span>
            <div>
              <p className="card__label mono">Education</p>
              <h3>{edu.school}</h3>
              <p>{edu.field} · {edu.status}</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

// ─── EXPERTISE ───────────────────────────────────────────────────────────────
function DataVisual() {
  const line = "M0,62 L30,55 L60,58 L90,40 L120,44 L150,26 L180,30 L210,12";
  return (
    <div className="viz viz--data" aria-hidden="true">
      <div className="viz__kpis">
        <div><span className="mono">ROAS</span><strong>▲</strong></div>
        <div><span className="mono">CTR</span><strong>▲</strong></div>
        <div><span className="mono">CPA</span><strong className="down">▼</strong></div>
      </div>
      <svg viewBox="0 0 210 72" preserveAspectRatio="none" className="viz__line">
        <defs>
          <linearGradient id="vizFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#38BDF8" stopOpacity="0.35" />
            <stop offset="1" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${line} L210,72 L0,72 Z`} fill="url(#vizFill)" />
        <path d={line} fill="none" stroke="#0EA5E9" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="viz__bars">
        {[45, 70, 55, 85, 62, 92, 74].map((h, i) => (
          <span key={i} style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}

function DevVisual() {
  return (
    <div className="viz viz--dev" aria-hidden="true">
      <div className="arch">
        <div className="arch__node"><Icon name="layers" size={16} /> React UI</div>
        <span className="arch__link" />
        <div className="arch__node"><Icon name="code" size={16} /> Node.js API</div>
        <span className="arch__link" />
        <div className="arch__node"><Icon name="database" size={16} /> PostgreSQL</div>
      </div>
      <pre className="viz__code mono">
        <span className="tk-k">app</span>.<span className="tk-f">get</span>(<span className="tk-s">'/api/reports'</span>, <span className="tk-k">async</span> (req, res) =&gt; {"{"}{"\n"}
        {"  "}<span className="tk-k">const</span> rows = <span className="tk-k">await</span> db.<span className="tk-f">query</span>(sql);{"\n"}
        {"  "}res.<span className="tk-f">json</span>(<span className="tk-f">summarize</span>(rows));{"\n"}
        {"}"});
      </pre>
    </div>
  );
}

export function Expertise() {
  return (
    <section id="expertise" className="section section--alt" aria-labelledby="expertise-title">
      <div className="container">
        <SectionHeader
          index="02"
          eyebrow="Core Expertise"
          id="expertise-title"
          title="Two disciplines, one workflow."
          lead="I analyze the business problem and build the system that solves it, so insights don't stay stuck in a spreadsheet."
        />
        <div className="expertise-grid">
          {expertise.map((x, i) => (
            <article key={x.id} className={`xp-card xp-card--${x.id} reveal`} style={{ "--delay": `${i * 90}ms` }}>
              {x.id === "data" ? <DataVisual /> : <DevVisual />}
              <div className="xp-card__body">
                <p className="xp-card__eyebrow mono">{x.eyebrow}</p>
                <h3 className="xp-card__title">{x.title}</h3>
                <p className="xp-card__summary">{x.summary}</p>
                <ul className="xp-card__list">
                  {x.items.map((it) => (
                    <li key={it}>
                      <Icon name="check" size={14} /> {it}
                    </li>
                  ))}
                </ul>
                <div className="tags">
                  {x.tools.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
