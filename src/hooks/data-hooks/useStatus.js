import { useDispatch, useSelector } from 'react-redux';
import { fetchStatuses, selectStatusData, selectStatusLoading } from 'features/status/statusSlice';
import React from 'react';

const useActiveStatuses = () => {
  const dispatch = useDispatch();
  const data = useSelector(selectStatusData);
  const isPending = useSelector(selectStatusLoading);

  React.useEffect(() => {
    dispatch(fetchStatuses());
  }, [dispatch]);

  // Filter for active items
  const activeData = React.useMemo(() => {
    return data.filter(item => item.status === 'active' && !item.isDeleted);
  }, [data]);

  return {
    data: activeData,
    isPending
  };
};

export default useActiveStatuses;
