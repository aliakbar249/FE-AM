import axiosInstance from 'utils/axios';

export const addStore = async (body) => {
  return (await axiosInstance.post('/store-room-configuration', body)).data;
};

export const getStores = async () => {
  return (await axiosInstance.get('/store-room-configuration')).data;
};
export const getActiveStores = async () => {
  return (await axiosInstance.get('/store-room-configuration/active/all')).data;
};

export const getStore = async (id) => {
  return (await axiosInstance.get(`/store-room-configuration/${id}`)).data;
};

export const putStore = async (id, body) => {
  return (await axiosInstance.put(`/store-room-configuration/${id}`, body)).data;
};
