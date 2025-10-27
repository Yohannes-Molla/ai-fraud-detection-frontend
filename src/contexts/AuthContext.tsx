import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {getUserAPI, loginAPI, registerAnalystAPI, setAuthToken} from '@/lib/api';

export type UserRole = 'SYSTEM_ADMIN' | 'FRAUD_ANALYST';

export interface User {
  firstName: string;
  lastName: string;
  middleName: string;
  phoneNumber: string;
  role: string;
  username: string;
  id: number;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
  analysts: User[];
  addAnalyst: (firstName: string, lastName: string, username: string, phoneNumber: string, password: string) => Promise<{ success: boolean; error?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [analysts, setAnalysts] = useState<User[]>([]);

  useEffect(() => {
    const storedUser = localStorage.getItem('fraud_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    const storedAnalysts = localStorage.getItem('fraud_analysts');
    if (storedAnalysts) {
      setAnalysts(JSON.parse(storedAnalysts));
    }
  }, []);

  const login = async (username: string, password: string) => {
    try {
      const response = await loginAPI({ username, password });

      setAuthToken(response.access_token);

      const userData = await getUserAPI();
      
      setUser(userData);
      localStorage.setItem('fraud_user', JSON.stringify(userData));
      return { success: true };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Login failed' };
    }
  };

  const logout = () => {
    setUser(null);
    setAuthToken(null);
    localStorage.removeItem('fraud_user');
  };

  const addAnalyst = async (
    firstName: string,
    lastName: string,
    username: string,
    phoneNumber: string,
    password: string
  ) => {
    try {
      const response = await registerAnalystAPI({
        firstName,
        lastName,
        phoneNumber,
        username,
        password,
        role: 'FRAUD_ANALYST',
      });
      
      const newAnalyst: User = {
        id: username,
        name: `${response.firstName} ${response.lastName}`,
        email: username,
        role: 'FRAUD_ANALYST',
        username: response.username,
      };
      
      const updatedAnalysts = [...analysts, newAnalyst];
      setAnalysts(updatedAnalysts);
      localStorage.setItem('fraud_analysts', JSON.stringify(updatedAnalysts));
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Failed to add analyst' };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
        analysts,
        addAnalyst,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
