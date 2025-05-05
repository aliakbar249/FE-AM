import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getJobPlans } from 'services/job-plan'; // Replace with your actual API call

// Async thunk to fetch job plan data
export const fetchJobPlans = createAsyncThunk('jobPlan/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // Check if data is already fetched
  if (state.jobPlan.isFetched) {
    console.log('Using cached job plan data...');
    return state.jobPlan.data; // Return cached data
  }

  try {
    console.log('Fetching job plan data from API...');
    const response = await getJobPlans(); // API call
    return response;
  } catch (error) {
    console.error('Error fetching job plans:', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch job plans');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
  isFetched: false, // Cache flag
};

const jobPlanSlice = createSlice({
  name: 'jobPlan',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobPlans.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchJobPlans.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.isFetched = true; // Mark data as fetched
      })
      .addCase(fetchJobPlans.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const selectJobPlanData = (state) => state.jobPlan.data;
export const selectJobPlanLoading = (state) => state.jobPlan.loading;

export default jobPlanSlice.reducer;