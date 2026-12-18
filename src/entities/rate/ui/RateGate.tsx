import { useT } from '@/shared/i18n';
import { StateMessage } from '@/shared/ui';

import { useGetUsdRateQuery } from '../api/rate-api';

import type { ReactNode } from 'react';

import type { UsdRate } from '../model/types';

/** Loads today's rate and shows loading or error states until it is ready. */
export function RateGate({ children }: { children: (rate: UsdRate) => ReactNode }) {
  const t = useT();
  const { data, isLoading, isError, refetch, isFetching } = useGetUsdRateQuery();

  if (isLoading || (isError && isFetching)) return <StateMessage text={t('state.loading')} />;
  if (isError || !data) return <StateMessage tone='error' text={t('state.error')} action={{ label: t('state.retry'), onClick: () => void refetch() }} />;
  return children(data);
}
