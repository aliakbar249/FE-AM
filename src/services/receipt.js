import axiosInstance from 'utils/axios';

export const addReceipt = async (body) => {
  return (await axiosInstance.post('/item-configuration/inventory/add', body)).data;
};

export const getReceipts = async () => {
  return (await axiosInstance.get('/item-configuration/inventory/all')).data;
};

export const getReceipt = async (id) => {
  return (await axiosInstance.get(`/item-configuration/inventory/byitem/${id}`)).data;
};

export const putItem = async (id, body) => {
  return (await axiosInstance.put(`/item-configuration/${id}`, body)).data;
};

export const getitemInStores = async (id) => {
  return (await axiosInstance.get(`/item-configuration/inventory/byitem/${id}`)).data;
};
