// preventiveMaintenanceSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getPreventiveMaintenance } from 'services/pm';

export const fetchPreventiveMaintenance = createAsyncThunk(
  'preventiveMaintenance/fetchPreventiveMaintenance',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState();
      const { lastFetched, data } = state.preventiveMaintenance;

      // If we have data and it's less than 5 minutes old, return cached data
      if (data && data.length > 0 && lastFetched && Date.now() - lastFetched < 5 * 60 * 1000) {
        return data;
      }

      const response = await getPreventiveMaintenance();
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch preventive maintenance data');
    }
  }
);

const initialState = {
  data: [],
  isPending: false,
  error: null,
  lastFetched: null,
  loaded: false,
  codeFilter: [],
  priorityFilter: [],
  generatedStatusFilter: ''
};

const preventiveMaintenanceSlice = createSlice({
  name: 'preventiveMaintenance',
  initialState,
  reducers: {
    invalidateCache: (state) => {
      state.lastFetched = null;
    },
    setCodeFilter: (state, action) => {
      state.codeFilter = action.payload;
    },
    setPriorityFilter: (state, action) => {
      state.priorityFilter = action.payload;
    },
    setGeneratedStatusFilter: (state, action) => {
      state.generatedStatusFilter = action.payload;
    },
    updateGeneratedStatus: (state, action) => {
      const { pm_id } = action.payload;
      const index = state.data.findIndex((item) => item._id === pm_id);
      if (index !== -1) {
        state.data[index].generated_status =true; 
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPreventiveMaintenance.pending, (state) => {
        state.isPending = true;
        state.error = null;
      })
      .addCase(fetchPreventiveMaintenance.fulfilled, (state, action) => {
        state.data = action.payload;
        state.isPending = false;
        state.lastFetched = Date.now();
        state.loaded = true;
      })
      .addCase(fetchPreventiveMaintenance.rejected, (state, action) => {
        state.isPending = false;
        state.error = action.payload;
      });
  }
});

export const { invalidateCache, setCodeFilter, setPriorityFilter, setGeneratedStatusFilter, updateGeneratedStatus } = preventiveMaintenanceSlice.actions;

export const selectPreventiveMaintenanceData = (state) => state.preventiveMaintenance.data;
export const selectPreventiveMaintenanceLoading = (state) => state.preventiveMaintenance.isPending;
export const selectPreventiveMaintenanceLoaded = (state) => state.preventiveMaintenance.loaded;

export const selectPreventiveMaintenanceFilters = (state) => ({
  codeFilter: state.preventiveMaintenance.codeFilter,
  priorityFilter: state.preventiveMaintenance.priorityFilter,
  generatedStatusFilter: state.preventiveMaintenance.generatedStatusFilter
});

export const selectFilteredPreventiveMaintenance = (state) => {
  const { data, codeFilter, priorityFilter, generatedStatusFilter } = state.preventiveMaintenance;

  if (!data) return [];

  if (codeFilter.length === 0 && priorityFilter.length === 0 && !generatedStatusFilter) {
    return data;
  }

  return data.filter((item) => {
    const matchesCode = codeFilter.length === 0 || codeFilter.some((filter) => filter.code === item.pm_no);
    const matchesPriority = priorityFilter.length === 0 || priorityFilter.some((filter) => filter.name === item.priority);
    const matchesGeneratedStatus =
      !generatedStatusFilter ||
      (generatedStatusFilter === 'generated' && (item.generated_status === '1' || item.generated_status === true)) ||
      (generatedStatusFilter === 'not_generated' && item.generated_status !== '1' && item.generated_status !== true);

    return matchesCode && matchesPriority && matchesGeneratedStatus;
  });
};

export default preventiveMaintenanceSlice.reducer;
