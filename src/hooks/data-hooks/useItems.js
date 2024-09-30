import { useQuery } from '@tanstack/react-query';
import { getActiveItems } from 'services/item';

const useItems = () => {
  const response = useQuery({
    queryKey: ['active-items-list'],
    queryFn: async () => {
      return await getActiveItems();
    }
  });
  return response;
};

export default useItems;
