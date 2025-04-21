import React, { useContext, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { createContext } from 'react';
import { getWorkOrders } from 'services/work-order';

const viewEnum = { list: 'list', calender: 'calender' };
const defaultValues = {
  rawData: [],
  filterdData: [],
  statusFilter: '',
  setStatusFilter: () => null,
  countryFilter: '',
  setCountryFilter: () => null,
  viewType: 'list',
  setViewType: () => null,
  viewEnum
};
const WorkOrderContext = createContext(defaultValues);

export const useWorkOrder = () => {
  const context = useContext(WorkOrderContext);
  if (!context) {
    throw new Error('useWorkOrder must be used within an WorkOrderProvider');
  }
  return context;
};

const WorkOrderProvider = ({ children }) => {
  const [statusFilter, setStatusFilter] = useState(defaultValues.statusFilter);
  const [countryFilter, setCountryFilter] = useState(defaultValues.countryFilter);
  const [viewType, setViewType] = useState(defaultValues.viewType);

  const response = useQuery({
    queryKey: ['work-orders-list'],
    queryFn: async () => {
      return await getWorkOrders();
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
    viewType,
    setViewType,
    viewEnum,
    ...response
  };
  return <WorkOrderContext.Provider value={value}>{children}</WorkOrderContext.Provider>;
};

export default WorkOrderProvider;
