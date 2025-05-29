import { useDispatch, useSelector } from 'react-redux';
import { fetchSuppliers, selectSupplierData, selectSupplierLoading } from 'features/supplier/supplierSlice';
import React from 'react';

const useActiveSupplier = () => {
  const dispatch = useDispatch();
  const data = useSelector(selectSupplierData);
  const isPending = useSelector(selectSupplierLoading);

  React.useEffect(() => {
    dispatch(fetchSuppliers());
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

export default useActiveSupplier;
