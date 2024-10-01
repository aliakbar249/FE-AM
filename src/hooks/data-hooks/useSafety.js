import { useQuery } from '@tanstack/react-query';
import { getActiveSafties } from 'services/safety';

const useActiveSafetyList = () => {
  const response = useQuery({
    queryKey: ['active-safety-list'],
    queryFn: async () => {
      return await getActiveSafties();
    }
  });
  return response;
};

export default useActiveSafetyList;
