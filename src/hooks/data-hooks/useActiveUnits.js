import { useDispatch, useSelector } from 'react-redux';
import { fetchUnitOptions, selectUnitOptions } from 'features/filters/filterOptionsSlice';
import React from 'react';
const useActiveUnits = () => {
  const dispatch = useDispatch();
  const { data, loading: isPending, error } = useSelector(selectUnitOptions);
  React.useEffect(() => {
    dispatch(fetchUnitOptions());
  }, [dispatch]);
  return {
    data,
    isPending,
    error
  };
};
export default useActiveUnits;