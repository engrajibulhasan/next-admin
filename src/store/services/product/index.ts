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
    getProduct: fetchByIdQuery<any>(builder, '/posts', 'Products'),
    createProduct: createMutation<any>(
      builder,
      apiEndPoints.private.products.create.path,
      apiEndPoints.private.products.create.method,
      apiEndPoints.private.products.tag
    ),
    updateProduct: updateMutation<any>(builder, '/posts', 'Products'),
    deleteProduct: deleteMutation<any>(builder, '/posts', 'Products'),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi;
