import React, { useContext, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { createContext } from 'react';

// @project
import { getLocations } from 'services/location';

const defaultValues = {
  rawData: [],
  filteredData: [],
  statusFilter: '',
  setStatusFilter: () => null,
  typeFilter: '',
  setTypeFilter: () => null,
  safetyFilter: '',
  setSafetyFilter: () => null,
  meterFilter: '',
  setMeterFilter: () => null
};

const LocationContext = createContext(defaultValues);

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within an LocationProvider');
  }
  return context;
};

const LocationProvider = ({ children }) => {
  const [statusFilter, setStatusFilter] = useState(defaultValues.statusFilter);
  const [typeFilter, setTypeFilter] = useState(defaultValues.typeFilter);
  const [safetyFilter, setSafetyFilter] = useState(defaultValues.safetyFilter);
  const [meterFilter, setMeterFilter] = useState(defaultValues.meterFilter);

  const response = useQuery({
    queryKey: ['locations-list'],
    queryFn: async () => {
      return await getLocations();
    }
  });

  const filteredData = useMemo(() => {
    if (statusFilter === '' && typeFilter === '' && safetyFilter === '' && meterFilter === '') {
      return response.data;
    }

    return response.data.filter((item) => {
      const matchesStatus = statusFilter ? item.status === statusFilter : true;
      const matchesType = typeFilter ? item.typeId === typeFilter : true;
      const matchesSafety = safetyFilter ? item.safetyTypeId === safetyFilter : true;
      const matchesMeter = meterFilter ? item.locMeterId === meterFilter : true;

      return matchesStatus && matchesType && matchesSafety && matchesMeter;
    });
  }, [statusFilter, typeFilter, safetyFilter, meterFilter, response.data]);

  const value = {
    statusFilter,
    setStatusFilter,
    typeFilter,
    setTypeFilter,
    safetyFilter,
    setSafetyFilter,
    meterFilter,
    setMeterFilter,

    rawData: response.data ?? [],
    filteredData: filteredData ?? [],
    ...response
  };

  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
};

export default LocationProvider;
