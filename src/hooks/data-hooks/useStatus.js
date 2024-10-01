import { useQuery } from '@tanstack/react-query';
import { getActiveStatuses } from 'services/status';

const useActiveStatuses = () => {
  const response = useQuery({
    queryKey: ['active-status-list'],
    queryFn: async () => {
      return await getActiveStatuses();
    }
  });
  return response;
};

export default useActiveStatuses;
