// import React, { useContext, useMemo, useState } from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { createContext } from 'react';
// import { getStatuses } from 'services/status';

// const defaultValues = {
//   rawData: [],
//   filterdData: [],
//   statusFilter: '',
//   setStatusFilter: () => null,
//   entityFilter: [],
//   setEntityFilter: () => null
// };
// const StatusContext = createContext(defaultValues);

// export const useStatus = () => {
//   const context = useContext(StatusContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };

// const StatusProvider = ({ children }) => {
//   const [statusFilter, setStatusFilter] = useState(defaultValues.statusFilter);
//   const [entityFilter, setEntityFilter] = useState(defaultValues.entityFilter);

//   const response = useQuery({
//     queryKey: ['status-list'],
//     queryFn: async () => {
//       return await getStatuses();
//     }
//   });

//   const filterdData = useMemo(() => {
//     if (statusFilter === '' && entityFilter.length === 0) return response.data;

//     return response.data.filter((item) => {
//       const matchesStatus = statusFilter ? item.status === statusFilter : true;
//       const matchesEntity = entityFilter.length > 0 ? entityFilter.includes(item.entity) : true;
//       return matchesStatus && matchesEntity;
//     });
//   }, [statusFilter, entityFilter, response.data]);

//   const value = {
//     statusFilter,
//     setStatusFilter,
//     entityFilter,
//     setEntityFilter,
//     rawData: response.data ?? [],
//     filterdData: filterdData ?? [],
//     ...response
//   };
//   return <StatusContext.Provider value={value}>{children}</StatusContext.Provider>;
// };

// export default StatusProvider;
