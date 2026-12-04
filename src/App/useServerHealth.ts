import { useQuery } from '@tanstack/react-query';

import { HttpClient } from '../Shared/api/index.ts';

interface HealthResponse {
  status: string;
}

const useServerHealth = () => {
  return useQuery<HealthResponse, Error>({
    queryKey: ['server-health'],
    queryFn: () => HttpClient.get<HealthResponse>('/health'),
    retry: false,
    refetchOnWindowFocus: false,
    staleTime: Infinity,
  });
};

export default useServerHealth;
