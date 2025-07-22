import axiosInstance from 'utils/axios';

export const getFailureCauses = async () => {
  return (await axiosInstance.get('/failure-causes')).data;
}; 