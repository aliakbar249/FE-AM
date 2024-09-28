import axios from 'axios';
import { toast } from 'sonner';
import { tokenName } from 'config';

// Constants for HTTP status codes
const HTTP_STATUS = {
  UNAUTHORIZED: 401,
  NOT_FOUND: 404,
  CLIENT_ERROR: 400,
  SERVER_ERROR: 500
};

// Function to get the authentication token
const getAuthToken = () => {
  const token = window.localStorage.getItem(tokenName);
  return token ? `Bearer ${token}` : null;
};

// Function to get the base URL based on the service type
const getBaseURL = () => {
  // const port = service === "API's" ? import.meta.env.VITE_APP_DEV_NODE_PORT : import.meta.env.VITE_APP_DEV_SOCKET_PORT;

  return import.meta.env.VITE_APP_BASE_URL;
};

// Create an Axios instance
const axiosInstance = axios.create({
  baseURL: getBaseURL()
});

// Error handling function
const handleResponseError = (error) => {
  const { response } = error;

  if (!response) {
    toast.error('Network Error! Please check your connection.');
    return;
  }

  if (response.status >= HTTP_STATUS.CLIENT_ERROR && response.status < HTTP_STATUS.SERVER_ERROR) {
    toast.error(response.data?.message || 'Something Went Wrong!');
  }

  if (response.status === HTTP_STATUS.UNAUTHORIZED) {
    localStorage.removeItem(tokenName);
    toast.error('Session expired. Logging you out...');
    setTimeout(() => location.reload(), 1000);
  }

  if (response.status === HTTP_STATUS.NOT_FOUND) {
    toast.error('Requested resource not found.');
  }

  return Promise.reject(error);
};

// Add request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = token;
    }
    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor
axiosInstance.interceptors.response.use((response) => response, handleResponseError);

export default axiosInstance;
