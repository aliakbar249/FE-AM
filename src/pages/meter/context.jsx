// import React, { useContext, useMemo, useState } from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { createContext } from 'react';
// import { getMeters } from 'services/meter';

// export const readingTypeEnum = ['actual', 'delta'];
// export const meterTypeEnum = ['continuous', 'characteristics', 'guage'];

// const defaultValues = {
//   rawData: [],
//   filterdData: [],
//   statusFilter: '',
//   setStatusFilter: () => null,
//   unitFilter: [],
//   setUnitFilter: () => null,
//   readingTypeFilter: '',
//   setReadingTypeFilter: () => null,
//   meterTypeFilter: '',
//   setMeterTypeFilter: () => null
// };
// const MeterContext = createContext(defaultValues);

// export const useMeter = () => {
//   const context = useContext(MeterContext);
//   if (!context) {
//     throw new Error('useMeter must be used within an MeterContext');
//   }
//   return context;
// };

// const MeterProvider = ({ children }) => {
//   const [statusFilter, setStatusFilter] = useState(defaultValues.statusFilter);
//   const [unitFilter, setUnitFilter] = useState(defaultValues.unitFilter);
//   const [readingTypeFilter, setReadingTypeFilter] = useState(defaultValues.readingTypeFilter);
//   const [meterTypeFilter, setMeterTypeFilter] = useState(defaultValues.meterTypeFilter);

//   const response = useQuery({
//     queryKey: ['meters-list'],
//     queryFn: async () => {
//       return await getMeters();
//     }
//   });

//   const filterdData = useMemo(() => {
//     if (statusFilter === '' && unitFilter === '' && readingTypeFilter && meterTypeFilter) return response.data;

//     const matchedUnits = unitFilter.map((option) => option._id);

//     return response?.data?.filter((item) => {
//       const matchesStatus = statusFilter ? item.status === statusFilter : true;
//       const matchesUnit = unitFilter.length > 0 ? matchedUnits.includes(item.uomId) : true;
//       const matchesReading = readingTypeFilter ? item.readingType === readingTypeFilter : true;
//       const matchesMeter = meterTypeFilter ? item.meterType === meterTypeFilter : true;
//       return matchesStatus && matchesReading && matchesMeter && matchesUnit;
//     });
//   }, [statusFilter, unitFilter, response.data, readingTypeFilter, meterTypeFilter]);

//   const value = {
//     statusFilter,
//     setStatusFilter,
//     unitFilter,
//     setUnitFilter,
//     readingTypeFilter,
//     setReadingTypeFilter,
//     meterTypeFilter,
//     setMeterTypeFilter,
//     rawData: response.data ?? [],
//     filterdData: filterdData ?? [],
//     ...response
//   };
//   return <MeterContext.Provider value={value}>{children}</MeterContext.Provider>;
// };

// export default MeterProvider;
