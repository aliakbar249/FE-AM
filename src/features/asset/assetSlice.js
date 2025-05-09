import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getAssets } from 'services/assets';

const persistIsFetched = (value) => {
  localStorage.setItem('assetIsFetched', JSON.stringify(value));
};

const getPersistedIsFetched = () => {
  const value = localStorage.getItem('assetIsFetched');
  return value ? JSON.parse(value) : false;
};

export const fetchAssets = createAsyncThunk('asset/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();
  if (state.asset.isFetched && state.asset.data.length > 0 && state.asset.lastFetched && (Date.now() - state.asset.lastFetched < 5 * 60 * 1000)) {
    console.log('Using cached asset data...');
    return state.asset.data;
  }

  try {
    console.log('Fetching asset data from API...');
    const data = await getAssets();
    // Sort data by createdAt in descending order (newest first)
    const sortedData = [...data].sort((a, b) => {
      const dateA = new Date(a.createdAt || a.updatedAt);
      const dateB = new Date(b.createdAt || b.updatedAt);
      return dateB - dateA;
    });
    return sortedData;
  } catch (error) {
    console.error('Error fetching assets:', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch assets');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
  isFetched: getPersistedIsFetched(),
  lastFetched: null,

  locationFilter: [],
  statusFilter: '',
  typeFilter: [],
  safetyFilter: [],
  meterFilter: []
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
    invalidateCache: (state) => {
      console.log('Assets: Cache invalidated');
      state.lastFetched = null;
      state.isFetched = false;
      persistIsFetched(false);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAssets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAssets.fulfilled, (state, action) => {
        state.loading = false;
        // Sort data by createdAt in descending order (newest first)
        state.data = [...action.payload].sort((a, b) => {
          const dateA = new Date(a.createdAt || a.updatedAt);
          const dateB = new Date(b.createdAt || b.updatedAt);
          return dateB - dateA;
        });
        state.isFetched = true;
        state.lastFetched = Date.now();
        persistIsFetched(true);
        console.log('Assets fetched and stored in Redux state:', state.data);
      })
      .addCase(fetchAssets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        console.error('Fetch Assets Failed:', action.payload);
      });
  }
});

export const { setLocationFilter, setStatusFilter, setTypeFilter, setSafetyFilter, setMeterFilter, invalidateCache } = assetSlice.actions;

export const selectAssetFilters = (state) => ({
  locationFilter: state.asset.locationFilter,
  statusFilter: state.asset.statusFilter,
  typeFilter: state.asset.typeFilter,
  safetyFilter: state.asset.safetyFilter,
  meterFilter: state.asset.meterFilter
});

export const selectAssetData = (state) => state.asset.data;
export const selectAssetLoading = (state) => state.asset.loading;
export const selectAssetError = (state) => state.asset.error;

export const selectFilteredAssets = (state) => {
  const { data, statusFilter, typeFilter, safetyFilter, locationFilter } = state.asset;

  if (!data) return [];

  if (statusFilter === '' && typeFilter.length === 0 && safetyFilter.length === 0 && locationFilter.length === 0) {
    return data;
  }

  const typeFilterIdsArray = typeFilter.map((item) => item._id);
  const safetyFilterIdsArray = safetyFilter.map((item) => item._id);

  const matchesCriteria = (item) => {
    const matchesStatus = statusFilter ? item.status?.toLowerCase() === statusFilter.toLowerCase() : true;

    const matchesType = typeFilter.length > 0 ? typeFilterIdsArray.includes(item.typeId) : true;

    const matchesLocation = locationFilter.length > 0 ? locationFilter.includes(item.locId) : true;

    const matchesSafety = safetyFilter.length > 0 ? safetyFilterIdsArray.includes(item.safetyId) : true;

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
