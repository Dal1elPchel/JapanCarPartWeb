import { useQuery } from '@tanstack/react-query';
import { getAllProducts, getProductById, type RequestParams } from '../api/getProductAPI.ts';

export const useGetAllProducts = (params?: RequestParams) => {
  return useQuery({
    queryKey: params ? ['server-allProducts', params] : ['server-allProducts'],
    queryFn: () => getAllProducts(params),
    placeholderData: (previousData) => previousData,
    retry: false,
    refetchOnWindowFocus: false,
    staleTime: Infinity,
  });
};

export const useGetProductById = (id: number) => {
  return useQuery(getProductByIdQueryOptions(id));
};

export const getProductByIdQueryOptions = (id: number) => {
  return {
    queryKey: ['server-product', id],
    queryFn: () => getProductById(id),
    enabled: Number.isInteger(id) && id > 0,
    retry: false,
    refetchOnWindowFocus: false,
    staleTime: Infinity,
  };
};
