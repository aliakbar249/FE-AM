import { useQuery } from '@tanstack/react-query';
import { getActiveUser } from 'services/user';

const useActiveUsers = () => {
  const response = useQuery({
    queryKey: ['active-users-list'],
    queryFn: async () => {
      return await getActiveUser();
    }
  });
  return response;
};

export default useActiveUsers;
