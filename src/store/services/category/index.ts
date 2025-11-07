import { apiEndPoints } from '@/constants';
import {
  createMutation,
  deleteMutation,
  fetchAllQuery,
  fetchByIdQuery,
  updateMutation,
} from '../builders';
import { apiService } from '../index';
import { CategoryType, CategoryListType } from '@/types';

export const categoryApi = apiService.injectEndpoints({
  endpoints: (builder) => ({
    getCategories: fetchAllQuery<CategoryListType>(
      builder,
      apiEndPoints.private.categories.fetchAll.path,
      apiEndPoints.private.categories.fetchAll.method,
      apiEndPoints.private.categories.tag
    ),
    getCategory: fetchByIdQuery<CategoryType>(
      builder,
      apiEndPoints.private.categories.fetchById.path,
      apiEndPoints.private.categories.fetchById.method,
      apiEndPoints.private.categories.tag
    ),
    createCategory: createMutation<CategoryType, FormData>(
      builder,
      apiEndPoints.private.categories.create.path,
      apiEndPoints.private.categories.create.method,
      apiEndPoints.private.categories.tag
    ),
    updateCategory: updateMutation<CategoryType, { id: number | string; body: FormData }>(
      builder,
      apiEndPoints.private.categories.update.path,
      apiEndPoints.private.categories.update.method,
      apiEndPoints.private.categories.tag
    ),
    deleteCategory: deleteMutation<CategoryType>(
      builder,
      apiEndPoints.private.categories.delete.path,
      apiEndPoints.private.categories.delete.method,
      apiEndPoints.private.categories.tag
    ),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetCategoryQuery,
  useLazyGetCategoryQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoryApi;
