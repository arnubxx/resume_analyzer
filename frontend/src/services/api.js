import axios from 'axios';

const API_BASE_URL = "http://localhost:8000";

const api=axios.create({
    baseURL:API_BASE_URL,
    headers:{
        'Content-Type':'application/json',
    },
});

export const uploadResumePDF = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post("/resume/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const uploadResumeText = async (text) => {
  const response = await api.post("/resume/text", {
    text: text,
  });

  return response.data;
};

export const analyzeResume = async (text) => {
  const response = await api.post("/resume/analyze", {
    text: text,
  });

  return response.data;
};

export default api;
