import { useDispatch, useSelector } from 'react-redux';
import { fetchWorkRequests, selectWorkRequests, selectIsLoading } from 'features/work-request/workRequestSlice';
import React from 'react';

const useActiveWorkRequests = () => {
  const dispatch = useDispatch();
  const data = useSelector(selectWorkRequests);
  const isPending = useSelector(selectIsLoading);

  React.useEffect(() => {
    dispatch(fetchWorkRequests());
  }, [dispatch]);

  // Filter for active work requests
  const activeData = React.useMemo(() => {
    return (data || []).filter(item => item.status === 'active' && !item.work_request_isDeleted);
  }, [data]);

  return {
    data: activeData,
    isPending
  };
};

export default useActiveWorkRequests; 