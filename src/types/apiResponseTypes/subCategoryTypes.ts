import { BaseSuccessApiResType } from './apiTypes';

export interface SubCategoryType {
  [key: string]: any;
  id: number;
  sub_category_unique_id: string;
  sub_category_name: string;
  slug: string;
  category_id: number;
  category_name: string;
  code: string;
  image: string;
  description: string;
  status: number;
}

export interface SubCategoryListType extends BaseSuccessApiResType {
  data: SubCategoryType[];
}
