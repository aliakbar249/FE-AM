import { useQuery } from '@tanstack/react-query';
import { getActiveLocations } from 'services/location';

const useActiveLocations = () => {
  const response = useQuery({
    queryKey: ['active-location-list'],
    queryFn: async () => {
      return await getActiveLocations();
    }
  });
  return response;
};

export default useActiveLocations;
