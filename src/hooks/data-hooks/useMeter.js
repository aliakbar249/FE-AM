import { useDispatch, useSelector } from 'react-redux';
import { fetchMeterOptions, selectMeterOptions } from 'features/filters/filterOptionsSlice';
import React from 'react';

const useActiveMeters = () => {
  const dispatch = useDispatch();
  const { data, loading: isPending, error } = useSelector(selectMeterOptions);

  React.useEffect(() => {
    dispatch(fetchMeterOptions());
  }, [dispatch]);

  return {
    data,
    isPending,
    error
  };
};

export default useActiveMeters;
