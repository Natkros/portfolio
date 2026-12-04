import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import photo from './assets/images/kritarth_photo.webp';
import { EMAIL, FAQ, GITHUB, LINKEDIN, MORE, PROJECTS, RESUME, SKILLS, TIMELINE } from './content';
import Orbit from './Orbit';

// three.js is large, so it is fetched separately
const WorkGlobe = lazy(() => import('./three/WorkGlobe'));
const TimelineStack = lazy(() => import('./three/TimelineStack'));

const out = { target: '_blank', rel: 'noreferrer' } as const;

/** Opens a round window onto the dark panel as you scroll through it. */
const Portal: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    let waiting = false;
    const update = () => {
      waiting = false;
      const box = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight)));
      el.style.setProperty('--open', `${14 + Math.min(1, p / 0.7) * 76}%`);
    };
    const onScroll = () => {
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return (
    <section ref={ref} className="portal" aria-label="How I work">
      <div className="portal-stick">
        <div className="window">
          <img src={photo} alt="Kritarth Saxena" />
        </div>
        <h2 className="dots">
          Build it
          <br />
          Measure it
          <br />
          Keep what holds up
        </h2>
        <p className="aside">I build Generative AI, RAG and agentic systems in Python, and check them with tests and evaluation.</p>
      </div>
    </section>
  );
};

const TimelineList: React.FC = () => (
  <section id="timeline" className="wrap block">
    <h2 className="dots title">Timeline</h2>
    {TIMELINE.map((t) => (
      <article key={t.name} className="slot">
        <p className="dots when">{t.when}</p>
        <div>
          <h3>{t.name}</h3>
          <p className="tag">{t.role}</p>
          <p>{t.text}</p>
        </div>
      </article>
    ))}
  </section>
);

/** A plain list, for people who prefer less motion or whose device cannot draw 3D. */
const ProjectList: React.FC = () => (
    <section id="projects" className="wrap block">
      <h2 className="dots title">My Work</h2>
      {PROJECTS.map((p, i) => (
        <details key={p.title} name="project" className="row" open={i === 0}>
          <summary>
            <span className="dots name">{p.title}</span>
            <span className="tag">{p.tags}</span>
          </summary>
          <div className="inside">
            <div>
              <p>{p.text}</p>
              <ul className="chips">
                {p.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="links">
                <a className="pill" href={p.repo} {...out}>
                  View code ↗
                </a>
                {p.demo && (
                  <a className="pill hot" href={p.demo} {...out}>
                    Live demo ↗
                  </a>
                )}
              </div>
            </div>
            {p.image ? (
              <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
            ) : (
              <ol className="flow">
                {p.flow!.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            )}
          </div>
        </details>
      ))}
    </section>
);

export default function App() {
  const [flat, setFlat] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  return (
    <>
      <nav aria-label="Sections">
        <a href="#top" className="brand dots">
          ks
        </a>
        <a href="#projects">My Work</a>
        <a href="#timeline">Timeline</a>
        <a href="#more">More</a>
        <a href="#contact" className="hot">
          Contact
        </a>
      </nav>

      <header id="top" className="hero">
        <h1 className="sr">Kritarth Saxena, AI Engineer</h1>
        <Orbit />
        <p className="monogram dots" aria-hidden="true">
          KS
        </p>
        <div className="marquee-title dots" aria-hidden="true">
          <span>Kritarth Saxena</span>
          <span>AI Engineer</span>
        </div>
      </header>

      <main>
        <Portal />

        {flat ? (
          <ProjectList />
        ) : (
          <Suspense fallback={<section id="projects" className="show night" style={{ height: '100vh' }} />}>
            <WorkGlobe onFail={() => setFlat(true)} />
          </Suspense>
        )}

        {flat ? (
          <TimelineList />
        ) : (
          <Suspense fallback={<section id="timeline" className="show" style={{ height: '100vh' }} />}>
            <TimelineStack onFail={() => setFlat(true)} />
          </Suspense>
        )}

        <section id="more" className="wrap block">
          <h2 className="dots title">More work</h2>
          <div className="cards">
            {MORE.map((m, i) => (
              <article key={m.repo} className="card">
                <span className={`ball ball-${i % 4}`} aria-hidden="true" />
                <h3>{m.title}</h3>
                <p>{m.text}</p>
                <div className="links">
                  <a className="pill" href={`${GITHUB}/${m.repo}`} {...out}>
                    Code ↗
                  </a>
                  {m.demo && (
                    <a className="pill hot" href={m.demo} {...out}>
                      Live ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <h2 className="dots title second">Toolkit</h2>
          {SKILLS.map(([group, items]) => (
            <div key={group} className="kit">
              <h3>{group}</h3>
              <ul className="chips">
                {items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}

          <h2 className="dots title second">Questions</h2>
          {FAQ.map(([q, a]) => (
            <details key={q} name="faq" className="faq">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
      </main>

      <footer id="contact">
        <div className="wrap">
          <h2 className="dots">Say hello</h2>
          <a className="mail" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <div className="links">
            <a className="pill" href={GITHUB} {...out}>
              GitHub ↗
            </a>
            <a className="pill" href={LINKEDIN} {...out}>
              LinkedIn ↗
            </a>
            <a className="pill hot" href={RESUME} {...out}>
              Resume ↗
            </a>
            <a className="pill" href="#top">
              Back to top ↑
            </a>
          </div>
          <p className="fine">© 2026 Kritarth Saxena</p>
        </div>
      </footer>
    </>
  );
}
