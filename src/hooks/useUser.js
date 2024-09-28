import { useQuery } from '@tanstack/react-query';

// project imports
import { tokenName } from 'config';
import { decodeToken } from 'utils/decode-jwt';

// React hook to use the decoded user data
export const useUser = () => {
  const { data: user, refetch } = useQuery({
    queryKey: ['user'],
    queryFn: () => {
      const token = localStorage.getItem(tokenName);
      const decodedToken = decodeToken(token);
      return decodedToken ? decodedToken : null;
    },
    enabled: !!localStorage.getItem(tokenName),
    staleTime: Infinity
  });

  const clearUser = () => {
    localStorage.removeItem(tokenName);
    refetch();
  };

  return { user, clearUser, refetch };
};
