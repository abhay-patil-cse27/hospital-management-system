import api from '../config/api';

export const dashboardService = {
  getStats: () => api.get('/dashboard/stats'),
};

export const departmentService = {
  getAll: () => api.get('/departments'),
  getById: (id) => api.get(`/departments/${id}`),
  create: (data) => api.post('/departments', data),
  update: (id, data) => api.put(`/departments/${id}`, data),
  delete: (id) => api.delete(`/departments/${id}`),
};

export const doctorService = {
  getAll: () => api.get('/doctors'),
  getById: (id) => api.get(`/doctors/${id}`),
  getSchedule: (id, date) => api.get(`/doctors/${id}/schedule/${date}`),
  getAvailableSlots: (id, date) => api.get(`/doctors/${id}/available-slots/${date}`),
  create: (data) => api.post('/doctors', data),
  update: (id, data) => api.put(`/doctors/${id}`, data),
  delete: (id) => api.delete(`/doctors/${id}`),
};

export const patientService = {
  getAll: (page = 1, limit = 10) => api.get(`/patients?page=${page}&limit=${limit}`),
  getById: (id) => api.get(`/patients/${id}`),
  getHistory: (id) => api.get(`/patients/${id}/history`),
  search: (query) => api.get(`/patients/search?q=${query}`),
  create: (data) => api.post('/patients', data),
  update: (id, data) => api.put(`/patients/${id}`, data),
  delete: (id) => api.delete(`/patients/${id}`),
};

export const appointmentService = {
  getAll: () => api.get('/appointments'),
  getById: (id) => api.get(`/appointments/${id}`),
  getToday: () => api.get('/appointments/today'),
  book: (data) => api.post('/appointments/book', data),
  updateStatus: (id, status, notes) => api.put(`/appointments/${id}/status`, { status, notes }),
  cancel: (id) => api.delete(`/appointments/${id}`),
};

export const admissionService = {
  getAll: () => api.get('/admissions'),
  getCurrent: () => api.get('/admissions/current'),
  getById: (id) => api.get(`/admissions/${id}`),
  create: (data) => api.post('/admissions', data),
  discharge: (id, data) => api.post(`/admissions/${id}/discharge`, data),
  update: (id, data) => api.put(`/admissions/${id}`, data),
};

export const billingService = {
  getAll: () => api.get('/billing'),
  getById: (id) => api.get(`/billing/${id}`),
  getPending: () => api.get('/billing/pending'),
  create: (data) => api.post('/billing', data),
  update: (id, data) => api.put(`/billing/${id}/payment`, data),
  markPayment: (id, data) => api.put(`/billing/${id}/payment`, data),
};
