import { useQuery } from '@tanstack/react-query';
import { getActiveStores } from 'services/store';

const useStore = () => {
  const response = useQuery({
    queryKey: ['active-stores-list'],
    queryFn: async () => {
      return await getActiveStores();
    }
  });
  return response;
};

export default useStore;
