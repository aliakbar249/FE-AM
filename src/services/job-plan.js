import axiosInstance from 'utils/axios';

export const addJobPlans = async (body) => {
  return (await axiosInstance.post('/job-plans', body)).data;
};

export const getJobPlans = async () => {
  return (await axiosInstance.get('/job-plans')).data;
};

export const getJobPlan = async (id) => {
  return (await axiosInstance.get(`/job-plans/${id}`)).data;
};

export const putJobPlan = async (id, body) => {
  return (await axiosInstance.put(`/job-plans/${id}`, body)).data;
};
