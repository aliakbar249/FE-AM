// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import { getWorkOrders } from 'services/work-order';

// export const fetchWorkOrders = createAsyncThunk(
//   'workOrders/fetchWorkOrders',
//   async () => {
//     const response = await getWorkOrders();
//     return response.data;
//   }
// );

// const initialState = {
//   data: [],
//   filteredData: [],
//   statusFilter: '',
//   countryFilter: '',
//   viewType: 'list',
//   viewEnum: { list: 'list', calender: 'calender' },
//   isPending: false
// };

// const workOrdersSlice = createSlice({
//   name: 'workOrders',
//   initialState,
//   reducers: {
//     setStatusFilter: (state, action) => {
//       state.statusFilter = action.payload;
//     },
//     setCountryFilter: (state, action) => {
//       state.countryFilter = action.payload;
//     },
//     setViewType: (state, action) => {
//       state.viewType = action.payload;
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchWorkOrders.pending, (state) => {
//         state.isPending = true;
//       })
//       .addCase(fetchWorkOrders.fulfilled, (state, action) => {
//         state.isPending = false;
//         state.data = action.payload;
//       })
//       .addCase(fetchWorkOrders.rejected, (state) => {
//         state.isPending = false;
//       });
//   }
// });

// export const { setStatusFilter, setCountryFilter, setViewType } = workOrdersSlice.actions;

// export default workOrdersSlice.reducer;
