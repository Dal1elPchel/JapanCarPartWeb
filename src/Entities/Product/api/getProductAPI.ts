import HttpClient from '@/Shared/api/HttpClient.ts';
import type { Product } from '../model/types.ts';

type SortType = 'SortAsc' | 'SortDesc';

export interface RequestParams {
  Page?: number;
  PageSize?: number;
  Name?: string;
  Model?: string;
  Brand?: string;
  CategoryIds?: number[];
  SortType?: SortType;
  MinPrice?: number;
  MaxPrice?: number;
}

export const getAllProducts = (params?: RequestParams) => {
  if (!params) {
    return HttpClient.get<{ items: Product[]; total: number }>('api/parts');
  }

  const {
    Page = 1,
    PageSize = 100,
    Name,
    Model,
    Brand,
    CategoryIds,
    SortType,
    MinPrice,
    MaxPrice,
  } = params;

  return HttpClient.get<{ items: Product[]; total: number }>('api/parts', {
    Page,
    PageSize,
    ...(Name !== undefined ? { Name } : {}),
    ...(Model !== undefined ? { Model } : {}),
    ...(Brand !== undefined ? { Brand } : {}),
    ...(CategoryIds && CategoryIds.length > 0 ? { CategoryIds } : {}),
    ...(SortType !== undefined ? { SortType } : {}),
    ...(MinPrice !== undefined ? { MinPrice } : {}),
    ...(MaxPrice !== undefined ? { MaxPrice } : {}),
  });
};

export const getProductById = (id: number): Promise<Product> => {
  return HttpClient.get<Product>(`api/parts/${id}`);
};
