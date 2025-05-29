import { useDispatch, useSelector } from 'react-redux';
import { fetchItems, selectItemData, selectItemLoading } from 'features/item/itemSlice';
import React from 'react';

const useItems = () => {
  const dispatch = useDispatch();
  const data = useSelector(selectItemData);
  const isPending = useSelector(selectItemLoading);

  React.useEffect(() => {
    dispatch(fetchItems());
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

export default useItems;
