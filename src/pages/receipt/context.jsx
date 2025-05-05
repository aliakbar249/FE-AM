// import React, { useContext, useMemo, useState } from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { createContext } from 'react';
// import { getReceipts } from 'services/receipt';

// const defaultValues = {
//   rawData: [],
//   filterdData: [],
//   statusFilter: '',
//   setStatusFilter: () => null,
//   entityFilter: '',
//   setEntityFilter: () => null
// };
// const ReceiptContext = createContext(defaultValues);

// export const useReceipt = () => {
//   const context = useContext(ReceiptContext);
//   if (!context) {
//     throw new Error('useReceipt must be used within an ReceiptProvider');
//   }
//   return context;
// };

// const ReceiptProvider = ({ children }) => {
//   const [statusFilter, setStatusFilter] = useState(defaultValues.statusFilter);
//   const [entityFilter, setEntityFilter] = useState(defaultValues.entityFilter);

//   const response = useQuery({
//     queryKey: ['receipt-list'],
//     queryFn: async () => {
//       return await getReceipts();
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
//   return <ReceiptContext.Provider value={value}>{children}</ReceiptContext.Provider>;
// };

// export default ReceiptProvider;
