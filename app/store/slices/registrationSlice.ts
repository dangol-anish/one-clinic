// registrationSlice.ts
import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import { registerUser } from "@/app/services/authService";

export interface RegistrationState {
  phoneNumber: string;
  email: string;
  clinicName: string;
  otpVerified: boolean;
  password?: string;
  status?: "idle" | "loading" | "succeeded" | "failed";
  error?: string;
  phoneCode: string;
}

const initialState: RegistrationState = {
  phoneNumber: "",
  email: "",
  clinicName: "",
  otpVerified: false,
  password: undefined,
  status: "idle",
  error: undefined,
  phoneCode: "+977",
};

// Async thunk for submitting registration
export const submitRegistration = createAsyncThunk(
  "registration/submit",
  async (registrationData: RegistrationState, { rejectWithValue }) => {
    try {
      const response = await registerUser(registrationData);
      return response;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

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
      state.phoneNumber = action.payload.phone;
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
  extraReducers: (builder) => {
    builder
      .addCase(submitRegistration.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(submitRegistration.fulfilled, (state) => {
        state.status = "succeeded";
      })
      .addCase(submitRegistration.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export const { setBasicInfo, setOtpVerified, setPassword, resetRegistration } =
  registrationSlice.actions;
export default registrationSlice.reducer;
