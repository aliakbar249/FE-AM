import React, { useContext, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { createContext } from 'react';
import { getSuppliers } from 'services/supplier';

const defaultValues = {
  rawData: [],
  filterdData: [],
  statusFilter: '',
  setStatusFilter: () => null,
  countryFilter: '',
  setCountryFilter: () => null
};
const SupplierContext = createContext(defaultValues);

export const useSupplier = () => {
  const context = useContext(SupplierContext);
  if (!context) {
    throw new Error('useSupplier must be used within an SupplierProvider');
  }
  return context;
};

const SupplierProvider = ({ children }) => {
  const [statusFilter, setStatusFilter] = useState(defaultValues.statusFilter);
  const [countryFilter, setCountryFilter] = useState(defaultValues.countryFilter);

  const response = useQuery({
    queryKey: ['suppliers-list'],
    queryFn: async () => {
      return await getSuppliers();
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
  return <SupplierContext.Provider value={value}>{children}</SupplierContext.Provider>;
};

export default SupplierProvider;
