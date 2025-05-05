// import React, { useContext, useMemo, useState } from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { createContext } from 'react';
// import { getUnits } from 'services/measurement-unit';

// const defaultValues = {
//   rawData: [],
//   filterdData: [],
//   statusFilter: '',
//   setStatusFilter: () => null,
//   codeFilter: [],
//   setCodeFilter: () => null
// };
// const UnitContext = createContext(defaultValues);

// export const useUnit = () => {
//   const context = useContext(UnitContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };

// const StatusProvider = ({ children }) => {
//   const [statusFilter, setStatusFilter] = useState(defaultValues.statusFilter);
//   const [codeFilter, setCodeFilter] = useState(defaultValues.codeFilter);

//   const response = useQuery({
//     queryKey: ['units-list'],
//     queryFn: async () => {
//       return await getUnits();
//     }
//   });

//   const filteredData = useMemo(() => {
//     if (!response?.data) return []; // Ensure response data exists

//     // Return all data if no filters are applied
//     if (statusFilter === '' && codeFilter.length === 0) return response.data;

//     // Extract the code values from the codeFilter array
//     const codeValues = codeFilter.map((filter) => filter.code);

//     // Filter the data based on statusFilter and codeFilter
//     return response.data.filter((item) => {
//       const matchesStatus = statusFilter ? item.status === statusFilter : true;
//       const matchesCode = codeValues.length > 0 ? codeValues.includes(item.code) : true;
//       return matchesStatus && matchesCode;
//     });
//   }, [statusFilter, codeFilter, response.data]);

//   const value = {
//     statusFilter,
//     setStatusFilter,
//     codeFilter,
//     setCodeFilter,
//     rawData: response.data ?? [],
//     filterdData: filteredData,
//     ...response
//   };
//   return <UnitContext.Provider value={value}>{children}</UnitContext.Provider>;
// };

// export default StatusProvider;
