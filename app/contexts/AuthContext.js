'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const router = useRouter();

  // Check authentication status on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = () => {
    try {
      const authData = localStorage.getItem('braniacs_auth');
      const sessionExpiry = localStorage.getItem('braniacs_session_expiry');
      
      if (authData && sessionExpiry) {
        const currentTime = new Date().getTime();
        const expiryTime = parseInt(sessionExpiry);
        
        if (currentTime < expiryTime) {
          const userData = JSON.parse(authData);
          setUser(userData);
          setIsAuthenticated(true);
        } else {
          // Session expired
          logout();
        }
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
      logout();
    } finally {
      setIsLoading(false);
    }
  };

  const login = (credentials) => {
    return new Promise((resolve, reject) => {
      // Simulate API call delay
      setTimeout(() => {
        const { username, password } = credentials;
        
        // Demo credentials - in real app, this would be an API call
        if (username === 'BrainSec' && password === 'CyberAccess123') {
          const userData = {
            id: 1,
            username: 'BrainSec',
            email: 'admin@brainiacs.security',
            role: 'admin',
            loginTime: new Date().toISOString()
          };
          
          // Set session expiry to 24 hours
          const expiryTime = new Date().getTime() + (24 * 60 * 60 * 1000);
          
          localStorage.setItem('braniacs_auth', JSON.stringify(userData));
          localStorage.setItem('braniacs_session_expiry', expiryTime.toString());
          
          setUser(userData);
          setIsAuthenticated(true);
          resolve(userData);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
  };

  const logout = () => {
    localStorage.removeItem('braniacs_auth');
    localStorage.removeItem('braniacs_session_expiry');
    setUser(null);
    setIsAuthenticated(false);
    router.push('/login');
  };

  const value = {
    isAuthenticated,
    isLoading,
    user,
    login,
    logout,
    checkAuthStatus
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
