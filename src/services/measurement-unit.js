import axiosInstance from 'utils/axios';

export const addUnit = async (body) => {
  return (await axiosInstance.post('/measurement-unit-config', body)).data;
};

export const getUnits = async () => {
  return (await axiosInstance.get('/measurement-unit-config')).data;
};

export const getActiveUnits = async () => {
  return (await axiosInstance.get('/measurement-unit-config/active/all')).data;
};

export const getUnit = async (id) => {
  return (await axiosInstance.get(`/measurement-unit-config/${id}`)).data;
};

export const putUnit = async (id, body) => {
  return (await axiosInstance.put(`/measurement-unit-config/${id}`, body)).data;
};
