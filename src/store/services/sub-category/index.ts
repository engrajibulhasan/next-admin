import { apiEndPoints } from '@/constants';
import {
  createMutation,
  deleteMutation,
  fetchAllQuery,
  fetchByIdQuery,
  updateMutation,
} from '../builders';
import { apiService } from '../index';
import { SubCategoryListType, SubCategoryType } from '@/types/apiResponseTypes/subCategoryTypes';

export const subCategoryApi = apiService.injectEndpoints({
  endpoints: (builder) => ({
    getSubCategories: fetchAllQuery<SubCategoryListType>(
      builder,
      apiEndPoints.private.subCategories.fetchAll.path,
      apiEndPoints.private.subCategories.fetchAll.method,
      apiEndPoints.private.subCategories.tag
    ),
    getSubCategory: fetchByIdQuery<SubCategoryType>(
      builder,
      apiEndPoints.private.subCategories.fetchById.path,
      apiEndPoints.private.subCategories.fetchById.method,
      apiEndPoints.private.subCategories.tag
    ),
    createSubCategory: createMutation<SubCategoryType, FormData>(
      builder,
      apiEndPoints.private.subCategories.create.path,
      apiEndPoints.private.subCategories.create.method,
      apiEndPoints.private.subCategories.tag
    ),
    updateSubCategory: updateMutation<SubCategoryType, { id: number | string; body: FormData }>(
      builder,
      apiEndPoints.private.subCategories.update.path,
      apiEndPoints.private.subCategories.update.method,
      apiEndPoints.private.subCategories.tag
    ),
    deleteSubCategory: deleteMutation<SubCategoryType>(
      builder,
      apiEndPoints.private.subCategories.delete.path,
      apiEndPoints.private.subCategories.delete.method,
      apiEndPoints.private.subCategories.tag
    ),
  }),
});

export const {
  useGetSubCategoriesQuery,
  useLazyGetSubCategoriesQuery,
  useCreateSubCategoryMutation,
  useGetSubCategoryQuery,
  useLazyGetSubCategoryQuery,
  useUpdateSubCategoryMutation,
  useDeleteSubCategoryMutation,
} = subCategoryApi;
