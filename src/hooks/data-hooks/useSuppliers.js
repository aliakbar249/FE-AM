import { useQuery } from '@tanstack/react-query';
import { getActiveSuppliers } from 'services/supplier';

const useActiveSupplier = () => {
  const response = useQuery({
    queryKey: ['active-supplier-list'],
    queryFn: async () => {
      return await getActiveSuppliers();
    }
  });
  return response;
};

export default useActiveSupplier;
