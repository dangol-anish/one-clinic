import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { logoutUser } from "@/app/services/logoutService";

interface LogoutState {
  status?: "idle" | "loading" | "succeeded" | "failed";
  error?: string;
}

const initialState: LogoutState = { status: "idle", error: undefined };

export const submitLogout = createAsyncThunk(
  "logout/submit",
  async (token: string, { rejectWithValue }) => {
    try {
      const data = await logoutUser(token);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

const logoutSlice = createSlice({
  name: "logout",
  initialState,
  reducers: {
    resetLogout: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitLogout.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(submitLogout.fulfilled, (state) => {
        state.status = "succeeded";
      })
      .addCase(submitLogout.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export const { resetLogout } = logoutSlice.actions;
export default logoutSlice.reducer;
