import { BaseSuccessApiResType } from './apiTypes';

export interface CategoryType {
  [key: string]: any;
  id: number;
  category_name: string;
  category_unique_id: string;
  code: string;
  description: string;
  image: string;
  slug: string;
  sort: number;
  status: number;
}

export interface CategoryListType extends BaseSuccessApiResType {
  data: CategoryType[];
}
