import React, { createContext, useContext, useEffect, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Outlet, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

// @project
import { loginService } from 'services/auth';
import { tokenName } from 'config';
import { useUser } from 'hooks/useUser';
import { login as loginRouteObj } from 'layouts/navigation';

// Default values for the context
const defaultValues = {
  Authenticated: null,
  login: () => {},
  logout: () => {}
};

const AuthContext = createContext(defaultValues);

// Custom hook to use the AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// AuthProvider component
const AuthProvider = () => {
  const navigate = useNavigate();
  const { clearUser, refetch } = useUser();

  const [Authenticated, setAuthenticated] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem(tokenName);
    if (storedToken) {
      setAuthenticated(true);
    } else {
      setAuthenticated(false);
    }
  }, []);

  const { mutate: login, isPending } = useMutation({
    mutationFn: async (body) => {
      return await loginService(body);
    },
    onSuccess: (response) => {
      setAuthenticated(true);
      toast.success('Loged In Successfully');
      localStorage.setItem(tokenName, response);
      refetch();
      navigate('/', { replace: true });
    }
  });

  const logout = () => {
    clearUser();
    setAuthenticated(null);
    navigate(loginRouteObj.path);
  };

  const value = {
    Authenticated,
    login,
    logout,
    isPending
  };

  return (
    <AuthContext.Provider value={value}>
      <Outlet />
    </AuthContext.Provider>
  );
};

export default AuthProvider;
