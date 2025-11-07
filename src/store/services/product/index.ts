import { apiEndPoints } from '@/constants';
import {
  createMutation,
  deleteMutation,
  fetchAllQuery,
  fetchByIdQuery,
  updateMutation,
} from '../builders';
import { apiService } from '../index';

export interface Product {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export const productsApi = apiService.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: fetchAllQuery<any>(
      builder,
      apiEndPoints.private.products.fetchAll.path,
      apiEndPoints.private.products.fetchAll.method,
      apiEndPoints.private.products.tag
    ),
    getProduct: fetchByIdQuery<any>(
      builder,
      apiEndPoints.private.products.fetchById.path,
      apiEndPoints.private.products.fetchById.method,
      apiEndPoints.private.products.tag
    ),
    createProduct: createMutation<any, any>(
      builder,
      apiEndPoints.private.products.create.path,
      apiEndPoints.private.products.create.method,
      apiEndPoints.private.products.tag
    ),
    updateProduct: updateMutation<any, any>(
      builder,
      apiEndPoints.private.products.update.path,
      apiEndPoints.private.products.update.method,
      apiEndPoints.private.products.tag
    ),
    deleteProduct: deleteMutation<any>(
      builder,
      apiEndPoints.private.products.delete.path,
      apiEndPoints.private.products.delete.method,
      apiEndPoints.private.products.tag
    ),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi;
