import { useQuery } from '@tanstack/react-query';
import { getActiveAssets } from 'services/assets';

const useActiveAssets = () => {
  const response = useQuery({
    queryKey: ['active-assets-list'],
    queryFn: async () => {
      return await getActiveAssets();
    }
  });
  return response;
};

export default useActiveAssets;
