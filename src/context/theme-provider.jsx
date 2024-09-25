import React, { useReducer, useContext, createContext } from 'react';

// Define default values
const defaultValues = {
  state: {
    mode: 'light',
    direction: 'ltr',
    language: 'en',
  },
  setMode: () => null,
  setDirection: () => null,
  setLanguage: () => null,
};

// Create context
const ThemeContext = createContext(defaultValues);

// Define action types
const actionTypes = {
  SET_MODE: 'SET_MODE',
  SET_DIRECTION: 'SET_DIRECTION',
  SET_LANGUAGE: 'SET_LANGUAGE',
};

// Define the reducer function
const themeReducer = (state, action) => {
  switch (action.type) {
    case actionTypes.SET_MODE:
      return { ...state, mode: action.payload };
    case actionTypes.SET_DIRECTION:
      return { ...state, direction: action.payload };
    case actionTypes.SET_LANGUAGE:
      return { ...state, language: action.payload };
    default:
      return state;
  }
};

// Create the provider component
function ThemeConfigProvider({ children }) {
  const [state, dispatch] = useReducer(themeReducer, defaultValues);

  const setMode = (mode) => dispatch({ type: actionTypes.SET_MODE, payload: mode });
  const setDirection = (direction) => dispatch({ type: actionTypes.SET_DIRECTION, payload: direction });
  const setLanguage = (language) => dispatch({ type: actionTypes.SET_LANGUAGE, payload: language });

  return <ThemeContext.Provider value={{ state, setMode, setDirection, setLanguage }}>{children}</ThemeContext.Provider>;
}

// Create a custom hook to use the ThemeContext
const useThemeConfig = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeConfigProvider');
  }
  return context;
};

export { ThemeConfigProvider, useThemeConfig };
