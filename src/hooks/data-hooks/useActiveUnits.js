import { useQuery } from '@tanstack/react-query';
import { getActiveUnits } from 'services/measurement-unit';

const useActiveUnits = () => {
  const response = useQuery({
    queryKey: ['active-units-list'],
    queryFn: async () => {
      return await getActiveUnits();
    }
  });
  return response;
};

export default useActiveUnits;
