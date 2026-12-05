import { ExternalLink, Users, User, Sparkles } from 'lucide-react';
import { useI18n } from '@/i18n';

export function Projects() {
  const { t } = useI18n();
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <h2 id="projects-title" className="section-title">{t.projects.title}</h2>
      <p className="section-lead">{t.projects.lead}</p>
      <div className="project-grid">
        {t.projects.items.map((project) => (
          <article key={project.name} className="project-card">
            <div className="project-badges">
              <span className="badge badge-mode">
                {project.mode === 'Team' || project.mode === 'Командный' || project.mode === 'Топтық'
                  ? <Users size={13} strokeWidth={1.75} aria-hidden="true" />
                  : <User size={13} strokeWidth={1.75} aria-hidden="true" />}
                {project.mode}
              </span>
              <span className="badge badge-status">
                <span className="badge-dot" aria-hidden="true" />
                {project.status}
              </span>
            </div>
            <h3 className="project-name">{project.name}</h3>
            <p className="project-desc">{project.description}</p>
            <p className="project-ai">
              <Sparkles size={13} strokeWidth={1.75} aria-hidden="true" />
              {t.projects.aiNote}
            </p>
            {project.contribution && (
              <div className="project-contribution">
                <h4 className="mini-title">{t.projects.contributionLabel}</h4>
                <p>{project.contribution}</p>
              </div>
            )}
            {project.demoUrl && (
              <a
                className="btn-outline"
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.projects.viewDemo}
                <ExternalLink size={15} strokeWidth={1.5} aria-hidden="true" />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export function Achievements() {
  const { t } = useI18n();
  return (
    <section id="achievements" className="section" aria-labelledby="achievements-title">
      <h2 id="achievements-title" className="section-title">{t.achievements.title}</h2>
      <p className="section-lead">{t.achievements.lead}</p>
      <ol className="timeline">
        {t.achievements.items.map((item, index) => (
          <li key={item.title} className="timeline-item">
            <span className="timeline-marker" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="timeline-body">
              <div className="timeline-heading">
                <h3 className="timeline-title">{item.title}</h3>
                {item.year && <span className="timeline-year">{item.year}</span>}
              </div>
              <p className="timeline-detail">{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Goals() {
  const { t } = useI18n();
  return (
    <section id="goals" className="section" aria-labelledby="goals-title">
      <h2 id="goals-title" className="section-title">{t.goals.title}</h2>
      <div className="goals-grid">
        <div className="goals-interests">
          <h3 className="mini-title">{t.goals.interestsTitle}</h3>
          <ul className="interest-list">
            {t.goals.interests.map((interest) => (
              <li key={interest} className="interest-item">{interest}</li>
            ))}
          </ul>
        </div>
        <div className="goals-block">
          <h3 className="mini-title">{t.goals.goalTitle}</h3>
          <p className="lede">{t.goals.goalText}</p>
        </div>
      </div>
    </section>
  );
}
