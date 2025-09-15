import { configureStore } from "@reduxjs/toolkit";
import registrationReducer from "./slices/registrationSlice";
import clinicOnboardingReducer from "./slices/clinicOnboardSlice";
import patientReducer from "./slices/patientSlice";
import otpReducer from "./slices/otpSlice"; // ✅ import the OTP slice
import loginReducer from "./slices/loginSlice";
import clinicReducer from "./slices/clinicSlice";
import medicalStaffReducer from "./slices/medicalStaffSlice";
import serviceReducer from "./slices/serviceSlice";

export const store = configureStore({
  reducer: {
    registration: registrationReducer,
    clinicOnboarding: clinicOnboardingReducer,
    patient: patientReducer,
    otp: otpReducer, // ✅ add it here
    login: loginReducer,
    clinic: clinicReducer,
    medicalStaff: medicalStaffReducer,
    service: serviceReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
