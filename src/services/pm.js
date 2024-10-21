import axiosInstance from 'utils/axios';

export const addPreventiveMaintenance = async (body) => {
  return (await axiosInstance.post('/preventive-maintenance', body)).data;
};

export const getPreventiveMaintenances = async () => {
  return (await axiosInstance.get('/preventive-maintenance')).data;
};
export const getActivePreventiveMaintenances = async () => {
  return (await axiosInstance.get('/preventive-maintenance/active/all')).data;
};

export const getPreventiveMaintenance = async (id) => {
  return (await axiosInstance.get(`/preventive-maintenance/${id}`)).data;
};

export const putPreventiveMaintenance = async (id, body) => {
  return (await axiosInstance.put(`/preventive-maintenance/${id}`, body)).data;
};
