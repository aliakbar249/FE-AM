import axiosInstance from 'utils/axios';

export const addLocation = async (body) => {
  return (await axiosInstance.post('/location-configuration', body)).data;
};

export const getLocations = async () => {
  return (await axiosInstance.get('/location-configuration')).data;
};
export const getActiveLocations = async () => {
  return (await axiosInstance.get('/location-configuration/active/all')).data;
};

export const getLocation = async (id) => {
  return (await axiosInstance.get(`/location-configuration/${id}`)).data;
};

export const putLocation = async (id, body) => {
  return (await axiosInstance.put(`/location-configuration/${id}`, body)).data;
};
