import { useAuth } from 'context/auth-provider';
import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';

// @project
import { login } from 'layouts/navigation';

const ProtectedRoute = () => {
  const { Authenticated } = useAuth();

  if (Authenticated === null) {
    return null;
  }

  if (!Authenticated) {
    return <Navigate to={login.path} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
