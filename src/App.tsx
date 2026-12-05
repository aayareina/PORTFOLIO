import { useEffect, useState } from 'react';
import { I18nProvider, useI18n } from '@/i18n';
import Header from '@/components/Header';
import { Home, About, Technologies, Contact, Privacy } from '@/components/Sections';
import { Projects, Achievements, Goals } from '@/components/Projects';
import type { SectionKey } from '@/content';

function Portfolio() {
  const { t } = useI18n();
  const [activeSection, setActiveSection] = useState<SectionKey>('home');

  useEffect(() => {
    const ids: SectionKey[] = ['home', 'about', 'projects', 'achievements', 'goals', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as SectionKey);
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page">
      <a href="#main" className="skip-link">{t.skipToContent}</a>
      <Header activeSection={activeSection} />
      <main id="main">
        <Home />
        <About />
        <Technologies />
        <Projects />
        <Achievements />
        <Goals />
        <Contact />
        <Privacy />
      </main>
      <footer className="site-footer">
        <p>
          {t.footer}{' '}
          <a className="nav-link" href="#privacy">{t.privacy.linkLabel}</a>
        </p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <Portfolio />
    </I18nProvider>
  );
}
