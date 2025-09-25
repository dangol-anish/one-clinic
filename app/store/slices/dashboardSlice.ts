import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  getDashboardData,
  DashboardData,
  getNextUpcomingAppointment,
  getMedicalTeamStatus,
  getMedicalTeamDetails,
  getAppointmentsDetails, // New import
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

// New interface for medical team details
export interface MedicalTeamDetail {
  name: string;
  designation: string;
  img: string; // Assuming this is a path to an image
  availability: string;
  image: string;
  speciality: string;
  status: string;

  // Add other fields if the API response provides them
}

// New interface for appointments details
export interface AppointmentDetail {
  paymentStatus: string; // e.g., "PAID", "UNPAID"
  appointmentDate: string;
  appointmentTime: string;
  serviceType: string; // e.g., "PROCEDURE", "LAB_TEST"
  patient: {
    name: string;
    age: number;
    gender: string;
    bloodGroup: string;
    // Add other patient fields if available
  };
  // Add other top-level fields as per API response
}

interface DashboardState {
  data: DashboardData | null;
  nextAppointment: NextAppointmentData | null;
  medicalTeamStatus: MedicalTeamStatus | null;
  medicalTeamDetails: MedicalTeamDetail[];
  appointmentsDetails: AppointmentDetail[]; // New field
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null | undefined;
}

const initialState: DashboardState = {
  data: null,
  nextAppointment: null,
  medicalTeamStatus: null,
  medicalTeamDetails: [],
  appointmentsDetails: [], // Initialize new field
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

// New async thunk for fetching medical team details
export const fetchMedicalTeamDetails = createAsyncThunk(
  "dashboard/fetchMedicalTeamDetails",
  async (clinicId: string, { rejectWithValue }) => {
    try {
      const response = await getMedicalTeamDetails(clinicId);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to fetch medical team details"
      );
    }
  }
);

// New async thunk for fetching appointments details
export const fetchAppointmentsDetails = createAsyncThunk(
  "dashboard/fetchAppointmentsDetails",
  async (clinicId: string, { rejectWithValue }) => {
    try {
      const response = await getAppointmentsDetails(clinicId);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to fetch appointments details"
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
      })
      // New cases for fetchMedicalTeamDetails
      .addCase(fetchMedicalTeamDetails.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchMedicalTeamDetails.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.medicalTeamDetails = action.payload.data; // Assuming data is nested under 'data'
      })
      .addCase(fetchMedicalTeamDetails.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })
      // New cases for fetchAppointmentsDetails
      .addCase(fetchAppointmentsDetails.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchAppointmentsDetails.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.appointmentsDetails = action.payload.data; // Assuming data is nested under 'data'
      })
      .addCase(fetchAppointmentsDetails.rejected, (state, action) => {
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

export const selectMedicalTeamStatus = (state: { dashboard: DashboardState }) =>
  state.dashboard.medicalTeamStatus;

export const selectMedicalTeamDetails = (state: {
  dashboard: DashboardState;
}) => state.dashboard.medicalTeamDetails;

export const selectAppointmentsDetails = (state: { // New selector
  dashboard: DashboardState;
}) => state.dashboard.appointmentsDetails;

export const selectDashboardStatus = (state: { dashboard: DashboardState }) =>
  state.dashboard.status;

export const selectDashboardError = (state: { dashboard: DashboardState }) =>
  state.dashboard.error;
