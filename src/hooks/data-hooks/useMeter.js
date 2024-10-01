import { useQuery } from '@tanstack/react-query';
import { getActiveMeters } from 'services/meter';

const useActiveMeters = () => {
  const response = useQuery({
    queryKey: ['active-meter-list'],
    queryFn: async () => {
      return await getActiveMeters();
    }
  });
  return response;
};

export default useActiveMeters;
