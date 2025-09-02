// otpSlice.ts
import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import { sendOTPService, verifyOTPService } from "@/app/services/otpService";

export interface OTPState {
  identity: string;
  otp?: string;
  token?: string;
  purpose?: "Register" | "ResetPassword";
  status?: "idle" | "loading" | "succeeded" | "failed";
  error?: string;
}

const initialState: OTPState = {
  identity: "",
  otp: undefined,
  token: undefined,
  purpose: undefined,
  status: "idle",
  error: undefined,
};

// Async thunk for sending OTP
export const sendOTP = createAsyncThunk(
  "otp/send",
  async (
    payload: { identity: string; purpose: "Register" | "ResetPassword" },
    { rejectWithValue }
  ) => {
    try {
      const response = await sendOTPService(payload);
      return response;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

// Async thunk for verifying OTP
export const verifyOTP = createAsyncThunk(
  "otp/verify",
  async (
    payload: {
      identity: string;
      otp: string;
      token: string;
      purpose: "Register" | "ResetPassword";
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await verifyOTPService(payload);
      return response;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

const otpSlice = createSlice({
  name: "otp",
  initialState,
  reducers: {
    setIdentity(state, action: PayloadAction<string>) {
      state.identity = action.payload;
    },
    setPurpose(state, action: PayloadAction<"Register" | "ResetPassword">) {
      state.purpose = action.payload;
    },
    resetOTPState(state) {
      Object.assign(state, initialState);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendOTP.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(sendOTP.fulfilled, (state) => {
        state.status = "succeeded";
      })
      .addCase(sendOTP.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })
      .addCase(verifyOTP.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(verifyOTP.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.token = action.payload.token; // assuming the service returns a token
      })
      .addCase(verifyOTP.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export const { setIdentity, setPurpose, resetOTPState } = otpSlice.actions;
export default otpSlice.reducer;
