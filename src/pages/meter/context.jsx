import React, { useContext, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { createContext } from 'react';
import { getMeters } from 'services/meter';

const defaultValues = {
  rawData: [],
  filterdData: [],
  statusFilter: '',
  setStatusFilter: () => null,
  entityFilter: '',
  setEntityFilter: () => null
};
const MeterContext = createContext(defaultValues);

export const useMeter = () => {
  const context = useContext(MeterContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

const StatusProvider = ({ children }) => {
  const [statusFilter, setStatusFilter] = useState(defaultValues.statusFilter);
  const [entityFilter, setEntityFilter] = useState(defaultValues.entityFilter);

  const response = useQuery({
    queryKey: ['meters-list'],
    queryFn: async () => {
      return await getMeters();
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
  return <MeterContext.Provider value={value}>{children}</MeterContext.Provider>;
};

export default StatusProvider;
