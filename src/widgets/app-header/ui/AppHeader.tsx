import { Link, NavLink } from 'react-router';

import { LocaleSwitch } from '@/features/switch-locale';
import { ThemeToggle } from '@/features/switch-theme';
import { useT } from '@/shared/i18n';

import s from './AppHeader.module.css';

export function AppHeader() {
  const t = useT();
  return (
    <header className={`container ${s.header}`}>
      <Link to='/' className={s.brand}>
        <img src='./icon.svg' alt='' width={32} height={32} />
        <span>
          <strong>Kurs</strong>
          <small>{t('brand.tagline')}</small>
        </span>
      </Link>
      <nav aria-label={t('nav.label')} className={s.nav}>
        <NavLink to='/' end className={s.link}>
          {t('nav.converter')}
        </NavLink>
        <NavLink to='/rates' className={s.link}>
          {t('nav.rates')}
        </NavLink>
      </nav>
      <div className={s.tools}>
        <LocaleSwitch />
        <ThemeToggle />
      </div>
    </header>
  );
}
