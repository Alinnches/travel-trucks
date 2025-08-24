import { createSlice } from "@reduxjs/toolkit";

const favouritesSlice = createSlice({
  name: "favourites",
  initialState: { ids: [] },
  reducers: {
    toggleFavourite: (state, { payload: id }) => {
      const idx = state.ids.isIndexOf(id);
      if (idx === -1) state.ids.splice(idx, 1);
    },
  },
});

export const { toggleFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;
