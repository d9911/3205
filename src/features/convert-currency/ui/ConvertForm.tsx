import { useId, useState } from 'react';

import { convert, rateFor, type UsdRate } from '@/entities/rate';
import { useLocale, useT, type MessageKey } from '@/shared/i18n';
import { formatDate, formatMoney, parseQuery } from '@/shared/lib';
import { Icon } from '@/shared/ui';

import s from './ConvertForm.module.css';

import type { Currency } from '@/shared/config';

const EXAMPLES = ['15 usd in rub', '1 000 руб в usd', '250 $', '99.90 rub to usd'];

type Props = { rate: UsdRate; base: Currency };

export function ConvertForm({ rate, base }: Props) {
  const t = useT();
  const locale = useLocale();
  const id = useId();
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState<string | null>(null);

  const parsed = submitted === null ? null : parseQuery(submitted, base);

  const run = (value: string) => {
    setText(value);
    setSubmitted(value);
  };

  const swap = () => {
    if (parsed?.ok) run(`${parsed.amount} ${parsed.to.toLowerCase()} in ${parsed.from.toLowerCase()}`);
  };

  const money = (value: number, currency: Currency) => formatMoney(value, currency, locale, value !== 0 && Math.abs(value) < 1 ? 4 : 2);

  return (
    <div className={s.root}>
      <form
        className={s.form}
        onSubmit={(e) => {
          e.preventDefault();
          run(text);
        }}
      >
        <label htmlFor={`${id}-q`} className='visually-hidden'>
          {t('converter.label')}
        </label>
        <input
          id={`${id}-q`}
          className={s.input}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t('converter.placeholder')}
          autoComplete='off'
          spellCheck={false}
          enterKeyHint='go'
          autoFocus
          aria-invalid={parsed !== null && !parsed.ok}
          aria-describedby={`${id}-msg`}
        />
        <button type='submit' className='button button-primary'>
          {t('converter.submit')}
        </button>
      </form>

      <div className={s.examples}>
        <span>{t('converter.examples')}</span>
        {EXAMPLES.map((example) => (
          <button key={example} type='button' className={s.chip} onClick={() => run(example)}>
            {example}
          </button>
        ))}
      </div>

      <div id={`${id}-msg`} aria-live='polite' className={s.output}>
        {parsed === null && <p className={s.hint}>{t('converter.hint', { currency: base === 'RUB' ? 'USD' : 'RUB' })}</p>}
        {parsed && !parsed.ok && <p className={s.error}>{t(`converter.error.${parsed.error}` as MessageKey)}</p>}
        {parsed?.ok && (
          <div className={s.result}>
            <p className={s.from}>{money(parsed.amount, parsed.from)} =</p>
            <p className={s.to}>{money(convert(parsed.amount, parsed.from, parsed.to, rate.rubPerUsd), parsed.to)}</p>
            <div className={s.meta}>
              <span>
                {money(1, parsed.from)} = {money(rateFor(parsed.from, parsed.to, rate.rubPerUsd), parsed.to)} ·{' '}
                {t('converter.rateNote', { date: formatDate(rate.date, locale) })}
              </span>
              <button type='button' className={s.swap} onClick={swap} aria-label={t('converter.swap')} title={t('converter.swap')}>
                <Icon name='swap' size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
