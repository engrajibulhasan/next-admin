import { createApi } from '@reduxjs/toolkit/query/react';
import { rtkQuery } from '@/configs/rtkQuery';

export const apiService = createApi({
  ...rtkQuery,
});
