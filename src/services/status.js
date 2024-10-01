import axiosInstance from 'utils/axios';

export const addStatus = async (body) => {
  return (await axiosInstance.post('/status-configuration', body)).data;
};

export const getStatuses = async () => {
  return (await axiosInstance.get('/status-configuration')).data;
};
export const getActiveStatuses = async () => {
  return (await axiosInstance.get('/status-configuration/active/all')).data;
};

export const getStatus = async (id) => {
  return (await axiosInstance.get(`/status-configuration/${id}`)).data;
};

export const putStatus = async (id, body) => {
  return (await axiosInstance.put(`/status-configuration/${id}`, body)).data;
};
