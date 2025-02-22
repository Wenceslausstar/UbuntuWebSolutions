import { configureStore } from "@reduxjs/toolkit";
import exampleReducer from "./slices/exampleSlice"; // Import the example slice
// Removed chatSlice import as it is no longer needed

export const store = configureStore({
  reducer: {
    example: exampleReducer, // Add the example slice as a reducer
  },
});
