import { apiEndPoints } from '@/constants';
import { baseQueryWithErrorHandler } from '@/store/services/customBaseQuery';

export const rtkQuery = {
  reducerPath: 'apiService',
  baseQuery: baseQueryWithErrorHandler,
  tagTypes: [...Object.values(apiEndPoints.private).map((v) => v.tag), 'auth'],
  endpoints: () => ({}),
  keepUnusedDataFor: 0,
  refetchOnMountOrArgChange: true,
  refetchOnFocus: true,
  refetchOnReconnect: true,
};
