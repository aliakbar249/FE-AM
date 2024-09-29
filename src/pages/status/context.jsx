import React, { useContext, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { createContext } from 'react';
import { getStatuses } from 'services/status';

const defaultValues = {
  rawData: [],
  filterdData: [],
  statusFilter: '',
  setStatusFilter: () => null,
  entityFilter: '',
  setEntityFilter: () => null
};
const TypeContext = createContext(defaultValues);

export const useTypes = () => {
  const context = useContext(TypeContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

const TypeProvider = ({ children }) => {
  const [statusFilter, setStatusFilter] = useState(defaultValues.statusFilter);
  const [entityFilter, setEntityFilter] = useState(defaultValues.entityFilter);

  const response = useQuery({
    queryKey: ['types-list'],
    queryFn: async () => {
      return await getStatuses();
    }
  });

  const filterdData = useMemo(() => {
    if (statusFilter === '' && entityFilter === '') return response.data;

    return response.data.filter((item) => {
      const matchesStatus = statusFilter ? item.status === statusFilter : true;
      const matchesEntity = entityFilter ? item.entity === entityFilter : true;
      return matchesStatus && matchesEntity;
    });
  }, [statusFilter, entityFilter, response.data]);

  const value = {
    statusFilter,
    setStatusFilter,
    entityFilter,
    setEntityFilter,
    rawData: response.data ?? [],
    filterdData: filterdData ?? [],
    ...response
  };
  return <TypeContext.Provider value={value}>{children}</TypeContext.Provider>;
};

export default TypeProvider;
