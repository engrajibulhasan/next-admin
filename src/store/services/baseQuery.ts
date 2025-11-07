import { axiosInstance } from '@/configs';
import { apiEndPoints, PUBLIC_BASE_URL } from '@/constants';
import {
  BaseQueryFn,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query';
import toast from 'react-hot-toast';
import { RootState } from '..';
import { setToken } from '../slices/tokenSlice';
import { GetTokenApiResponseType, GenerateAccessTokenType } from '@/types';

const baseQuery = fetchBaseQuery({
  baseUrl: PUBLIC_BASE_URL,
  prepareHeaders: (headers) => {
    return headers;
  },
  cache: 'no-cache',
});

export const customBaseQuery: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError,
  {},
  FetchBaseQueryMeta
> = async (args, api, extraOptions) => {
  const { tokenState } = api.getState() as RootState;

  let accessToken = '';
  let refreshToken = '';

  if (tokenState.accessToken && tokenState.refreshToken) {
    accessToken = tokenState.accessToken;
    refreshToken = tokenState.refreshToken;
  } else {
    const getTokenOptions = {
      url: apiEndPoints.apiRoute.auth.getToken.path,
      method: apiEndPoints.apiRoute.auth.getToken.method,
      data: JSON.stringify({}),
    };

    const getTokenRes: GetTokenApiResponseType = await axiosInstance(getTokenOptions);
    accessToken = getTokenRes.data?.accessToken?.value || '';
    refreshToken = getTokenRes.data?.refreshToken?.value || '';
  }

  let modifiedArgs =
    typeof args === 'string'
      ? {
          url: args,
          headers: { Authorization: `Bearer ${accessToken}`, Accept: 'application/json' },
        }
      : {
          ...args,
          headers: {
            ...(args.headers || {}),
            Authorization: `Bearer ${accessToken}`,
            Accept: 'application/json',
          },
        };

  if (!accessToken && !refreshToken) {
    window.location.href = '/';
  }

  let result = await baseQuery(modifiedArgs, api, extraOptions);

  if (result.error && result.error.status === 401) {
    if (refreshToken) {
      const regenerateAccessTokenOptions = {
        url: apiEndPoints.apiRoute.auth.regenerateAccessToken.path,
        method: apiEndPoints.apiRoute.auth.regenerateAccessToken.method,
        headers: { 'Content-Type': 'application/json' },
        data: JSON.stringify({ refresh_token: refreshToken }),
      };

      const regenerateAccessTokenRes: GenerateAccessTokenType = await axiosInstance(
        regenerateAccessTokenOptions
      );

      let newAccessToken = '';
      let newRefreshToken = '';

      if (regenerateAccessTokenRes.data.type === 'ERROR') {
        toast.error(
          `${regenerateAccessTokenRes.data.body.message || regenerateAccessTokenRes.data.message || 'Your session expired, please login again!'}`
        );

        newAccessToken = '';
        newRefreshToken = '';

        api.dispatch(setToken({ accessToken: newAccessToken, refreshToken: newRefreshToken }));
        window.location.href = '/';
      } else {
        newAccessToken = regenerateAccessTokenRes.data?.body?.access_token || '';
        newRefreshToken = regenerateAccessTokenRes.data?.body?.access_token || '';

        api.dispatch(setToken({ accessToken: newAccessToken, refreshToken: newRefreshToken }));
      }

      modifiedArgs.headers['Authorization'] = `Bearer ${newAccessToken}`;

      let result = await baseQuery(modifiedArgs, api, extraOptions);

      return result;
    } else {
      window.location.href = '/';
    }
  }

  return result;
};
