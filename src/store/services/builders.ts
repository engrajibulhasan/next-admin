import type { EndpointBuilder } from '@reduxjs/toolkit/query/react';

import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query';
import { MethodType } from '@/types/common/ApiMethodType';

type BuilderType = EndpointBuilder<
  BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError, {}, FetchBaseQueryMeta>,
  string,
  string
>;

export const fetchAllQuery = <T>(
  builder: BuilderType,
  path: string,
  method: MethodType,
  tag: string
) =>
  builder.query<T[], void>({
    query: () => ({
      url: path,
      method,
    }),
    providesTags: [tag],
  });

export const fetchByIdQuery = <T>(builder: BuilderType, path: string, tag: string) =>
  builder.query<T, number | string>({
    query: (id) => `${path}/${id}`,
    providesTags: (result, error, id) => [{ type: tag, id }],
  });

export const createMutation = <T>(
  builder: BuilderType,
  path: string,
  method: MethodType,
  tag: string
) =>
  builder.mutation<T, Partial<T>>({
    query: (body) => ({
      url: path,
      method,
      body,
    }),
    invalidatesTags: [tag],
  });

export const updateMutation = <T>(builder: BuilderType, path: string, tag: string) =>
  builder.mutation<T, { id: number | string; body: Partial<T> }>({
    query: ({ id, body }) => ({
      url: `${path}/${id}`,
      method: 'PUT',
      body,
    }),
    invalidatesTags: (result, error, { id }) => [{ type: tag, id }],
  });

export const deleteMutation = <T>(builder: BuilderType, path: string, tag: string) =>
  builder.mutation<{ success: boolean }, number | string>({
    query: (id) => ({
      url: `${path}/${id}`,
      method: 'DELETE',
    }),
    invalidatesTags: [tag],
  });
