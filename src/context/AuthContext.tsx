import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  name: string;
  email: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (name: string, email: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    // Optional client-side quick session check
    return localStorage.getItem('demo_auth') === 'true';
  });
  
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('demo_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = async (name: string, email: string): Promise<boolean> => {
    // Simulate API network latency for realistic feel
    return new Promise((resolve) => {
      setTimeout(() => {
        setIsAuthenticated(true);
        const loggedInUser = { name: name || 'Demo Therapist Guest', email: email || 'guest@example.com' };
        setUser(loggedInUser);
        localStorage.setItem('demo_auth', 'true');
        localStorage.setItem('demo_user', JSON.stringify(loggedInUser));
        resolve(true);
      }, 600);
    });
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('demo_auth');
    localStorage.removeItem('demo_user');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
