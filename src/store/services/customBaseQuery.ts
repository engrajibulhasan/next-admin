import { PUBLIC_BASE_URL } from '@/constants';
import {
  BaseQueryFn,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query';

const baseQuery = fetchBaseQuery({
  baseUrl: PUBLIC_BASE_URL,
  prepareHeaders: (headers) => {
    return headers;
  },
  credentials: 'include',
  cache: 'no-cache',
});

export const baseQueryWithErrorHandler: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError,
  {},
  FetchBaseQueryMeta
> = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions);

  console.log('baseQueryWithErrorHandler::', result);

  if (result.error) {
    const status = result.error.status;

    if (status === 401) {
      console.warn('Unauthorized! Redirecting to login...');
    }
  }

  return result;
};
