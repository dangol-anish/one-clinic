import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getDashboardData, DashboardData } from "@/app/services/dashboardService";

interface DashboardState {
  data: DashboardData | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null | undefined;
}

const initialState: DashboardState = {
  data: null,
  status: "idle",
  error: null,
};

export const fetchDashboardData = createAsyncThunk(
  "dashboard/fetchData",
  async (clinicId: string, { rejectWithValue }) => {
    try {
      const response = await getDashboardData(clinicId);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to fetch dashboard data"
      );
    }
  }
);

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    resetDashboard: (state) => {
      state.data = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardData.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchDashboardData.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchDashboardData.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export const { resetDashboard } = dashboardSlice.actions;

export default dashboardSlice.reducer;

export const selectDashboardData = (state: { dashboard: DashboardState }) =>
  state.dashboard.data;

export const selectDashboardStatus = (state: { dashboard: DashboardState }) =>
  state.dashboard.status;

export const selectDashboardError = (state: { dashboard: DashboardState }) =>
  state.dashboard.error;
