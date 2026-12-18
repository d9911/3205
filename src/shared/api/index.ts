import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

/** Empty RTK Query API: entities add their endpoints with injectEndpoints. */
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery(),
  endpoints: () => ({}),
});
