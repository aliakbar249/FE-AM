// import React, { useContext, useMemo, useState } from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { createContext } from 'react';
// import { getSafties } from 'services/safety';

// const defaultValues = {
//   rawData: [],
//   filterdData: [],
//   statusFilter: null,
//   setStatusFilter: () => null
// };
// const SafetyContext = createContext(defaultValues);

// export const useSafety = () => {
//   const context = useContext(SafetyContext);
//   if (!context) {
//     throw new Error('useSafety must be used within an SafetyProvider');
//   }
//   return context;
// };

// const TypeProvider = ({ children }) => {
//   const [statusFilter, setStatusFilter] = useState(defaultValues.statusFilter);

//   const response = useQuery({
//     queryKey: ['safety-list'],
//     queryFn: async () => {
//       return await getSafties();
//     }
//   });

//   const filterdData = useMemo(() => {
//     if (!statusFilter) return response.data;

//     return response.data.filter((item) => item.status === statusFilter);
//   }, [statusFilter, response.data]);

//   const value = {
//     statusFilter,
//     setStatusFilter,
//     rawData: response.data ?? [],
//     filterdData: filterdData ?? [],
//     ...response
//   };
//   return <SafetyContext.Provider value={value}>{children}</SafetyContext.Provider>;
// };

// export default TypeProvider;
