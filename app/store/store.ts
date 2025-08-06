// store.ts
import { configureStore } from "@reduxjs/toolkit";
import registrationReducer from "./slices/registrationSlice";

export const store = configureStore({
  reducer: {
    registration: registrationReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
