import axiosInstance from 'utils/axios';

export const addItem = async (body) => {
  return (await axiosInstance.post('/item-configuration', body)).data;
};

export const getItems = async () => {
  return (await axiosInstance.get('/item-configuration')).data;
};
export const getActiveItems = async () => {
  return (await axiosInstance.get('/item-configuration/active/all')).data;
};

export const getItem = async (id) => {
  return (await axiosInstance.get(`/item-configuration/${id}`)).data;
};

export const putItem = async (id, body) => {
  return (await axiosInstance.put(`/item-configuration/${id}`, body)).data;
};
