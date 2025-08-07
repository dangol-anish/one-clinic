// store.ts
import { configureStore } from "@reduxjs/toolkit";
import registrationReducer from "./slices/registrationSlice";
import clinicOnboardingReducer from "./slices/clinicOnboardSlice";

export const store = configureStore({
  reducer: {
    registration: registrationReducer,
    clinicOnboarding: clinicOnboardingReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
