import axiosInstance from 'utils/axios';

export const fileUploadSingle = async (file, bucketName) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('bucketName', bucketName);
  return (
    await axiosInstance.post('/file-upload/single', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  ).data;
};

export const fileUploadMultiple = async (files, bucketName) => {
  const formData = new FormData();

  for (let i = 0; i < files.length; i++) {
    formData.append('files', files[i]);
  }

  formData.append('bucketName', bucketName);

  return (
    await axiosInstance.post('/file-upload/multiple', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  ).data;
};
