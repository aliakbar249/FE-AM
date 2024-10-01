import axiosInstance from 'utils/axios';

export const addAsset = async (body) => {
  return (await axiosInstance.post('/asset-configuration', body)).data;
};

export const addAssetSparePart = async (body) => {
  return (await axiosInstance.post('/asset-configuration/spare-parts/add', body)).data;
};

export const getAssets = async () => {
  return (await axiosInstance.get('/asset-configuration')).data;
};

export const getAssetMeters = async (id) => {
  return (await axiosInstance.get(`/asset-configuration/withmeters/${id}`)).data;
};

export const getActiveAssets = async () => {
  return (await axiosInstance.get('/asset-configuration/active/all')).data;
};

export const getAsset = async (id) => {
  return (await axiosInstance.get(`/asset-configuration/${id}`)).data;
};

export const putAsset = async (id, body) => {
  return (await axiosInstance.put(`/asset-configuration/${id}`, body)).data;
};
