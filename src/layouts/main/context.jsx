import React from 'react';
import { createContext, useContext, useState } from 'react';

const defaultValues = {
  navVisibility: false,
  setNavVisibility: () => null,
  toggleNav: () => null,
  isCollapsed: false,
  setIsCollapsed: () => null,
  handleCollapseToggle: () => null
};

const LayoutContext = createContext(defaultValues);

const useLayout = () => {
  return useContext(LayoutContext);
};

function LayoutProvider({ children }) {
  const [navVisibility, setNavVisibility] = useState(defaultValues.navVisibility);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleNav = () => setNavVisibility((prev) => !prev);
  const handleCollapseToggle = () => setIsCollapsed((prev) => !prev);

  const values = { navVisibility, toggleNav, setNavVisibility, isCollapsed, setIsCollapsed, handleCollapseToggle };

  return <LayoutContext.Provider value={values}>{children}</LayoutContext.Provider>;
}

export { LayoutProvider, useLayout };
