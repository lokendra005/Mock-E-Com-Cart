import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/authService.js';

const AuthContext = createContext({ user: null, login: async () => {}, logout: async () => {}, signup: async () => {} });

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    authService.getCurrentUser()
      .then((res) => setUser(res.user))
      .catch(() => setUser(null));
  }, []);

  const value = useMemo(() => ({
    user,
    login: async (email, password, remember) => {
      try {
        const res = await authService.login(email, password, remember);
        if (res && res.user) {
          setUser(res.user);
          return res;
        }
        throw new Error('Invalid response from server');
      } catch (error) {
        console.error('Login error in context:', error);
        throw error;
      }
    },
    signup: async (name, email, password, remember) => {
      try {
        const res = await authService.signup(name, email, password, remember);
        if (res && res.user) {
          setUser(res.user);
          return res;
        }
        throw new Error('Invalid response from server');
      } catch (error) {
        console.error('Signup error in context:', error);
        throw error;
      }
    },
    logout: async () => {
      try {
        await authService.logout();
      } catch (error) {
        console.error('Logout error:', error);
        // Ignore logout errors but still clear user
      }
      setUser(null);
    }
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}


