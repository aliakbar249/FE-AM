import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getWorkOrders } from 'services/work-order';

// Thunk to fetch work orders
export const fetchWorkOrders = createAsyncThunk('workOrders/fetchWorkOrders', async (_, { getState, rejectWithValue }) => {
  try {
    const state = getState();
    const { lastFetched, data } = state.workOrders;

    // If we have data and it's less than 5 minutes old, return cached data
    if (data && data.length > 0 && lastFetched && Date.now() - lastFetched < 5 * 60 * 1000) {
      return data;
    }

    const response = await getWorkOrders();
    return response;
  } catch (error) {
    console.error('Work Orders: Fetch failed', error);
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch work orders');
  }
});

const initialState = {
  data: [],
  isPending: false,
  error: null,
  viewType: 'list',
  lastFetched: null,
  lastGenerated: null,
  codeFilter: [],
  priorityFilter: [],
  statusFilter: '',
  viewEnum: {
    list: 'list',
    calendar: 'calendar'
  }
};

const workOrdersSlice = createSlice({
  name: 'workOrders',
  initialState,
  reducers: {
    setCodeFilter: (state, action) => {
      state.codeFilter = action.payload;
    },
    setPriorityFilter: (state, action) => {
      state.priorityFilter = action.payload;
    },
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
    setViewType: (state, action) => {
      state.viewType = action.payload;
    },
    invalidateCache: (state) => {
      state.lastFetched = null;
    },
    setLastGenerated: (state, action) => {
      state.lastGenerated = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWorkOrders.pending, (state) => {
        state.isPending = true;
        state.error = null;
      })
      .addCase(fetchWorkOrders.fulfilled, (state, action) => {
        state.data = action.payload;
        state.isPending = false;
        state.lastFetched = Date.now();
        state.lastGenerated = null; // Reset lastGenerated after fetching
      })
      .addCase(fetchWorkOrders.rejected, (state, action) => {
        state.isPending = false;
        state.error = action.payload;
      });
  }
});

export const { setViewType, invalidateCache, setCodeFilter, setStatusFilter, setPriorityFilter, setLastGenerated } = workOrdersSlice.actions;

export const selectWorkOrders = (state) => state.workOrders.data;
export const selectIsLoading = (state) => state.workOrders.isPending;

export const selectWorkOrdersFilters = (state) => ({
  codeFilter: state.workOrders.codeFilter,
  priorityFilter: state.workOrders.priorityFilter,
  statusFilter: state.workOrders.statusFilter
});

export const selectFilteredWorkOrders = (state) => {
  const { data, codeFilter, priorityFilter, statusFilter } = state.workOrders;

  if (!data) return [];

  if (codeFilter.length === 0 && priorityFilter.length === 0 && !statusFilter) {
    return data;
  }

  return data.filter((item) => {
    const matchesCode = codeFilter.length === 0 || codeFilter.some((filter) => filter.code === item.workorder_no);
    const matchesPriority = priorityFilter.length === 0 || priorityFilter.some((filter) => filter.name === item.priority);
    const matchesStatus = !statusFilter || item.status === statusFilter;

    return matchesCode && matchesPriority && matchesStatus;
  });
};

export default workOrdersSlice.reducer;
