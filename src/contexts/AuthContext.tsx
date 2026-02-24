import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';
import { api } from '../services/api';
import { useNotification } from '../context/NotificationContext';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { showNotification } = useNotification();

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);

    try {
      // 1. Admin Bypass Logic
      const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || 'admin@gmail.com';
      const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD || '12345';

      if (email === adminEmail && password === adminPassword) {
        const adminUser: User = {
          id: 'admin-1',
          email: adminEmail,
          name: 'Admin',
          isAuthenticated: true,
          role: 'admin'
        };
        setUser(adminUser);
        localStorage.setItem('user', JSON.stringify(adminUser));
        showNotification('Welcome back, Admin!', 'success');
        return true;
      }

      // 2. Real API Login
      const res = await api.login({ email, password });
      if (res.success) {
        localStorage.setItem('token', res.token);
        const meRes = await api.getMe();
        if (meRes.success) {
          const userData: User = {
            id: meRes.data._id,
            email: meRes.data.email,
            name: meRes.data.name,
            isAuthenticated: true,
            role: meRes.data.role
          };
          setUser(userData);
          localStorage.setItem('user', JSON.stringify(userData));
          showNotification('Logged in successfully!', 'success');
          return true;
        }
      }
      console.error('Login failed:', res.error);
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const res = await api.register({ name, email, password, role: 'user' });
      if (res.success) {
        localStorage.setItem('token', res.token);
        const userData: User = {
          id: 'temp-id',
          email,
          name,
          isAuthenticated: true,
          role: 'user'
        };
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        showNotification('Account created successfully!', 'success');
        return true;
      }
      console.error('Signup failed:', res.error);
      return false;
    } catch (error) {
      console.error('Signup error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  React.useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, signup, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};