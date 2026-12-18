import { useEffect } from 'react';
import { Outlet } from 'react-router';

import { REPO_URL } from '@/shared/config';
import { useLocale, useT } from '@/shared/i18n';
import { themeStore } from '@/shared/lib';
import { Icon } from '@/shared/ui';
import { AppHeader } from '@/widgets/app-header';

export function RootLayout() {
  const t = useT();
  const locale = useLocale();
  const theme = themeStore.use();

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dataset.theme = theme;
  }, [locale, theme]);

  return (
    <>
      {/* Hash routing owns the URL hash, so the skip link moves focus by hand. */}
      <a
        className='skip-link'
        href='#main'
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        {t('skip')}
      </a>
      <AppHeader />
      <main id='main' className='container' tabIndex={-1}>
        <Outlet />
      </main>
      <footer className='container footer'>
        <span>{t('footer.source')}</span>
        <a href={REPO_URL} target='_blank' rel='noreferrer'>
          <Icon name='github' size={16} />
          d9911/3205
        </a>
      </footer>
    </>
  );
}
