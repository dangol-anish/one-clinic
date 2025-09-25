import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  getDashboardData,
  DashboardData,
  getNextUpcomingAppointment,
  getMedicalTeamStatus, // New import
} from "@/app/services/dashboardService";

interface NextAppointmentData {
  appointmentId: number;
  appointmentDate: string;
  timeSlot: string;
  timeRemaining: string;
  patient: {
    name: string;
    age: number;
    gender: string;
    bloodGroup: string;
    image: string | null;
  };
  doctor: {
    name: string;
    image: string[];
    specialization: string;
    experience: number;
    patientsServed: number;
  };
}

// New interface for medical team status
export interface MedicalTeamStatus {
  available: number;
  unavailable: number;
  onLeave: number;
  total: number;
}

interface DashboardState {
  data: DashboardData | null;
  nextAppointment: NextAppointmentData | null;
  medicalTeamStatus: MedicalTeamStatus | null; // New field
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null | undefined;
}

const initialState: DashboardState = {
  data: null,
  nextAppointment: null,
  medicalTeamStatus: null, // Initialize new field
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

export const fetchNextUpcomingAppointment = createAsyncThunk(
  "dashboard/fetchNextUpcomingAppointment",
  async (clinicId: string, { rejectWithValue }) => {
    try {
      const response = await getNextUpcomingAppointment(clinicId);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to fetch next upcoming appointment"
      );
    }
  }
);

// New async thunk for fetching medical team status
export const fetchMedicalTeamStatus = createAsyncThunk(
  "dashboard/fetchMedicalTeamStatus",
  async (clinicId: string, { rejectWithValue }) => {
    try {
      const response = await getMedicalTeamStatus(clinicId);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to fetch medical team status"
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
      })
      .addCase(fetchNextUpcomingAppointment.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchNextUpcomingAppointment.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.nextAppointment = action.payload.data;
      })
      .addCase(fetchNextUpcomingAppointment.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })
      // New cases for fetchMedicalTeamStatus
      .addCase(fetchMedicalTeamStatus.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchMedicalTeamStatus.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.medicalTeamStatus = action.payload.data; // Assuming data is nested under 'data'
      })
      .addCase(fetchMedicalTeamStatus.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export const { resetDashboard } = dashboardSlice.actions;

export default dashboardSlice.reducer;

export const selectDashboardData = (state: { dashboard: DashboardState }) =>
  state.dashboard.data;

export const selectNextUpcomingAppointment = (state: {
  dashboard: DashboardState;
}) => state.dashboard.nextAppointment;

export const selectMedicalTeamStatus = (state: {
  // New selector
  dashboard: DashboardState;
}) => state.dashboard.medicalTeamStatus;

export const selectDashboardStatus = (state: { dashboard: DashboardState }) =>
  state.dashboard.status;

export const selectDashboardError = (state: { dashboard: DashboardState }) =>
  state.dashboard.error;
