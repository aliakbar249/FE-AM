// hooks/data-hooks/useWorkOrderFilters.js
import { useDispatch, useSelector } from 'react-redux';
import { fetchWorkOrders, selectWorkOrders } from 'features/workOrders/workOrdersSlice';
import React from 'react';

const useWorkOrderFilters = () => {
  const dispatch = useDispatch();
  const { data, isPending, error } = useSelector(selectWorkOrders);

  React.useEffect(() => {
    dispatch(fetchWorkOrders());
  }, [dispatch]);

  // Extract priorities from data
  const priorities = React.useMemo(() => {
    if (!data) return [];
    return [...new Set(data.map(item => item.priority))].map(priority => ({ name: priority }));
  }, [data]);

  return {
    data,
    priorities,
    isPending,
    error
  };
};

export default useWorkOrderFilters;