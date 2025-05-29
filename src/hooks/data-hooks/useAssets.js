import { useDispatch, useSelector } from 'react-redux';
import { fetchAssets, selectAssetData, selectAssetLoading } from 'features/asset/assetSlice';
import React from 'react';

const useActiveAssets = () => {
  const dispatch = useDispatch();
  const data = useSelector(selectAssetData);
  const isPending = useSelector(selectAssetLoading);

  React.useEffect(() => {
    dispatch(fetchAssets());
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

export default useActiveAssets;
