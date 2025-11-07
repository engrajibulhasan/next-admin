import { apiEndPoints } from '@/constants';
import { customBaseQuery } from '@/store/services/baseQuery';

export const rtkQuery = {
  reducerPath: 'apiService',
  baseQuery: customBaseQuery,
  tagTypes: [...Object.values(apiEndPoints.private).map((v) => v.tag), 'auth'],
  endpoints: () => ({}),
  keepUnusedDataFor: 0,
  refetchOnMountOrArgChange: true,
  refetchOnFocus: true,
  refetchOnReconnect: true,
};
