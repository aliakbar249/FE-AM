import React, { useContext, useMemo, useState } from 'react';
import { useQueries } from '@tanstack/react-query';
import { createContext } from 'react';
import { getPreventiveMaintenances } from 'services/pm';
import { getWorkOrders } from 'services/work-order';

const defaultValues = {
  pmData: [],
  workOrdersData: [],
  filteredPmData: [],
  filteredWorkOrdersData: [],
  statusFilter: '',
  setStatusFilter: () => null,
  countryFilter: '',
  setCountryFilter: () => null,
  isLoading: false,
  error: null
};

const WorkOrderContext = createContext(defaultValues);
export const useWorkOrder = () => {
  const context = useContext(WorkOrderContext);
  if (!context) {
    throw new Error('useWorkOrder must be used within a WorkOrderProvider');
  }
  return context;
};

export const usePreventiveMaintenances = () => {
  const context = useContext(WorkOrderContext);
  if (!context) {
    throw new Error('usePreventiveMaintenances must be used within a WorkOrderProvider');
  }
  return context.pmData;
};

const WorkOrderProvider = ({ children }) => {
  const [statusFilter, setStatusFilter] = useState('');
  const [countryFilter, setCountryFilter] = useState('');

  const [pmQuery, workOrdersQuery] = useQueries({
    queries: [
      {
        queryKey: ['pm-list'],
        queryFn: async () => await getPreventiveMaintenances()
      },
      {
        queryKey: ['work-orders-list'],
        queryFn: async () => await getWorkOrders()
      }
    ]
  });

  const pmData = useMemo(() => pmQuery.data ?? [], [pmQuery.data]);
  const workOrdersData = useMemo(() => workOrdersQuery.data ?? [], [workOrdersQuery.data]);

  const isLoading = pmQuery.isLoading || workOrdersQuery.isLoading;
  const error = pmQuery.error || workOrdersQuery.error;

  const filteredPmData = useMemo(() => {
    if (!statusFilter && !countryFilter) return pmData;

    return pmData.filter((item) => {
      const matchesStatus = statusFilter ? item.status === statusFilter : true;
      const matchesCountry = countryFilter ? item.entity === countryFilter : true;
      return matchesStatus && matchesCountry;
    });
  }, [statusFilter, countryFilter, pmData]);

  const filteredWorkOrdersData = useMemo(() => {
    if (!statusFilter && !countryFilter) return workOrdersData;

    return workOrdersData.filter((item) => {
      const matchesStatus = statusFilter ? item.status === statusFilter : true;
      const matchesCountry = countryFilter ? item.entity === countryFilter : true;
      return matchesStatus && matchesCountry;
    });
  }, [statusFilter, countryFilter, workOrdersData]);

  const value = {
    pmData,
    workOrdersData,
    filteredPmData,
    filteredWorkOrdersData,
    statusFilter,
    setStatusFilter,
    countryFilter,
    setCountryFilter,
    isLoading,
    error
  };

  return <WorkOrderContext.Provider value={value}>{children}</WorkOrderContext.Provider>;
};

export default WorkOrderProvider;
