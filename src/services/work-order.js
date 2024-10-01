import axiosInstance from 'utils/axios';

export const addWorkOrder = async (body) => {
  return (await axiosInstance.post('/work-orders', body)).data;
};

export const getWorkOrders = async () => {
  return (await axiosInstance.get('/work-orders')).data;
};
export const getActiveWorkOrders = async () => {
  return (await axiosInstance.get('/work-orders/active/all')).data;
};

export const getWorkOrder = async (id) => {
  return (await axiosInstance.get(`/work-orders/${id}`)).data;
};

export const putWorkOrder = async (id, body) => {
  return (await axiosInstance.put(`/work-orders/${id}`, body)).data;
};
