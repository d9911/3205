import { useState } from 'react';

import { browserBaseCurrency, RateGate, rateFor, type UsdRate } from '@/entities/rate';
import { CURRENCIES, otherCurrency, type Currency } from '@/shared/config';
import { useLocale, useT } from '@/shared/i18n';
import { formatDate, formatNumber } from '@/shared/lib';
import { Icon, Segmented } from '@/shared/ui';

import s from './RatesPage.module.css';

const OPTIONS = CURRENCIES.map((c) => ({ value: c, label: c }));

function RateCard({ rate, base }: { rate: UsdRate; base: Currency }) {
  const t = useT();
  const locale = useLocale();
  const quote = otherCurrency(base);
  // Few rubles buy a fraction of a dollar, so that direction needs more digits.
  const digits = base === 'USD' ? 4 : 2;
  const today = rateFor(quote, base, rate.rubPerUsd);
  const before = rateFor(quote, base, rate.previousRubPerUsd);
  const diff = today - before;
  const percent = (diff / before) * 100;
  const sign = diff > 0 ? '+' : '';

  return (
    <>
      <p className={s.rate}>
        <span className={s.unit}>1 {quote} =</span> {formatNumber(today, locale, digits)} <span className={s.unit}>{base}</span>
      </p>
      <p className={s.change} data-trend={diff > 0 ? 'up' : diff < 0 ? 'down' : 'flat'}>
        {diff !== 0 && <Icon name={diff > 0 ? 'arrowUp' : 'arrowDown'} size={16} />}
        <span>
          {sign}
          {formatNumber(diff, locale, digits)} ({sign}
          {formatNumber(percent, locale, 2)}%) {t('rates.change', { date: formatDate(rate.previousDate, locale) })}
        </span>
      </p>
      <p className={s.inverse}>
        1 {base} = {formatNumber(1 / today, locale, base === 'USD' ? 2 : 4)} {quote}
      </p>
      <p className={s.source}>{t('rates.updated', { date: formatDate(rate.date, locale) })}</p>
    </>
  );
}

export function RatesPage() {
  const t = useT();
  const [base, setBase] = useState<Currency>(browserBaseCurrency);

  return (
    <section className='page'>
      <div className={s.head}>
        <h1>{t('rates.title')}</h1>
        <div className={s.base}>
          <span>{t('rates.base')}</span>
          <Segmented label={t('rates.base')} value={base} options={OPTIONS} onChange={setBase} />
        </div>
      </div>
      <div className='card'>
        <RateGate>{(rate) => <RateCard rate={rate} base={base} />}</RateGate>
      </div>
    </section>
  );
}
