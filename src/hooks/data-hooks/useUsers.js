import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, selectUserData, selectUserLoading } from 'features/user/userSlice';
import React from 'react';

const useActiveUsers = () => {
  const dispatch = useDispatch();
  const data = useSelector(selectUserData);
  const isPending = useSelector(selectUserLoading);

  React.useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return {
    data,
    isPending
  };
};

export default useActiveUsers;
