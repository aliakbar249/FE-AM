import { useDispatch, useSelector } from 'react-redux';
import { fetchTypeOptions, selectTypeOptions } from 'features/filters/filterOptionsSlice';
import React from 'react';

const useActiveTypes = () => {
  const dispatch = useDispatch();
  const { data, loading: isPending, error } = useSelector(selectTypeOptions);

  React.useEffect(() => {
    dispatch(fetchTypeOptions());
  }, [dispatch]);

  return {
    data,
    isPending,
    error
  };
};

export default useActiveTypes;
