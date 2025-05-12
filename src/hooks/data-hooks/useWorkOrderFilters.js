import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { fetchWorkOrderFilters, selectWorkOrderFilterOptions } from 'features/filters/workOrderFilterOptionsSlice';

const useActiveWorkOrderFilters = () => {
  const dispatch = useDispatch();
  const { statuses, priorities, codeOptions, loading, error } = useSelector(selectWorkOrderFilterOptions);

  useEffect(() => {
    dispatch(fetchWorkOrderFilters());
  }, [dispatch]);

  return {
    statuses,
    priorities,
    codeOptions,
    isPending: loading,
    error
  };
};

export default useActiveWorkOrderFilters;
