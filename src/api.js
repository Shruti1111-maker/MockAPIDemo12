import axios from "axios";

const BASE_URL = "https://68b7dea0b715405043262daf.mockapi.io/api/s";

export const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

export const EmployeesAPI = {
  list: () => api.get("/Employee"),
  get: (id) => api.get(`/Employee/${id}`),
  create: (data) => api.post("/Employee", data),
  update: (id, data) => api.put(`/Employee/${id}`, data),
  remove: (id) => api.delete(`/Employee/${id}`),
};

