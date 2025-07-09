import axiosInstance from 'utils/axios';

export const addWorkRequest = async (body) => {
  return (await axiosInstance.post('/work-request-configuration', body)).data;
};

export const getWorkRequests = async () => {
  return (await axiosInstance.get('/work-request-configuration')).data;
}; 