import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface RegistrationState {
  phone: string;
  email: string;
  clinicName: string;
  otpVerified: boolean;
  password?: string;
}

const initialState: RegistrationState = {
  phone: "",
  email: "",
  clinicName: "",
  otpVerified: false,
  password: undefined,
};

const registrationSlice = createSlice({
  name: "registration",
  initialState,
  reducers: {
    setBasicInfo(
      state,
      action: PayloadAction<{
        phone: string;
        email: string;
        clinicName: string;
      }>
    ) {
      state.phone = action.payload.phone;
      state.email = action.payload.email;
      state.clinicName = action.payload.clinicName;
    },
    setOtpVerified(state, action: PayloadAction<boolean>) {
      state.otpVerified = action.payload;
    },
    setPassword(state, action: PayloadAction<string>) {
      state.password = action.payload;
    },
    resetRegistration(state) {
      Object.assign(state, initialState);
    },
  },
});

export const { setBasicInfo, setOtpVerified, setPassword, resetRegistration } =
  registrationSlice.actions;
export default registrationSlice.reducer;
