import { apiEndPoints } from '@/constants';
import { createMutation } from '../builders';
import { apiService } from '../index';

export interface Category {
  [key: string]: any;
}

export const authApi = apiService.injectEndpoints({
  endpoints: (builder) => ({
    login: createMutation<any, any>(
      builder,
      apiEndPoints.public.auth.login.path,
      apiEndPoints.public.auth.login.method,
      apiEndPoints.public.auth.tag
    ),
  }),
});

export const { useLoginMutation } = authApi;
