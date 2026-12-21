import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { REQUEST_TIMEOUT_MS } from '@/shared/config';

/** Empty RTK Query API: entities add their endpoints with injectEndpoints. */
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ timeout: REQUEST_TIMEOUT_MS }),
  endpoints: () => ({}),
});
