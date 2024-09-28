import React, { createContext } from 'react';

const defaultValues = {};
const AuthContext = createContext(defaultValues);

const AuthProvider = ({ children }) => {
  return <AuthContext.Provider>{children}</AuthContext.Provider>;
};

export default AuthProvider;
