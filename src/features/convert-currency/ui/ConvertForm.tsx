import { useEffect, useId, useState } from 'react';
import { useSearchParams } from 'react-router';

import { convert, rateFor, type UsdRate } from '@/entities/rate';
import { featureEnabled } from '@/shared/config';
import { useLocale, useT, type MessageKey } from '@/shared/i18n';
import { formatDate, formatMoney, parseQuery } from '@/shared/lib';
import { Icon } from '@/shared/ui';

import { COPIED_FLASH_MS, EXAMPLES, QUERY_PARAM, SMALL_AMOUNT } from '../config/constants';

import s from './ConvertForm.module.css';

import type { Currency } from '@/shared/config';

type Props = { rate: UsdRate; base: Currency };

export function ConvertForm({ rate, base }: Props) {
  const t = useT();
  const locale = useLocale();
  const id = useId();
  const [params, setParams] = useSearchParams();
  const [localQuery, setLocalQuery] = useState<string | null>(null);
  const submitted = featureEnabled('shareQuery') ? params.get(QUERY_PARAM) : localQuery;
  const [text, setText] = useState(submitted ?? '');
  const [shown, setShown] = useState(submitted);
  const [copied, setCopied] = useState(false);

  // Back/Forward changes the query in the URL: show it in the input too.
  if (shown !== submitted) {
    setShown(submitted);
    setText(submitted ?? '');
  }

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), COPIED_FLASH_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  const parsed = submitted === null ? null : parseQuery(submitted, base);

  const run = (value: string) => {
    setText(value);
    if (featureEnabled('shareQuery')) setParams({ [QUERY_PARAM]: value });
    else setLocalQuery(value);
  };

  const swap = () => {
    if (parsed?.ok) run(`${parsed.amount} ${parsed.to.toLowerCase()} in ${parsed.from.toLowerCase()}`);
  };

  const money = (value: number, currency: Currency) => formatMoney(value, currency, locale, value !== 0 && Math.abs(value) < SMALL_AMOUNT ? 4 : 2);

  const result = parsed?.ok ? `${money(parsed.amount, parsed.from)} = ${money(convert(parsed.amount, parsed.from, parsed.to, rate.rubPerUsd), parsed.to)}` : '';
  const copy = () => {
    navigator.clipboard.writeText(result).then(
      () => setCopied(true),
      () => {}, // no clipboard permission: the result is still on screen
    );
  };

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
              {featureEnabled('copyResult') && (
                <button type='button' className={s.copy} onClick={copy} aria-live='polite'>
                  {t(copied ? 'converter.copied' : 'converter.copy')}
                </button>
              )}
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
