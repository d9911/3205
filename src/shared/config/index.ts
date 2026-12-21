export const CURRENCIES = ['USD', 'RUB'] as const;
export type Currency = (typeof CURRENCIES)[number];

export const otherCurrency = (c: Currency): Currency => (c === 'USD' ? 'RUB' : 'USD');

/** Daily rates of the Central Bank of Russia, mirrored as JSON with open CORS. */
export const RATES_URL = 'https://www.cbr-xml-daily.ru/daily_json.js';

/** Give up on the rate request after this long, in ms. */
export const REQUEST_TIMEOUT_MS = 10_000;

/** Keep a loaded rate in the RTK Query cache this long after the last subscriber leaves, in seconds. */
export const RATE_CACHE_SECONDS = 3600;

export const REPO_URL = 'https://github.com/d9911/3205';

export { featureEnabled, PROFILE, type Feature, type Profile } from './features';
