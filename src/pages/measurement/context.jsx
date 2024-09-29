import React, { useContext, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { createContext } from 'react';
import { getUnits } from 'services/measurement-unit';

const defaultValues = {
  rawData: [],
  filterdData: [],
  statusFilter: '',
  setStatusFilter: () => null,
  entityFilter: '',
  setEntityFilter: () => null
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
  const [entityFilter, setEntityFilter] = useState(defaultValues.entityFilter);

  const response = useQuery({
    queryKey: ['units-list'],
    queryFn: async () => {
      return await getUnits();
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
  return <UnitContext.Provider value={value}>{children}</UnitContext.Provider>;
};

export default StatusProvider;
