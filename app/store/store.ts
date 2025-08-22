// store.ts
import { configureStore } from "@reduxjs/toolkit";
import registrationReducer from "./slices/registrationSlice";
import clinicOnboardingReducer from "./slices/clinicOnboardSlice";
import patientReducer from "./slices/patientSlice";
export const store = configureStore({
  reducer: {
    registration: registrationReducer,
    clinicOnboarding: clinicOnboardingReducer,
    patient: patientReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
