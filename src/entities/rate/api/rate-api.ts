import { baseApi } from '@/shared/api';
import { RATE_CACHE_SECONDS, RATES_URL } from '@/shared/config';

import type { UsdRate } from '../model/types';

type CbrValute = { CharCode: string; Nominal: number; Value: number; Previous: number };
type CbrDaily = { Date: string; PreviousDate: string; Valute: Record<string, CbrValute> };

const rateApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getUsdRate: build.query<UsdRate, void>({
      keepUnusedDataFor: RATE_CACHE_SECONDS,
      query: () => RATES_URL,
      transformResponse: (data: CbrDaily): UsdRate => {
        const usd = data.Valute.USD;
        if (!usd) throw new Error('USD is missing in the CBR response');
        // Value is the price of `Nominal` units, so divide to get the price of one dollar.
        return { rubPerUsd: usd.Value / usd.Nominal, previousRubPerUsd: usd.Previous / usd.Nominal, date: data.Date, previousDate: data.PreviousDate };
      },
    }),
  }),
});

export const { useGetUsdRateQuery } = rateApi;
