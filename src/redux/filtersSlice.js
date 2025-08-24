import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  location: "",
  type: "",
  features: {
    AC: false,
    kitchen: false,
    bathroom: false,
    TV: false,
    radio: false,
    refrigerator: false,
    microwave: false,
    gas: false,
    water: false,
  },
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setLocation: (s, { payload }) => {
      s.location = payload;
    },
    setType: (s, { payload }) => {
      s.type = payload;
    },
    toggleFeature: (s, { payload }) => {
      s.features[payload] = !s.features[payload];
    },
    resetFilters: () => initialState,
  },
});

export const { setLocation, setType, toggleFeature, resetFilters } =
  filtersSlice.actions;
export default filtersSlice.reducer;
