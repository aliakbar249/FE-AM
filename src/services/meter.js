import axiosInstance from 'utils/axios';

export const addMeter = async (body) => {
  return (await axiosInstance.post('/meter-configuration', body)).data;
};

export const getMeters = async () => {
  return (await axiosInstance.get('/meter-configuration')).data;
};
export const getActiveMeters = async () => {
  return (await axiosInstance.get('/meter-configuration/active/all')).data;
};

export const getMeter = async (id) => {
  return (await axiosInstance.get(`/meter-configuration/${id}`)).data;
};

export const putMeter = async (id, body) => {
  return (await axiosInstance.put(`/meter-configuration/${id}`, body)).data;
};
