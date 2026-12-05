import { useQuery } from '@tanstack/react-query';
import { getAllProducts, type RequestParams } from '../api/getProductAPI.ts';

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
