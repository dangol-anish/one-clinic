import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import {
  getPatientsByClinic,
  getMarketplaceServices,
  getDoctorsByProcedure,
} from "@/app/services/appointmentService";
import { RootState } from "../store";

// Define interfaces for the state
export interface Patient {
  id: number;
  fullName: string;
  mobileNumber: string;
  email?: string;
  gender: string;
  age: number;
  bloodGroup: string;
  // Add other patient properties as per API response if needed
}

export enum ServiceType {
  LAB_TEST = "LAB_TEST",
  PROCEDURE = "PROCEDURE",
  PRODUCT = "PRODUCT",
}

export interface Service {
  id: number;
  name: string;
  serviceType: ServiceType;
  price: number;
  // Add other service properties as per API response if needed
}

export interface SelectedService {
  id: number;
  name: string;
  serviceType: ServiceType;
  price: number;
}

export interface Doctor {
  id: number;
  fullName: string;
  specialization: string;
  yoe: number; // Years of experience
  servedPatients: number;
  // Add other doctor properties as per API response if needed
}

export interface AppointmentBookingState {
  patients: Patient[];
  selectedPatient: Patient | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  clinicId: number | null; // To store the clinicId

  labTests: Service[];
  procedures: Service[];
  products: Service[];
  selectedService: SelectedService | null;
  servicesStatus: "idle" | "loading" | "succeeded" | "failed";
  servicesError: string | null;

  doctors: Doctor[];
  selectedDoctor: Doctor | null;
  doctorsStatus: "idle" | "loading" | "succeeded" | "failed";
  doctorsError: string | null;
}

const initialState: AppointmentBookingState = {
  patients: [],
  selectedPatient: null,
  status: "idle",
  error: null,
  clinicId: null,

  labTests: [],
  procedures: [],
  products: [],
  selectedService: null,
  servicesStatus: "idle",
  servicesError: null,

  doctors: [],
  selectedDoctor: null,
  doctorsStatus: "idle",
  doctorsError: null,
};

// Async thunk for fetching patients
export const fetchPatientsForAppointment = createAsyncThunk(
  "appointmentBooking/fetchPatients",
  async (clinicId: number, { rejectWithValue }) => {
    try {
      const response = await getPatientsByClinic(clinicId);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Failed to fetch patients"
      );
    }
  }
);

// Async thunk for fetching marketplace services
export const fetchServicesForAppointment = createAsyncThunk(
  "appointmentBooking/fetchServices",
  async (clinicId: number, { rejectWithValue }) => {
    try {
      const response = await getMarketplaceServices(clinicId);
      return response.data.data; // Assuming data.data contains { labTests, procedures, products }
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Failed to fetch services"
      );
    }
  }
);

// Async thunk for fetching doctors by procedure
export const fetchDoctorsForProcedure = createAsyncThunk(
  "appointmentBooking/fetchDoctors",
  async (
    { clinicId, procedureId }: { clinicId: number; procedureId: number },
    { rejectWithValue }
  ) => {
    try {
      const response = await getDoctorsByProcedure(clinicId, procedureId);

      console.log("DoctorsData", response.data.data);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Failed to fetch doctors"
      );
    }
  }
);

const appointmentBookingSlice = createSlice({
  name: "appointmentBooking",
  initialState,
  reducers: {
    setSelectedPatient: (state, action: PayloadAction<Patient | null>) => {
      state.selectedPatient = action.payload;
    },
    setSelectedService: (
      state,
      action: PayloadAction<SelectedService | null>
    ) => {
      state.selectedService = action.payload;
      // Reset selected doctor when service changes
      state.selectedDoctor = null;
    },
    setSelectedDoctor: (state, action: PayloadAction<Doctor | null>) => {
      state.selectedDoctor = action.payload;
    },
    setClinicId: (state, action: PayloadAction<number | null>) => {
      state.clinicId = action.payload;
    },
    resetAppointmentBookingState: (state) => {
      Object.assign(state, initialState);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPatientsForAppointment.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchPatientsForAppointment.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.patients = action.payload;
      })
      .addCase(fetchPatientsForAppointment.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })
      .addCase(fetchServicesForAppointment.pending, (state) => {
        state.servicesStatus = "loading";
        state.servicesError = null;
      })
      .addCase(fetchServicesForAppointment.fulfilled, (state, action) => {
        state.servicesStatus = "succeeded";
        state.labTests = action.payload.labTests || [];
        state.procedures = action.payload.procedures || [];
        state.products = action.payload.products || [];
      })
      .addCase(fetchServicesForAppointment.rejected, (state, action) => {
        state.servicesStatus = "failed";
        state.servicesError = action.payload as string;
      })
      .addCase(fetchDoctorsForProcedure.pending, (state) => {
        state.doctorsStatus = "loading";
        state.doctorsError = null;
      })
      .addCase(fetchDoctorsForProcedure.fulfilled, (state, action) => {
        state.doctorsStatus = "succeeded";
        state.doctors = action.payload;
      })
      .addCase(fetchDoctorsForProcedure.rejected, (state, action) => {
        state.doctorsStatus = "failed";
        state.doctorsError = action.payload as string;
      });
  },
});

export const {
  setSelectedPatient,
  setSelectedService,
  setSelectedDoctor,
  setClinicId,
  resetAppointmentBookingState,
} = appointmentBookingSlice.actions;
export default appointmentBookingSlice.reducer;
