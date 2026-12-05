import { useEffect, useState } from 'react';
import { Menu, X, ArrowDownRight } from 'lucide-react';
import { LANGS, useI18n } from '@/i18n';
import type { SectionKey } from '@/content';

export default function Header({ activeSection }: { activeSection: SectionKey }) {
  const { lang, t, setLang } = useI18n();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a
          href="#home"
          className="wordmark"
          aria-label={`${t.home.name} — ${t.brandLabel}`}
        >
          <span className="wordmark-copy">
            <span className="wordmark-text">Ayanat&nbsp;T.</span>
            <span className="wordmark-label">{t.brandLabel}</span>
          </span>
        </a>

        <nav className="main-nav" aria-label={t.navLabel}>
          <ul className={open ? 'nav-list is-open' : 'nav-list'}>
            {(['about', 'projects', 'achievements', 'goals', 'contact'] as SectionKey[]).map(
              (key) => (
                <li key={key}>
                  <a
                    href={`#${key}`}
                    className={activeSection === key ? 'nav-link is-active' : 'nav-link'}
                    aria-current={activeSection === key ? 'true' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {t.nav[key]}
                  </a>
                </li>
              )
            )}
            <li className="nav-lang" role="group" aria-label={t.langSwitcher}>
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  className={
                    lang === l.code ? 'lang-btn is-current' : 'lang-btn'
                  }
                  aria-pressed={lang === l.code}
                  onClick={() => {
                    setLang(l.code);
                    setOpen(false);
                  }}
                >
                  {l.short}
                  <span className="sr-only">&nbsp;— {l.label}</span>
                </button>
              ))}
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? t.menu.close : t.menu.open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>
      </div>
    </header>
  );
}

export function ScrollHint() {
  const { t } = useI18n();
  return (
    <a href="#about" className="scroll-hint">
      <span>{t.home.scrollHint}</span>
      <ArrowDownRight size={18} strokeWidth={1.5} aria-hidden="true" />
    </a>
  );
}
