import axiosInstance from 'utils/axios';

export const addType = async (body) => {
  return (await axiosInstance.post('/type-configuration', body)).data;
};

export const getTypes = async () => {
  return (await axiosInstance.get('/type-configuration')).data;
};
export const getActiveTypes = async () => {
  return (await axiosInstance.get('/type-configuration/active/all')).data;
};

export const getType = async (id) => {
  return (await axiosInstance.get(`/type-configuration/${id}`)).data;
};

export const putType = async (id, body) => {
  return (await axiosInstance.put(`/type-configuration/${id}`, body)).data;
};
