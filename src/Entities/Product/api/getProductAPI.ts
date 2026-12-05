import HttpClient from '@/Shared/api/HttpClient.ts';
import type { Product } from '../model/types.ts';

type SortType = 'SortAsc' | 'SortDesc';

export interface RequestParams {
  Page?: number;
  PageSize?: number;
  Name?: string;
  Model?: string;
  Brand?: string;
  CategoryId?: number;
  SortType?: SortType;
}

export const getAllProducts = (params?: RequestParams) => {
  if (!params) {
    return HttpClient.get<{ items: Product[]; total: number }>('api/parts');
  }

  const { Page = 1, PageSize = 100, Name, Model, Brand, CategoryId, SortType } = params;

  return HttpClient.get<{ items: Product[]; total: number }>('api/parts', {
    Page,
    PageSize,
    ...(Name !== undefined ? { Name } : {}),
    ...(Model !== undefined ? { Model } : {}),
    ...(Brand !== undefined ? { Brand } : {}),
    ...(CategoryId !== undefined ? { CategoryId } : {}),
    ...(SortType !== undefined ? { SortType } : {}),
  });
};

export const getProductById = (id: number): Promise<Product> => {
  return HttpClient.get<Product>(`api/parts/${id}`);
};
