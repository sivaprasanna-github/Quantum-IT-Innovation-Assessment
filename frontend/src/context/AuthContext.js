import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authAPI } from '../utils/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('authUser');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser(parsed.user);
        setToken(parsed.token);
      } catch {
        localStorage.removeItem('authUser');
      }
    }
    setLoading(false);
  }, []);

  const saveToStorage = (userData, jwtToken) => {
    const payload = { user: userData, token: jwtToken };
    localStorage.setItem('authUser', JSON.stringify(payload));
    setUser(userData);
    setToken(jwtToken);
  };

  const register = useCallback(async (formData) => {
    const response = await authAPI.register(formData);
    const { user: userData, token: jwtToken } = response.data;
    saveToStorage(userData, jwtToken);
    return response.data;
  }, []);

  const login = useCallback(async (credentials) => {
    const response = await authAPI.login(credentials);
    const { user: userData, token: jwtToken } = response.data;
    saveToStorage(userData, jwtToken);
    return response.data;
  }, []);

  // Updated Profile logic to handle Name, Email, Password
  const updateUserProfile = useCallback(async (profileData) => {
    const response = await authAPI.updateProfile(profileData);
    const updatedUser = response.data.user;
    
    // Sync with state and localStorage
    const stored = JSON.parse(localStorage.getItem('authUser'));
    const payload = { ...stored, user: updatedUser };
    localStorage.setItem('authUser', JSON.stringify(payload));
    setUser(updatedUser);
    
    return response.data;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('authUser');
    setUser(null);
    setToken(null);
  }, []);

  const isAuthenticated = !!user && !!token;

  return (
    <AuthContext.Provider value={{ user, token, loading, isAuthenticated, register, login, logout, updateUserProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export default AuthContext;