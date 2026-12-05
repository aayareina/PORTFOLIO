import { useState } from 'react';
import { useI18n } from '@/i18n';
import { ScrollHint } from '@/components/Header';
import { Github } from 'lucide-react';

export function Home() {
  const { t } = useI18n();
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section id="home" className="section hero" aria-label={t.nav.home}>
      <div className="hero-grid">
        <div className="hero-left">
          <p className="eyebrow">{t.home.eyebrow}</p>
          <h1 className="hero-name">
            Akylbek
            <br />
            Ayanat
            <br />
            <span className="hero-name-accent">Torekhankyzy</span>
          </h1>
          <p className="hero-tagline">{t.home.tagline}</p>
        </div>
        <div className="hero-right">
          <div className="hero-disc">
            {photoFailed ? (
              <span className="hero-photo-fallback" role="img" aria-label={t.avatarAlt} />
            ) : (
              <img
                className="hero-photo"
                src="/images/profile.jpg"
                alt={t.avatarAlt}
                width="240"
                height="240"
                loading="eager"
                decoding="async"
                onError={() => setPhotoFailed(true)}
              />
            )}
            <span className="hero-disc-ring" aria-hidden="true" />
          </div>
          <div className="hero-lines" aria-hidden="true">
            <span /><span /><span /><span /><span />
          </div>
        </div>
      </div>
      <div className="hero-footer">
        <ScrollHint />
        <span className="hero-meta">{t.home.rule} · {t.home.rule2}</span>
      </div>
    </section>
  );
}

export function About() {
  const { t } = useI18n();
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <h2 id="about-title" className="section-title">{t.about.title}</h2>
      <div className="about-grid">
        <div className="about-main">
          <p className="lede">{t.about.intro}</p>
          <div className="goal-block">
            <h3 className="mini-title">{t.about.goalLabel}</h3>
            <p>{t.about.goal}</p>
          </div>
        </div>
        <aside className="about-aside">
          <div className="fact-card">
            <h3 className="mini-title">{t.about.educationTitle}</h3>
            <p className="fact-strong">{t.about.university}</p>
            <p>{t.about.program}</p>
            <p>{t.about.year}</p>
          </div>
          <div className="fact-card">
            <h3 className="mini-title">{t.about.schoolLabel}</h3>
            <p className="fact-strong">{t.about.school}</p>
          </div>
          <div className="fact-card">
            <h3 className="mini-title">{t.about.coursesTitle}</h3>
            <ul className="course-list">
              {t.about.courses.map((course) => (
                <li key={course}>{course}</li>
              ))}
            </ul>
            <p className="fact-note">{t.about.coursesNote}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}

export function Technologies() {
  const { t } = useI18n();
  return (
    <section id="technologies" className="section section-tight" aria-labelledby="tech-title">
      <div className="tech-band">
        <h2 id="tech-title" className="section-title">{t.technologies.title}</h2>
        <p className="section-lead">{t.technologies.lead}</p>
        <ul className="tech-list">
          {t.technologies.items.map((item) => (
            <li key={item} className="tech-item">{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Contact() {
  const { t } = useI18n();
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <h2 id="contact-title" className="section-title">{t.contact.title}</h2>
      <p className="section-lead">{t.contact.lead}</p>
      <div className="contact-row">
        <a
          className="btn-primary"
          href="https://github.com/aayareina"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github size={18} strokeWidth={1.5} aria-hidden="true" />
          <span>{t.contact.githubLabel}</span>
          <span className="btn-hint" aria-hidden="true">{t.contact.github}</span>
        </a>
      </div>
      <p className="fact-note">{t.contact.availabilityNote}</p>
    </section>
  );
}

export function Privacy() {
  const { t } = useI18n();
  return (
    <section id="privacy" className="section section-tight" aria-labelledby="privacy-title">
      <h2 id="privacy-title" className="section-title">{t.privacy.title}</h2>
      <p className="section-lead privacy-text">{t.privacy.body}</p>
    </section>
  );
}
