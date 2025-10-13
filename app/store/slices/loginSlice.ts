import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { loginUser, LoginPayload } from "@/app/services/loginService";
import { setClinicDetails } from "./clinicSlice";

interface LoginState {
  token?: string;
  status?: "idle" | "loading" | "succeeded" | "failed";
  error?: string | null;
}

const initialState: LoginState = {
  token: undefined,
  status: "idle",
  error: null,
};

export const submitLogin = createAsyncThunk(
  "login/submit",
  async (payload: LoginPayload, { dispatch, rejectWithValue }) => {
    try {
      const response = await loginUser(payload);
      console.log("Raw response from loginUser service:", response);

      if (response.data.success) {
        dispatch(
          setClinicDetails({
            clinicName: response.data.data.clinicName,
            phoneNumber: response.data.data.phoneNumber,
          })
        );
        return response.data.data;
      } else {
        return rejectWithValue(response.message || "Login failed");
      }
    } catch (err: any) {
      const errorMsg =
        err.response?.data?.data?.message ||
        err.response?.data?.message ||
        err.message;
      return rejectWithValue(errorMsg || "Login failed");
    }
  }
);

const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    resetLogin: (state) => Object.assign(state, initialState),
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitLogin.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(submitLogin.fulfilled, (state, action: PayloadAction<any>) => {
        state.status = "succeeded";
        state.token = action.payload.token;

        // store token in localStorage + sessionStorage
        localStorage.setItem("token", action.payload.token);
        sessionStorage.setItem("token", action.payload.token);
      })
      .addCase(submitLogin.rejected, (state, action: PayloadAction<any>) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { resetLogin } = loginSlice.actions;
export default loginSlice.reducer;
