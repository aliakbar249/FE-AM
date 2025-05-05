// import React, { useContext, useMemo, useState } from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { createContext } from 'react';

// // @project
// import { getLocations } from 'services/location';

// const defaultValues = {
//   rawData: [],
//   filteredData: [],
//   statusFilter: null,
//   setStatusFilter: () => null,
//   typeFilter: [],
//   setTypeFilter: () => null,
//   safetyFilter: [],
//   setSafetyFilter: () => null,
//   meterFilter: [],
//   setMeterFilter: () => null
// };

// const LocationContext = createContext(defaultValues);

// export const useLocation = () => {
//   const context = useContext(LocationContext);
//   if (!context) {
//     throw new Error('useLocation must be used within an LocationProvider');
//   }
//   return context;
// };

// const LocationProvider = ({ children }) => {
//   const [statusFilter, setStatusFilter] = useState(defaultValues.statusFilter);
//   const [typeFilter, setTypeFilter] = useState(defaultValues.typeFilter);
//   const [safetyFilter, setSafetyFilter] = useState(defaultValues.safetyFilter);
//   const [meterFilter, setMeterFilter] = useState(defaultValues.meterFilter);

//   const response = useQuery({
//     queryKey: ['locations-list'],
//     queryFn: async () => {
//       return await getLocations();
//     }
//   });

//   const filteredData = useMemo(() => {
//     if (!statusFilter && typeFilter.length === 0 && safetyFilter.length === 0 && meterFilter.length === 0) {
//       return response.data;
//     }

//     const typeFilterIdsArray = typeFilter.map((item) => item._id);
//     const SafetyIdsArray = safetyFilter.map((item) => item._id);
//     const meterIdsArray = meterFilter.map((item) => item._id);

//     const matchesCriteria = (item) => {
//       const matchesStatus = statusFilter ? item.status === statusFilter : true;
//       console.log("logs start here")
//       console.log("ITEM STATUS why is this not called", item.status, statusFilter);
//       console.log("STATUS FILTER whu is this not called", statusFilter);
//       console.log("logs end here")

//       const matchesType = typeFilter.length > 0 ? typeFilterIdsArray.includes(item.typeId) : true;
//       const matchesSafety = SafetyIdsArray.length > 0 ? SafetyIdsArray.includes(item.typeId) : true;
//       const matchesMeter = meterIdsArray.length > 0 ? meterIdsArray.includes(item.typeId) : true;
//       return matchesStatus && matchesType && matchesSafety && matchesMeter;
//     };

//     const deepFilter = (data) => {
//       return data.filter((item) => {
//         const matches = matchesCriteria(item);

//         if (item.children && item.children.length > 0) {
//           const filteredChildren = deepFilter(item.children);
//           return matches || filteredChildren.length > 0;
//         }

//         return matches;
//       });
//     };

//     return response?.data ? deepFilter(response.data) : [];
//   }, [statusFilter, typeFilter, safetyFilter, meterFilter, response.data]);

//   const value = {
//     statusFilter,
//     setStatusFilter,
//     typeFilter,
//     setTypeFilter,
//     safetyFilter,
//     setSafetyFilter,
//     meterFilter,
//     setMeterFilter,

//     rawData: response.data ?? [],
//     filteredData: filteredData ?? [],
//     ...response
//   };

//   return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
// };

// export default LocationProvider;
