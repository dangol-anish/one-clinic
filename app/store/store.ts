import { configureStore } from "@reduxjs/toolkit";
import registrationReducer from "./slices/registrationSlice";
import loginReducer from "./slices/loginSlice";
import otpReducer from "./slices/otpSlice";
import clinicOnboardReducer from "./slices/clinicOnboardSlice";
import serviceReducer from "./slices/serviceSlice";
import medicalStaffReducer from "./slices/medicalStaffSlice";
import patientReducer from "./slices/patientSlice";
import clinicReducer from "./slices/clinicSlice";
import logoutReducer from "./slices/logoutSlice";
import dashboardReducer from "./slices/dashboardSlice";

export const store = configureStore({
  reducer: {
    registration: registrationReducer,
    login: loginReducer,
    otp: otpReducer,
    clinicOnboard: clinicOnboardReducer,
    service: serviceReducer,
    medicalStaff: medicalStaffReducer,
    patient: patientReducer,
    clinic: clinicReducer,
    logout: logoutReducer,
    dashboard: dashboardReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;