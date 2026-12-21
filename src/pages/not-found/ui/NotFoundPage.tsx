import { Link } from 'react-router';

import { useT } from '@/shared/i18n';

/** 404 page; with `crashed` it also serves as the router's error screen. */
export function NotFoundPage({ crashed = false }: { crashed?: boolean }) {
  const t = useT();
  const page = (
    <section className='page'>
      <p className='eyebrow'>{crashed ? '500' : '404'}</p>
      <h1>{t(crashed ? 'crash.title' : 'notFound.title')}</h1>
      <p className='lead'>{t(crashed ? 'crash.text' : 'notFound.text')}</p>
      <Link to='/' reloadDocument={crashed} className='button button-primary'>
        {t('notFound.back')}
      </Link>
    </section>
  );
  // The error screen renders without the root layout, so it brings its own landmark.
  return crashed ? <main className='container'>{page}</main> : page;
}
