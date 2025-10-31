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
import appointmentBookingReducer from "./slices/appointmentBookingSlice";
import appointmentReducer from "./slices/appointmentSlice";
import appointmentDetailsReducer from "./slices/appointmentDetailsSlice";
import calendarReducer from "./slices/calendarSlice";
import managementTeamReducer from "./slices/managementTeamSlice";
import patientAuthReducer from "./slices/patientAuthSlice";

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
    appointmentBooking: appointmentBookingReducer,
    appointments: appointmentReducer,
    appointmentDetails: appointmentDetailsReducer,
    calendar: calendarReducer,
    managementTeam: managementTeamReducer,
    patientAuth: patientAuthReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;