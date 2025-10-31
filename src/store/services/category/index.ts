import { apiEndPoints } from '@/constants';
import {
  createMutation,
  deleteMutation,
  fetchAllQuery,
  fetchByIdQuery,
  updateMutation,
} from '../builders';
import { apiService } from '../index';

export interface Category {
  [key: string]: any;
}

export const productsApi = apiService.injectEndpoints({
  endpoints: (builder) => ({
    getCategories: fetchAllQuery<Category>(
      builder,
      apiEndPoints.private.categories.fetchAll.path,
      apiEndPoints.private.categories.fetchAll.method,
      apiEndPoints.private.categories.tag
    ),
    getCategory: fetchByIdQuery<any>(builder, '/posts', 'Products'),
    createCategory: createMutation<any>(
      builder,
      apiEndPoints.private.categories.create.path,
      apiEndPoints.private.categories.create.method,
      apiEndPoints.private.categories.tag
    ),
    updateCategory: updateMutation<any>(builder, '/posts', 'Products'),
    deleteCategory: deleteMutation<any>(builder, '/posts', 'Products'),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetCategoryQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = productsApi;
