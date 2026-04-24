// ── API Utility ───────────────────────────────────────────────
import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

// Attach token to every request if available
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('nb_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Notice APIs ──────────────────────────────────────────────
export const getNotices = (params) => API.get('/notices', { params });
export const getAdminNotices = (params) => API.get('/notices/admin/all', { params });
export const getNotice = (id) => API.get(`/notices/${id}`);
export const createNotice = (formData) =>
  API.post('/notices', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateNotice = (id, formData) =>
  API.put(`/notices/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteNotice = (id) => API.delete(`/notices/${id}`);

// ── Auth APIs ────────────────────────────────────────────────
export const loginAdmin = (data) => API.post('/auth/login', data);
export const getMe = () => API.get('/auth/me');
export const changePassword = (data) => API.post('/auth/change-password', data);

export default API;
