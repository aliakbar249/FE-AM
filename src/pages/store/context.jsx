// import React, { useContext, useMemo, useState } from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { createContext } from 'react';
// import { getStores } from 'services/store';

// const defaultValues = {
//   rawData: [],
//   filterdData: [],
//   statusFilter: '',
//   setStatusFilter: () => null,
//   entityFilter: '',
//   setEntityFilter: () => null
// };
// const StoreContext = createContext(defaultValues);

// export const useStore = () => {
//   const context = useContext(StoreContext);
//   if (!context) {
//     throw new Error('useStore must be used within an StoreProvider');
//   }
//   return context;
// };

// const StoreProvider = ({ children }) => {
//   const [statusFilter, setStatusFilter] = useState(defaultValues.statusFilter);
//   const [entityFilter, setEntityFilter] = useState(defaultValues.entityFilter);

//   const response = useQuery({
//     queryKey: ['stores-list'],
//     queryFn: async () => {
//       return await getStores();
//     }
//   });

//   const filterdData = useMemo(() => {
//     if (statusFilter === '' && entityFilter === '') return response.data;

//     return response.data.filter((item) => {
//       const matchesStatus = statusFilter ? item.status === statusFilter : true;
//       const matchesEntity = entityFilter ? item.entity === entityFilter : true;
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
//   return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
// };

// export default StoreProvider;
