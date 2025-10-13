// registrationSlice.ts
import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import { registerUser } from "@/app/services/authService";

export interface RegistrationState {
  phoneNumber: string;
  email: string;
  clinicName: string;

  passwordHash?: string;
  status?: "idle" | "loading" | "succeeded" | "failed";
  error?: string | null;
  phoneCode: string;
}

const initialState: RegistrationState = {
  phoneNumber: "",
  email: "",
  clinicName: "",
  passwordHash: undefined,
  phoneCode: "+977",
  status: "idle",
  error: null,
};

// Async thunk for submitting registration
export const submitRegistration = createAsyncThunk(
  "registration/submit",
  async (registrationData: RegistrationState, { rejectWithValue }) => {
    try {
      const response = await registerUser(registrationData);
      console.log("Thunk received from registerUser:", response);
      if (response.success === true) {
        return response.data;
      } else {
        return rejectWithValue(response.message || "An unknown error occurred");
      }
    } catch (err: any) {
      const errorMsg =
        err.response?.data?.data?.message ||
        err.response?.data?.message ||
        err.message;
      return rejectWithValue(errorMsg);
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
        phoneNumber: string;
        email: string;
        clinicName: string;
      }>
    ) {
      state.phoneNumber = action.payload.phoneNumber;
      state.email = action.payload.email;
      state.clinicName = action.payload.clinicName;
    },

    setPassword(state, action: PayloadAction<string>) {
      state.passwordHash = action.payload;
    },
    resetRegistration(state) {
      Object.assign(state, initialState);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitRegistration.pending, (state) => {
        state.status = "loading";
        state.error = null;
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

export const { setBasicInfo, setPassword, resetRegistration } =
  registrationSlice.actions;
export default registrationSlice.reducer;

