import axios from 'axios';

const BASE_URL = "http://localhost:8000";

const api = axios.create({
  baseURL: BASE_URL,
});

export const explainPrescription = async (imageFile, language) => {
  const formData = new FormData();
  formData.append('file', imageFile);
  formData.append('language', language);

  const response = await api.post('/explain', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const getAudioUrl = (audioUrlPath) => {
  if (!audioUrlPath) return "";
  return `${BASE_URL}${audioUrlPath}`;
};

export default api;
