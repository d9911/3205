export const CURRENCIES = ['USD', 'RUB'] as const;
export type Currency = (typeof CURRENCIES)[number];

export const otherCurrency = (c: Currency): Currency => (c === 'USD' ? 'RUB' : 'USD');

/** Daily rates of the Central Bank of Russia, mirrored as JSON with open CORS. */
export const RATES_URL = 'https://www.cbr-xml-daily.ru/daily_json.js';

export const REPO_URL = 'https://github.com/d9911/3205';
