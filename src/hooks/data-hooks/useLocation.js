import { useDispatch, useSelector } from 'react-redux';
import { fetchLocationOptions, selectLocationOptions } from 'features/filters/filterOptionsSlice';
import React from 'react';

const useActiveLocations = () => {
  const dispatch = useDispatch();
  const { data, loading: isPending, error } = useSelector(selectLocationOptions);

  React.useEffect(() => {
    dispatch(fetchLocationOptions());
  }, [dispatch]);

  return {
    data,
    isPending,
    error
  };
};

export default useActiveLocations;
