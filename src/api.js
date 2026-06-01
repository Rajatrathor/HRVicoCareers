import axios from "axios";

const API_BASE = "https://test.hrvico.com/back/api";

const api = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
});

export const getPublicJobs = async () => {
  const res = await api.get("/admin/sdk/jobs");
  return res.data;
};

export const applyForJob = async (formData) => {
  const res = await api.post("/admin/application/sdk/apply", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};
