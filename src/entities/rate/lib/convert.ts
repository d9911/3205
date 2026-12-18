import { browserLocale } from '@/shared/i18n';

import type { Currency } from '@/shared/config';

/** Price of one `from` unit in `to`. */
export const rateFor = (from: Currency, to: Currency, rubPerUsd: number) => (from === to ? 1 : from === 'USD' ? rubPerUsd : 1 / rubPerUsd);

export const convert = (amount: number, from: Currency, to: Currency, rubPerUsd: number) => amount * rateFor(from, to, rubPerUsd);

/** The task's rule: the default base currency follows the browser language. */
export const browserBaseCurrency: Currency = browserLocale === 'ru' ? 'RUB' : 'USD';
