import axiosInstance from 'utils/axios';

export const addSupplier = async (body) => {
  return (await axiosInstance.post('/supplier-configuration', body)).data;
};

export const getSuppliers = async () => {
  return (await axiosInstance.get('/supplier-configuration')).data;
};

export const getActiveSuppliers = async () => {
  return (await axiosInstance.get('/supplier-configuration/active/all')).data;
};

export const getSupplier = async (id) => {
  return (await axiosInstance.get(`/supplier-configuration/${id}`)).data;
};

export const putSupplier = async (id, body) => {
  return (await axiosInstance.put(`/supplier-configuration/${id}`, body)).data;
};
