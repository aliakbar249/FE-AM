// import React, { useContext, useMemo, useState } from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { createContext } from 'react';

// // @project
// import { getAssets } from 'services/assets';

// const defaultValues = {
//   rawData: [],
//   filteredData: [],
//   statusFilter: '',
//   setStatusFilter: () => null,
//   typeFilter: [],
//   setTypeFilter: () => null,
//   safetyFilter: [],
//   setSafetyFilter: () => null,
//   meterFilter: [],
//   setMeterFilter: () => null,
//   locationFilter: [],
//   setLocationFilter: () => null
// };

// const LocationContext = createContext(defaultValues);

// export const useAssets = () => {
//   const context = useContext(LocationContext);
//   if (!context) {
//     throw new Error('useAssets must be used within an AssetsProvider');
//   }
//   return context;
// };

// const AssetsProvider = ({ children }) => {
//   const [statusFilter, setStatusFilter] = useState(defaultValues.statusFilter);
//   const [typeFilter, setTypeFilter] = useState(defaultValues.typeFilter);
//   const [safetyFilter, setSafetyFilter] = useState(defaultValues.safetyFilter);
//   const [meterFilter, setMeterFilter] = useState(defaultValues.meterFilter);
//   const [locationFilter, setLocationFilter] = useState(defaultValues.locationFilter);

//   const response = useQuery({
//     queryKey: ['assets-list'],
//     queryFn: async () => {
//       return await getAssets();
//     }
//   });

// // console.log('response.data:', response.data);
// // console.log('statusFilter:', statusFilter);

//   const filteredData = useMemo(() => {
//     if (
//       statusFilter === '' &&
//       typeFilter.length === 0 &&
//       safetyFilter.length === 0 &&
//       meterFilter.length === 0 &&
//       locationFilter.length === 0
//     ) {
//       return response.data;
//     }
//     console.log('locationFilter', locationFilter);
//     const typeFilterIdsArray = typeFilter.map((item) => item._id);

//     const matchesCriteria = (item) => {
//       const matchesStatus = statusFilter ? item.status === statusFilter : true;
//       const matchesType = typeFilter.length > 0 ? typeFilterIdsArray.includes(item.typeId) : true;
//       const matchesLocation = locationFilter ? locationFilter.includes(item.locId) : true;
//       console.log("logs start here")
//       console.log("ITEM STATUS why is this not called", matchesStatus);
//       console.log("STATUS FILTER whu is this not called", matchesLocation);
//       console.log("logs end here")
//       return matchesStatus && matchesType && matchesLocation;
//     };

//     const deepFilter = (data) => {
//       return data.filter((item) => {
//         const matches = matchesCriteria(item);

//         // If the item has children, recursively filter them
//         if (item.children && item.children.length > 0) {
//           const filteredChildren = deepFilter(item.children);
//           return matches || filteredChildren.length > 0;
//         }

//         return matches;
//       });
//     };

//     return response?.data ? deepFilter(response.data) : [];
//   }, [statusFilter, typeFilter, safetyFilter, meterFilter, locationFilter, response.data]);

//   const value = {
//     statusFilter,
//     setStatusFilter,
//     typeFilter,
//     setTypeFilter,
//     safetyFilter,
//     setSafetyFilter,
//     meterFilter,
//     setMeterFilter,
//     locationFilter,
//     setLocationFilter,
//     rawData: response.data ?? [],
//     filteredData: filteredData ?? [],
//     ...response
//   };

//   return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
// };

// export default AssetsProvider;
