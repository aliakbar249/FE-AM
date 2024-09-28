import axiosInstance from 'utils/axios';

export const loginService = async (body) => {
  const response = await axiosInstance.post('/auth', body);
  return response.data;
};
