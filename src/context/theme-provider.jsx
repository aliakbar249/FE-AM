import React, { useReducer, useContext, createContext, useEffect } from 'react';
import { useMediaQuery } from '@mui/material';

// Define default values
const defaultValues = {
  state: {
    mode: 'light',
    settedTheme: 'light',
    direction: 'ltr',
    language: 'en',
  },
  setMode: () => null,
  setDirection: () => null,
  setLanguage: () => null,
  setSystemMode: () => null,
};

// Create context
const ThemeContext = createContext(defaultValues);

// Define action types
const actionTypes = {
  SET_MODE: 'SET_MODE',
  SET_DIRECTION: 'SET_DIRECTION',
  SET_LANGUAGE: 'SET_LANGUAGE',
  SET_SYSTEM_MODE: 'SET_SYSTEM_MODE',
};

// Define the reducer function
const themeReducer = (state, action) => {
  switch (action.type) {
    case actionTypes.SET_SYSTEM_MODE:
      return { ...state, mode: action.payload.mode, settedTheme: action.payload.settedTheme };
    case actionTypes.SET_MODE:
      return { ...state, mode: action.payload.mode, settedTheme: action.payload.settedTheme };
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
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');

  // Check localStorage for user preferences on initial load
  const getStoredPreferences = () => {
    const storedPreferences = localStorage.getItem('user-theme-preferences');
    if (storedPreferences) {
      return JSON.parse(storedPreferences);
    }
    return {
      mode: 'light',
      settedTheme: 'light',
      direction: 'ltr',
      language: 'en',
    };
  };

  // Initialize state with stored preferences or defaults
  const [state, dispatch] = useReducer(themeReducer, getStoredPreferences());

  // Save preferences to localStorage when state changes
  useEffect(() => {
    localStorage.setItem('user-theme-preferences', JSON.stringify(state));
  }, [state]);

  const systemMode = prefersDarkMode ? 'dark' : 'light';

  const setSystemMode = () => {
    dispatch({ type: actionTypes.SET_MODE, payload: { mode: systemMode, settedTheme: 'system' } });
  };

  const setMode = (mode) => {
    dispatch({ type: actionTypes.SET_MODE, payload: { mode, settedTheme: mode } });
  };

  const setDirection = (direction) => {
    dispatch({ type: actionTypes.SET_DIRECTION, payload: direction });
  };

  const setLanguage = (language) => {
    dispatch({ type: actionTypes.SET_LANGUAGE, payload: language });
  };

  return <ThemeContext.Provider value={{ state, setMode, setDirection, setLanguage, setSystemMode }}>{children}</ThemeContext.Provider>;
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
