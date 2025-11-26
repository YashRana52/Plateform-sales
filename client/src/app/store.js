import { configureStore } from "@reduxjs/toolkit";
import listingReducers from "./features/listingSlice.js";
import chatReducer from "./features/chatSlice.js";

export const store = configureStore({
  reducer: {
    // Add reducers here
    listings: listingReducers,
    chat: chatReducer,
  },
});
