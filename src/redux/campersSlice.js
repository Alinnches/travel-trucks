import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchCampers, fetchCamperById } from "../api/campers";

export const loadCampers = createAsyncThunk(
  "campers/loadCampers",
  async (_, { getState, rejectWithValue }) => {
    const { campers, filters } = getState();
    try {
      const data = await fetchCampers({
        page: campers.page,
        limit: campers.limit,
      });

      const filtered = data.items.filter((camper) => {
        if (
          filters.location &&
          !camper.location
            .toLowerCase()
            .includes(filters.location.toLowerCase())
        )
          return false;
        if (filters.type && camper.form !== filters.type) return false;

        for (const [feature, enabled] of Object.entries(filters.features)) {
          if (enabled && !camper[feature]) return false;
        }

        return true;
      });

      return { items: filtered, total: filtered.length };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const refreshCampers = () => async (dispatch) => {
  dispatch(campersSlice.actions.resetList());
  await dispatch(loadCampers());
};

export const loadCamperById = createAsyncThunk(
  "campers/loadCamperById",
  async (id, { rejectWithValue }) => {
    try {
      return await fetchCamperById(id);
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

const campersSlice = createSlice({
  name: "campers",
  initialState: {
    items: [],
    page: 1,
    limit: 8,
    hasMore: true,
    current: null,
    loading: false,
    error: null,
  },
  reducers: {
    resetList: (s) => {
      s.items = [];
      s.page = 1;
      s.hasMore = true;
      s.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadCampers.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(loadCampers.fulfilled, (s, { payload }) => {
        s.loading = false;
        const newItems = payload?.items || [];

        if (newItems.length === 0 || newItems.length < s.limit) {
          s.hasMore = false;
        }

        s.items.push(...newItems);
        s.page += 1;
      })
      .addCase(loadCampers.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload || "Error";
      })
      .addCase(loadCamperById.pending, (s) => {
        s.current = null;
        s.loading = true;
        s.error = null;
      })
      .addCase(loadCamperById.fulfilled, (s, { payload }) => {
        s.loading = false;
        s.current = payload;
      })
      .addCase(loadCamperById.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload || "Error";
      });
  },
});

export const { resetList } = campersSlice.actions;
export default campersSlice.reducer;
