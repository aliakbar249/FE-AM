import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getAssets } from 'services/assets';


const persistIsFetched = (value) => {
  localStorage.setItem('assetIsFetched', JSON.stringify(value));
};


const getPersistedIsFetched = () => {
  const value = localStorage.getItem('assetIsFetched');
  return value ? JSON.parse(value) : false;
};


export const fetchAssets = createAsyncThunk(
  'asset/fetchAll',
  async (_, thunkAPI) => {
    const state = thunkAPI.getState();
    if (state.asset.isFetched && state.asset.data.length > 0) {
      console.log('Using cached asset data...');
      return state.asset.data; // Use cached data
    }

    try {
      console.log('Fetching asset data from API...');
      const data = await getAssets();
      return data;
    } catch (error) {
      console.error('Error fetching assets:', error);
      return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch assets');
    }
  }
);

const initialState = {
  data: [],
  loading: false,
  error: null,
  isFetched: getPersistedIsFetched(), // Retrieve persisted isFetched flag

  // Filters
  locationFilter: [],
  statusFilter: '',
  typeFilter: [],
  safetyFilter: [],
  meterFilter: [],
};

const assetSlice = createSlice({
  name: 'asset',
  initialState,
  reducers: {
    setLocationFilter: (state, action) => {
      state.locationFilter = action.payload;
    },
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
    setTypeFilter: (state, action) => {
      state.typeFilter = action.payload;
    },
    setSafetyFilter: (state, action) => {
      state.safetyFilter = action.payload;
    },
    setMeterFilter: (state, action) => {
      state.meterFilter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAssets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAssets.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.isFetched = true; 
        persistIsFetched(true); 
        console.log('Assets fetched and stored in Redux state:', state.data); 
      })
      .addCase(fetchAssets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        console.error('Fetch Assets Failed:', action.payload); 
      });
  },
});

export const {
  setLocationFilter,
  setStatusFilter,
  setTypeFilter,
  setSafetyFilter,
  setMeterFilter,
} = assetSlice.actions;

export const selectAssetFilters = (state) => ({
  locationFilter: state.asset.locationFilter,
  statusFilter: state.asset.statusFilter,
  typeFilter: state.asset.typeFilter,
  safetyFilter: state.asset.safetyFilter,
  meterFilter: state.asset.meterFilter,
});

export const selectAssetData = (state) => state.asset.data;
export const selectAssetLoading = (state) => state.asset.loading;
export const selectAssetError = (state) => state.asset.error;

export const selectFilteredAssets = (state) => {
  const { data, statusFilter, typeFilter, safetyFilter, locationFilter } = state.asset;

  if (!data) return [];

  if (
    statusFilter === '' &&
    typeFilter.length === 0 &&
    safetyFilter.length === 0 &&
    locationFilter.length === 0
  ) {
    return data;
  }

  const typeFilterIdsArray = typeFilter.map((item) => item._id);
  const safetyFilterIdsArray = safetyFilter.map((item) => item._id);

  const matchesCriteria = (item) => {
    // Convert both to lowercase for case-insensitive comparison
    const matchesStatus = statusFilter 
      ? item.status?.toLowerCase() === statusFilter.toLowerCase() 
      : true;
    
    const matchesType = typeFilter.length > 0 
      ? typeFilterIdsArray.includes(item.typeId) 
      : true;
    
    const matchesLocation = locationFilter.length > 0 
      ? locationFilter.includes(item.locId) 
      : true;
    
    const matchesSafety = safetyFilter.length > 0 
      ? safetyFilterIdsArray.includes(item.safetyId) 
      : true;

    // Debug logging
    console.log('Filtering item:', {
      item,
      matchesStatus,
      matchesType,
      matchesLocation,
      matchesSafety,
      statusFilter,
      typeFilterIdsArray,
      locationFilter,
      safetyFilterIdsArray
    });
    
    return matchesStatus && matchesType && matchesLocation && matchesSafety;
  };

  const filteredData = data.filter(matchesCriteria);
  console.log('Filtered results:', filteredData);
  return filteredData;
};

export default assetSlice.reducer;