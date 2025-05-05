// import React, { useContext, useMemo, useState } from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { createContext } from 'react';
// import { getTypes } from 'services/type';

// const defaultValues = {
//   rawData: [],
//   filterdData: [],
//   statusFilter: '',
//   setStatusFilter: () => null,
//   entityFilter: [],
//   setEntityFilter: () => null
// };
// const TypeContext = createContext(defaultValues);

// export const useTypes = () => {
//   const context = useContext(TypeContext);
//   if (!context) {
//     throw new Error('useTypes must be used within an TypeProvider');
//   }
//   return context;
// };

// const TypeProvider = ({ children }) => {
//   const [statusFilter, setStatusFilter] = useState(defaultValues.statusFilter);
//   const [entityFilter, setEntityFilter] = useState(defaultValues.entityFilter);

//   const response = useQuery({
//     queryKey: ['types-list'],
//     queryFn: async () => {
//       return await getTypes();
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
//   return <TypeContext.Provider value={value}>{children}</TypeContext.Provider>;
// };

// export default TypeProvider;
