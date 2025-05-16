import axiosInstance from 'utils/axios';

export const addSafety = async (body) => {
  return (await axiosInstance.post('/safety-configuration', body)).data;
};

export const getSafetyItems = async () => {
  return (await axiosInstance.get('/safety-configuration')).data;
};

export const getActiveSafties = async () => {
  return (await axiosInstance.get('/safety-configuration/active/all')).data;
};

export const getSafety = async (id) => {
  return (await axiosInstance.get(`/safety-configuration/${id}`)).data;
};

export const putSafety = async (id, body) => {
  return (await axiosInstance.put(`/safety-configuration/${id}`, body)).data;
};