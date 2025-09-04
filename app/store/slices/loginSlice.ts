import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { loginUser, LoginPayload } from "@/app/services/loginService";
import { setClinicDetails } from "./clinicSlice";

interface LoginState {
  token?: string;
  status?: "idle" | "loading" | "succeeded" | "failed";
  error?: string;
}

const initialState: LoginState = {
  token: undefined,
  status: "idle",
  error: undefined,
};

export const submitLogin = createAsyncThunk(
  "login/submit",
  async (payload: LoginPayload, { dispatch, rejectWithValue }) => {
    try {
      const userData = await loginUser(payload); // now returns data.data
      dispatch(
        setClinicDetails({
          clinicName: userData.clinicName,
          phoneNumber: userData.phoneNumber,
        })
      );
      return userData;
    } catch (err: any) {
      return rejectWithValue(err.message);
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
        state.error = undefined;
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
