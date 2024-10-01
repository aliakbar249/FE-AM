import axiosInstance from 'utils/axios';

export const getActiveUser = async () => {
  return (await axiosInstance.get('/user')).data;
};
