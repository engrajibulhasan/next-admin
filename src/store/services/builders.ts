import type { EndpointBuilder } from '@reduxjs/toolkit/query/react';

import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query';
import { MethodType } from '@/types/commonTypes/ApiMethodType';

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
  builder.query<T, void>({
    query: () => ({
      url: path,
      method,
    }),
    providesTags: [tag],
  });

export const fetchByIdQuery = <T>(
  builder: BuilderType,
  path: (id: number | string) => string,
  method: MethodType,
  tag: string
) =>
  builder.query<T, number | string>({
    query: (id) => {
      return {
        url: `${path(id)}`,
        method,
      };
    },
    providesTags: (result, error, id) => [{ type: tag, id }],
  });

export const createMutation = <S, T>(
  builder: BuilderType,
  path: string,
  method: MethodType,
  tag: string
) =>
  builder.mutation<S, T>({
    query: (body) => ({
      url: path,
      method,
      body,
    }),
    invalidatesTags: [tag],
  });

export const updateMutation = <S, T>(
  builder: BuilderType,
  path: (id: number | string) => string,
  method: MethodType,
  tag: string
) =>
  builder.mutation<S, T extends { id: number | string; body: any } ? T : never>({
    query: ({ id, body }) => ({
      url: `${path(id)}`,
      method: 'POST',
      params: {
        _method: 'PUT',
      },
      body,
    }),
    invalidatesTags: (result, error, { id }) => [{ type: tag, id }],
  });

export const deleteMutation = <T>(
  builder: BuilderType,
  path: (id: number | string) => string,
  method: MethodType,
  tag: string
) =>
  builder.mutation<T, number | string>({
    query: (id) => ({
      url: `${path(id)}`,
      method,
    }),
    invalidatesTags: [tag],
  });
