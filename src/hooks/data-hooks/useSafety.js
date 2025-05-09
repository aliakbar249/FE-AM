import { useDispatch, useSelector } from 'react-redux';
import { fetchSafetyOptions, selectSafetyOptions } from 'features/filters/filterOptionsSlice';
import React from 'react';

const useActiveSafetyList = () => {
  const dispatch = useDispatch();
  const { data, loading: isPending, error } = useSelector(selectSafetyOptions);

  React.useEffect(() => {
    dispatch(fetchSafetyOptions());
  }, [dispatch]);

  return {
    data,
    isPending,
    error
  };
};

export default useActiveSafetyList;
