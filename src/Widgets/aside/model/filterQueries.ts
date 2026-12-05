import { useQuery } from '@tanstack/react-query';

import { getCars, getCategories } from '../api/filterApi.ts';
import type { Category, Vehicle } from './types.ts';

export const useCarList = () => {
  return useQuery<Vehicle[], Error>({
    queryKey: ['server-carList'],
    queryFn: getCars,
    retry: false,
    refetchOnWindowFocus: false,
    staleTime: Infinity,
  });
};

export const useCategoryList = () => {
  return useQuery<Category[], Error>({
    queryKey: ['server-categoryList'],
    queryFn: getCategories,
    retry: false,
    refetchOnWindowFocus: false,
    staleTime: Infinity,
  });
};
