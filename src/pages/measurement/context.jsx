import React, { useContext, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { createContext } from 'react';
import { getUnits } from 'services/measurement-unit';

const defaultValues = {
  rawData: [],
  filterdData: [],
  statusFilter: '',
  setStatusFilter: () => null,
  codeFilter: '',
  setCodeFilter: () => null
};
const UnitContext = createContext(defaultValues);

export const useUnit = () => {
  const context = useContext(UnitContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

const StatusProvider = ({ children }) => {
  const [statusFilter, setStatusFilter] = useState(defaultValues.statusFilter);
  const [codeFilter, setCodeFilter] = useState(defaultValues.codeFilter);

  const response = useQuery({
    queryKey: ['units-list'],
    queryFn: async () => {
      return await getUnits();
    }
  });

  const filterdData = useMemo(() => {
    if (statusFilter === '' && codeFilter === '') return response.data;

    return response.data.filter((item) => {
      const matchesStatus = statusFilter ? item.status === statusFilter : true;
      const matchesEntity = codeFilter ? item.code === codeFilter : true;
      return matchesStatus && matchesEntity;
    });
  }, [statusFilter, codeFilter, response.data]);

  const value = {
    statusFilter,
    setStatusFilter,
    codeFilter,
    setCodeFilter,
    rawData: response.data ?? [],
    filterdData: filterdData ?? [],
    ...response
  };
  return <UnitContext.Provider value={value}>{children}</UnitContext.Provider>;
};

export default StatusProvider;
