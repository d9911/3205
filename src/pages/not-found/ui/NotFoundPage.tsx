import { Link } from 'react-router';

import { useT } from '@/shared/i18n';

export function NotFoundPage() {
  const t = useT();
  return (
    <section className='page'>
      <p className='eyebrow'>404</p>
      <h1>{t('notFound.title')}</h1>
      <p className='lead'>{t('notFound.text')}</p>
      <Link to='/' className='button button-primary'>
        {t('notFound.back')}
      </Link>
    </section>
  );
}
