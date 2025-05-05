// import React, { useContext, useMemo, useState } from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { createContext } from 'react';
// import { getItems } from 'services/item';

// const defaultValues = {
//   rawData: [],
//   filterdData: [],
//   statusFilter: '',
//   setStatusFilter: () => null,
//   countryFilter: '',
//   setCountryFilter: () => null,
//   isSparePart: '',
//   setIsSparePart: () => null,
//   isServiceItem: '',
//   setIsServiceItem: () => null
// };

// const ItemContext = createContext(defaultValues);

// export const useItem = () => {
//   const context = useContext(ItemContext);
//   if (!context) {
//     throw new Error('useItem must be used within an ItemProvider');
//   }
//   return context;
// };

// const ItemProvider = ({ children }) => {
//   const [statusFilter, setStatusFilter] = useState(defaultValues.statusFilter);
//   const [isSparePart, setIsSparePart] = useState(defaultValues.isSparePart);
//   const [isServiceItem, setIsServiceItem] = useState(defaultValues.isServiceItem);

//   const response = useQuery({
//     queryKey: ['items-list'],
//     queryFn: async () => {
//       return await getItems();
//     }
//   });

//   const filteredData = useMemo(() => {
//     if (statusFilter === '' && !isSparePart && !isServiceItem) return response.data;

//     return response.data.filter((item) => {
//       const matchesStatus = statusFilter ? item.status === statusFilter : true;
//       const matchesIsSparePart = isSparePart ? item.isSparePart === isSparePart : true;
//       const matchesIsServiceItem = isServiceItem ? item.isServiceItem === isServiceItem : true;

//       return matchesStatus && matchesIsSparePart && matchesIsServiceItem;
//     });
//   }, [statusFilter, isSparePart, isServiceItem, response.data]);

//   const value = {
//     statusFilter,
//     setStatusFilter,
//     isSparePart,
//     setIsSparePart,
//     isServiceItem,
//     setIsServiceItem,
//     rawData: response.data ?? [],
//     filterdData: filteredData ?? [],
//     ...response
//   };
//   return <ItemContext.Provider value={value}>{children}</ItemContext.Provider>;
// };

// export default ItemProvider;
