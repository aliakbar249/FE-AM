import axiosInstance from 'utils/axios';

export const addType = async (body) => {
  const response = await axiosInstance.post('/type-configuration', body);
  return response.data;
};
