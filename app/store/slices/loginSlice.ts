import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { loginUser, LoginPayload } from "@/app/services/loginService";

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
  async (payload: LoginPayload, { rejectWithValue }) => {
    try {
      const userData = await loginUser(payload); // now returns data.data
      return userData.token;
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
      .addCase(
        submitLogin.fulfilled,
        (state, action: PayloadAction<string>) => {
          state.status = "succeeded";
          state.token = action.payload;

          // store token in localStorage + sessionStorage
          localStorage.setItem("token", action.payload);
          sessionStorage.setItem("token", action.payload);
        }
      )
      .addCase(submitLogin.rejected, (state, action: PayloadAction<any>) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { resetLogin } = loginSlice.actions;
export default loginSlice.reducer;
