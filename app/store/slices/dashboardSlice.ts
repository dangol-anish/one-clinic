import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  DashboardData,
  getAdminDashboardAllDetails,
} from "@/app/services/dashboardService";
import { ClinicData } from "@/app/services/clinicService";
import { PatientFormData } from "@/app/store/slices/patientSlice";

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

export interface MedicalTeamStatus {
  available: number;
  unavailable: number;
  onLeave: number;
  total: number;
}

export interface MedicalTeamDetail {
  name: string;
  designation: string;
  img: string;
  availability: string;
  image: string;
  speciality: string;
  status: string;
}

export interface AppointmentDetail {
  paymentStatus: string;
  appointmentDate: string;
  appointmentTime: string;
  serviceType: string;
  patient: {
    name: string;
    age: number;
    gender: string;
    bloodGroup: string;
  };
}

export interface AdminDashboardData {
  clinicDetails: ClinicData;
  dashboardStats: DashboardData;
  nextAppointment: NextAppointmentData;
  medicalTeamStatus: MedicalTeamStatus;
  medicalTeamDetails: MedicalTeamDetail[];
  appointmentsDetails: AppointmentDetail[];
  patientsList: PatientFormData[];
}

interface DashboardState {
  adminDashboardData: AdminDashboardData | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null | undefined;
}

const initialState: DashboardState = {
  adminDashboardData: null,
  status: "idle",
  error: null,
};

export const fetchAdminDashboardAllDetails = createAsyncThunk(
  "dashboard/fetchAdminDashboardAllDetails",
  async (clinicId: string, { rejectWithValue }) => {
    try {
      const response = await getAdminDashboardAllDetails(clinicId);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to fetch all admin dashboard details"
      );
    }
  }
);

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    resetDashboard: (state) => {
      state.adminDashboardData = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminDashboardAllDetails.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchAdminDashboardAllDetails.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.adminDashboardData = action.payload.data; // Correctly store the nested data object
        console.log("Admin Dashboard Data Received:", action.payload);
      })
      .addCase(fetchAdminDashboardAllDetails.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
        state.adminDashboardData = null;
      });
  },
});

export const { resetDashboard } = dashboardSlice.actions;

export default dashboardSlice.reducer;

export const selectAdminDashboardData = (state: { dashboard: DashboardState }) =>
  state.dashboard.adminDashboardData;

export const selectDashboardStatus = (state: { dashboard: DashboardState }) =>
  state.dashboard.status;

export const selectDashboardError = (state: { dashboard: DashboardState }) =>
  state.dashboard.error;
