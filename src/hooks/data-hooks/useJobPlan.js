import { useQuery } from '@tanstack/react-query';
import { getJobPlans } from 'services/job-plan';

const useJobPlans = () => {
  const response = useQuery({
    queryKey: ['active-jobplans-list'],
    queryFn: async () => {
      return await getJobPlans();
    }
  });
  return response;
};

export default useJobPlans;
