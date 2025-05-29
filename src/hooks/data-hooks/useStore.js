import { useDispatch, useSelector } from 'react-redux';
import { fetchStores, selectStoreData, selectStoreLoading } from 'features/store/storeSlice';
import React from 'react';

const useStore = () => {
  const dispatch = useDispatch();
  const data = useSelector(selectStoreData);
  const isPending = useSelector(selectStoreLoading);

  React.useEffect(() => {
    dispatch(fetchStores());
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

export default useStore;
