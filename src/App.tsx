import React, { useEffect, useRef, useState } from 'react';
import photo from './assets/images/kritarth_photo.webp';
import { EMAIL, EXPERIENCE, FAQ, FLOATING, GITHUB, LEADERSHIP, LINKEDIN, MANIFESTO, MORE, PROJECTS, RESUME, SKILLS, WORDS } from './content';

const out = { target: '_blank', rel: 'noreferrer' } as const;
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Types text out letter by letter. */
const Typed: React.FC<{ text: string }> = ({ text }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (calm()) {
      setCount(text.length);
      return;
    }
    setCount(0);
    const timer = setInterval(() => setCount((c) => (c >= text.length ? (clearInterval(timer), c) : c + 1)), 22);
    return () => clearInterval(timer);
  }, [text]);
  return (
    <>
      <span className="sr">{text}</span>
      <span aria-hidden="true">{text.slice(0, count)}</span>
      <i className="caret" aria-hidden="true" />
    </>
  );
};

/** The last word of the headline keeps changing. */
const Rotating: React.FC = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (calm()) return;
    const timer = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2600);
    return () => clearInterval(timer);
  }, []);
  return (
    <em key={i} className="word">
      {WORDS[i]}
    </em>
  );
};

const Reveal: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.classList.add('in');
        seen.disconnect();
      },
      { threshold: 0.08 }
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
};

/** Project cards pile up as you scroll, while a guide explains the one on top. */
const Work: React.FC = () => {
  const [active, setActive] = useState(0);
  const slots = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    let waiting = false;
    const update = () => {
      waiting = false;
      let current = 0;
      slots.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.55) current = i;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const project = PROJECTS[active];

  return (
    <section id="work" className="work">
      <div className="wrap work-grid">
        <aside className="guide">
          <div className="guide-inner">
            <div className="bubble" aria-live="polite">
              <b>KRITARTH</b>
              <p>
                <Typed text={project.says} />
              </p>
            </div>
            <img src={photo} alt="" />
          </div>
        </aside>

        <div className="stack">
          <header className="work-head">
            <p className="kicker">
              Selected work · {active + 1} / {PROJECTS.length}
            </p>
            <h2 key={active} className="swap">
              {project.headline[0]} <em>{project.headline[1]}</em>
            </h2>
          </header>

          {PROJECTS.map((p, i) => (
            <article key={p.title} ref={(el) => void (slots.current[i] = el)} className="project" style={{ '--i': i } as React.CSSProperties}>
              <div className="project-text">
                <h3>{p.title}</h3>
                <p className="tags">{p.tags}</p>
                <p>{p.text}</p>
                <ul className="chips">
                  {p.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="links">
                  <a href={p.repo} {...out}>
                    View code ↗
                  </a>
                  {p.demo && (
                    <a href={p.demo} {...out}>
                      Live demo ↗
                    </a>
                  )}
                </div>
              </div>
              <div className="project-art">
                {p.image ? (
                  <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
                ) : (
                  <ol className="flow" aria-label={`How ${p.title} works`}>
                    {p.flow!.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

/** Pauses a part's moving pieces while it is off the screen. */
function useResting<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current!;
    const seen = new IntersectionObserver(([e]) => el.classList.toggle('resting', !e.isIntersecting));
    seen.observe(el);
    return () => seen.disconnect();
  }, []);
  return ref;
}

/** A slow band of the tools I use. The second copy only makes the loop seamless. */
const Strip: React.FC = () => {
  const tools = SKILLS.slice(0, 4).flatMap(([, items]) => items);
  return (
    <div ref={useResting<HTMLDivElement>()} className="strip">
      <div className="belt">
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy || undefined}>
            {tools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
};

const Manifesto: React.FC = () => (
  <section className="manifesto" aria-label="How I work">
    <div className="wrap">
      <p className="kicker">How I work</p>
      {MANIFESTO.map(([a, b]) => (
        <Reveal key={a}>
          <p className="line">
            {a} <em>{b}</em>
          </p>
        </Reveal>
      ))}
      <Reveal>
        <p className="proof">In my RAG platform’s published benchmark, reranking and MMR lowered the results, so both stay off by default.</p>
      </Reveal>
    </div>
  </section>
);

export default function App() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div ref={bar} className="progress" aria-hidden="true" />
      <nav aria-label="Sections">
        <a href="#top" className="brand">
          KS
        </a>
        <a href="#work">Work</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#faq">FAQ</a>
        <a href="#contact">Contact</a>
      </nav>

      <header id="top" ref={useResting<HTMLElement>()} className="hero wrap">
        <p className="kicker">AI Engineer · Uttar Pradesh, India</p>
        <h1>
          <span className="hello">I’m</span> Kritarth <em>Saxena</em>
        </h1>
        <div className="stage">
          <p className="say">
            I build AI systems
            <br />
            you can <Rotating />
          </p>
          <div className="orbit">
            <div className="portrait">
              <img src={photo} alt="Kritarth Saxena" />
            </div>
            <ul aria-label="Tools I build with">
              {FLOATING.map(([name, use], n) => (
                <li key={name} style={{ '--n': n } as React.CSSProperties}>
                  <b>{name}</b>
                  <span>{use}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="aside">
            <p className="lead">Generative AI, RAG and agentic systems in Python, measured with tests and evaluation.</p>
            <div className="actions">
              <a className="btn" href="#work">
                View my work ↓
              </a>
              <a className="btn solid" href={RESUME} {...out}>
                Resume ↗
              </a>
            </div>
          </div>
        </div>
      </header>

      <main>
        <Strip />
        <Work />
        <Manifesto />

        <section id="experience" className="wrap block">
          <p className="kicker">Experience</p>
          <h2>
            Where I’ve <em>worked.</em>
          </h2>
          {EXPERIENCE.map((job, i) => (
            <Reveal key={job.company} className="job">
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{job.company}</h3>
                <p className="tags">
                  {job.role} · {job.when}
                </p>
              </div>
              <ul>
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Reveal>
          ))}
          <h2 className="small">
            Teams I’ve <em>led.</em>
          </h2>
          <div className="cards two">
            {LEADERSHIP.map((l) => (
              <Reveal key={l.title} className="card">
                <h3>{l.title}</h3>
                <p className="tags">{l.when}</p>
                <p>{l.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="more" className="tint">
          <div className="wrap block">
            <p className="kicker">More on GitHub</p>
            <h2>
              Other things I’ve <em>made.</em>
            </h2>
            <div className="cards">
              {MORE.map((m) => (
                <Reveal key={m.repo} className="card">
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                  <div className="links">
                    <a href={`${GITHUB}/${m.repo}`} {...out}>
                      Code ↗
                    </a>
                    {m.demo && (
                      <a href={m.demo} {...out}>
                        Live demo ↗
                      </a>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="wrap block">
          <p className="kicker">Skills and education</p>
          <h2>
            What I <em>work with.</em>
          </h2>
          <div className="cards">
            {SKILLS.map(([group, items]) => (
              <Reveal key={group} className="card">
                <h3>{group}</h3>
                <ul className="chips">
                  {items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
            <Reveal className="card">
              <h3>Education</h3>
              <p>B.Tech, Computer Science & Engineering, Graphic Era (Deemed to be University), Dehradun. 2022 – 2026, CGPA 7.0.</p>
            </Reveal>
          </div>
        </section>

        <section id="faq" className="wrap block narrow">
          <p className="kicker">FAQ</p>
          <h2>
            Quick <em>answers.</em>
          </h2>
          {FAQ.map(([q, a]) => (
            <details key={q} name="faq">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
      </main>

      <footer id="contact">
        <div className="wrap block">
          <p className="kicker">Contact</p>
          <h2>
            Let’s build something <em>that holds up.</em>
          </h2>
          <a className="mail" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <div className="links">
            <a href={GITHUB} {...out}>
              GitHub ↗
            </a>
            <a href={LINKEDIN} {...out}>
              LinkedIn ↗
            </a>
            <a href={RESUME} {...out}>
              Resume ↗
            </a>
            <a href="#top">Back to top ↑</a>
          </div>
          <p className="fine">© 2026 Kritarth Saxena</p>
        </div>
      </footer>
    </>
  );
}
