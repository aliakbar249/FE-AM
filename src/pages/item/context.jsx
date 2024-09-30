import React, { useContext, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { createContext } from 'react';
import { getItems } from 'services/item';

const defaultValues = {
  rawData: [],
  filterdData: [],
  statusFilter: '',
  setStatusFilter: () => null,
  countryFilter: '',
  setCountryFilter: () => null
};
const ItemContext = createContext(defaultValues);

export const useItem = () => {
  const context = useContext(ItemContext);
  if (!context) {
    throw new Error('useItem must be used within an ItemProvider');
  }
  return context;
};

const ItemProvider = ({ children }) => {
  const [statusFilter, setStatusFilter] = useState(defaultValues.statusFilter);
  const [countryFilter, setCountryFilter] = useState(defaultValues.countryFilter);

  const response = useQuery({
    queryKey: ['items-list'],
    queryFn: async () => {
      return await getItems();
    }
  });

  const filterdData = useMemo(() => {
    if (statusFilter === '' && countryFilter === '') return response.data;

    return response.data.filter((item) => {
      const matchesStatus = statusFilter ? item.status === statusFilter : true;
      const matchesEntity = countryFilter ? item.entity === countryFilter : true;
      return matchesStatus && matchesEntity;
    });
  }, [statusFilter, countryFilter, response.data]);

  const value = {
    statusFilter,
    setStatusFilter,
    countryFilter,
    setCountryFilter,
    rawData: response.data ?? [],
    filterdData: filterdData ?? [],
    ...response
  };
  return <ItemContext.Provider value={value}>{children}</ItemContext.Provider>;
};

export default ItemProvider;
