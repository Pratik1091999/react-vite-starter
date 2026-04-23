import { useState, useEffect } from 'react';
import { authService } from '../services/auth.service.js';

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(!!authService.getToken());

  useEffect(() => {
    const onStorage = () => setIsAuthenticated(!!authService.getToken());
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const login = (token) => {
    authService.setToken(token);
    setIsAuthenticated(true);
  };

  const logout = () => {
    authService.logout();
    setIsAuthenticated(false);
  };

  return { isAuthenticated, login, logout };
};
