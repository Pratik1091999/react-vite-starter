import api from './api.js';

export const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  logout: () => {
    localStorage.removeItem('token');
  },
  getToken: () => localStorage.getItem('token'),
  setToken: (token) => localStorage.setItem('token', token),
};
