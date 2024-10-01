import { useQuery } from '@tanstack/react-query';
import { getActiveTypes } from 'services/type';

const useActiveTypes = () => {
  const response = useQuery({
    queryKey: ['active-types-list'],
    queryFn: async () => {
      return await getActiveTypes();
    }
  });
  return response;
};

export default useActiveTypes;
