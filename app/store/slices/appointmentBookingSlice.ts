import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import {
  getPatientsByClinic,
  getMarketplaceServices,
  getDoctorsByProcedure,
  getAvailableTimeSlots,
  getClinicAvailableTimeSlots,
  getLabTimeSlots,
  createAppointment,
  createLabTestAppointment,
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
  // Additional fields from backend procedure object
  clinicId?: number;
  createdAt?: string;
  department?: string[];
  description?: string;
  doctors?: any[]; // Assuming doctors is an array of objects
  downtime?: number;
  estimatedDuration?: string;
  guidelines?: any[];
  images?: any[];
  offers?: any[];
  painLevel?: string;
  postSteps?: any[];
  preConsultation?: boolean;
  preSteps?: any[];
  serviceStatus?: boolean;
  supplies?: any[];
  updatedAt?: string;
}

export interface SelectedService {
  id: number;
  name: string;
  serviceType: ServiceType;
  price: number;
  // Additional fields from backend procedure object
  clinicId?: number;
  createdAt?: string;
  department?: string[];
  description?: string;
  doctors?: any[];
  downtime?: number;
  estimatedDuration?: string;
  guidelines?: any[];
  images?: any[];
  offers?: any[];
  painLevel?: string;
  postSteps?: any[];
  preConsultation?: boolean;
  preSteps?: any[];
  serviceStatus?: boolean;
  supplies?: any[];
  updatedAt?: string;
}

export interface Doctor {
  id: number;
  fullName: string;
  specialization?: string | null;
  yoe?: number; // Years of experience
  servedPatients?: number;
  // Add other doctor properties as per API response
  address?: string | null;
  age?: number;
  category?: string;
  clinicId?: number;
  createdAt?: string;
  department?: string | null;
  email?: string | null;
  gender?: string | null;
  images?: any[];
  phoneNumber?: string | null;
  professionalInfo: {
    id: number;
    medicalTeamId: number;
    degrees: string | null;
    documents: any[];
    experience: number;
    nmcNumber: string | null;
    patientsServed: number;
    specialization: string | null;
    createdAt: string;
    updatedAt: string;
  };
  status?: string;
  updatedAt?: string;
}

export interface TimeSlot {
  scheduleId: number;
  id: number;
  dayOfWeek: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  maxPatients: number;
  // Add other properties as per API response if needed
}

export interface LabTimeSlot {
  id: number;
  slotName: string;
  capacity: number;
}

interface AppointmentData {
  patientId: number;
  serviceId: number;
  serviceType: string;
  medicalTeamId?: number;
  appointmentDate: string;
  timeSlotId: number;
  appointmentType: "NEW" | "FOLLOW_UP" | "EMERGENCY";
  remarks: string;
  paymentMethod: "CASH" | "PAY_AT_CLINIC" | "ONLINE";
}

interface LabTestAppointmentData {
  patientId: number;
  serviceId: number;
  serviceType: "LAB_TEST";
  appointmentDate: string;
  timeSlotId: number;
  appointmentType: "NEW" | "FOLLOW_UP" | "EMERGENCY";
  paymentMethod: "CASH" | "PAY_AT_CLINIC" | "ONLINE";
  remarks?: string;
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

  availableTimeSlots: TimeSlot[];
  labTimeSlots: LabTimeSlot[]; // New state for generic lab time slots
  timeSlotsStatus: "idle" | "loading" | "succeeded" | "failed";
  timeSlotsError: string | null;

  appointmentDate: string | null;
  appointmentTime: string | null;
  appointmentType: "New" | "Follow-up" | "Emergency" | null;
  reason: string | null;

  bookingStatus: "idle" | "loading" | "succeeded" | "failed";
  bookingError: string | null;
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

  availableTimeSlots: [],
  labTimeSlots: [], // Initialize new state
  timeSlotsStatus: "idle",
  timeSlotsError: null,

  appointmentDate: null,
  appointmentTime: null,
  appointmentType: null,
  reason: null,

  bookingStatus: "idle",
  bookingError: null,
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

// Async thunk for fetching available time slots for a specific medical team
export const fetchAvailableTimeSlots = createAsyncThunk(
  "appointmentBooking/fetchAvailableTimeSlots",
  async (medicalTeamId: number, { rejectWithValue }) => {
    try {
      const response = await getAvailableTimeSlots(medicalTeamId);

      console.log(response.data.data);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Failed to fetch available time slots"
      );
    }
  }
);

// Async thunk for fetching available time slots for a clinic and service (for Lab Tests)
export const fetchClinicTimeSlots = createAsyncThunk(
  "appointmentBooking/fetchClinicTimeSlots",
  async (
    { clinicId, serviceId }: { clinicId: number; serviceId: number },
    { rejectWithValue }
  ) => {
    try {
      const response = await getClinicAvailableTimeSlots(clinicId, serviceId);
      console.log("Clinic TimeSlot Data", response.data.data);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Failed to fetch clinic available time slots"
      );
    }
  }
);

// Async thunk for fetching generic lab time slots
export const fetchLabTimeSlots = createAsyncThunk(
  "appointmentBooking/fetchLabTimeSlots",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getLabTimeSlots();
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Failed to fetch lab time slots"
      );
    }
  }
);

export const bookAppointment = createAsyncThunk(
  "appointmentBooking/bookAppointment",
  async (appointmentData: AppointmentData, { rejectWithValue }) => {
    try {
      const response = await createAppointment(appointmentData);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Failed to book appointment"
      );
    }
  }
);

export const bookLabTestAppointment = createAsyncThunk(
  "appointmentBooking/bookLabTestAppointment",
  async (appointmentData: LabTestAppointmentData, { rejectWithValue }) => {
    try {
      const response = await createLabTestAppointment(appointmentData);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Failed to book lab test appointment"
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
    setAppointmentDetails: (
      state,
      action: PayloadAction<{
        appointmentDate: string;
        appointmentTime: string;
        appointmentType: "New" | "Follow-up" | "Emergency";
        reason: string;
      }>
    ) => {
      state.appointmentDate = action.payload.appointmentDate;
      state.appointmentTime = action.payload.appointmentTime;
      state.appointmentType = action.payload.appointmentType;
      state.reason = action.payload.reason;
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
        console.log("Raw Product Data from Backend:", action.payload.products);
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
      })
      .addCase(fetchAvailableTimeSlots.pending, (state) => {
        state.timeSlotsStatus = "loading";
        state.timeSlotsError = null;
      })
      .addCase(fetchAvailableTimeSlots.fulfilled, (state, action) => {
        state.timeSlotsStatus = "succeeded";
        state.availableTimeSlots = action.payload;
      })
      .addCase(fetchAvailableTimeSlots.rejected, (state, action) => {
        state.timeSlotsStatus = "failed";
        state.timeSlotsError = action.payload as string;
      })
      .addCase(fetchClinicTimeSlots.pending, (state) => {
        state.timeSlotsStatus = "loading";
        state.timeSlotsError = null;
      })
      .addCase(fetchClinicTimeSlots.fulfilled, (state, action) => {
        state.timeSlotsStatus = "succeeded";
        state.availableTimeSlots = action.payload;
      })
      .addCase(fetchClinicTimeSlots.rejected, (state, action) => {
        state.timeSlotsStatus = "failed";
        state.timeSlotsError = action.payload as string;
      })
      .addCase(fetchLabTimeSlots.pending, (state) => {
        state.timeSlotsStatus = "loading";
        state.timeSlotsError = null;
      })
      .addCase(fetchLabTimeSlots.fulfilled, (state, action) => {
        state.timeSlotsStatus = "succeeded";
        state.labTimeSlots = action.payload.data; // Populate labTimeSlots with the data array
      })
      .addCase(fetchLabTimeSlots.rejected, (state, action) => {
        state.timeSlotsStatus = "failed";
        state.timeSlotsError = action.payload as string;
      })
      .addCase(bookAppointment.pending, (state) => {
        state.bookingStatus = "loading";
        state.bookingError = null;
      })
      .addCase(bookAppointment.fulfilled, (state, action) => {
        state.bookingStatus = "succeeded";
        // Optionally do something with the returned appointment data
      })
      .addCase(bookAppointment.rejected, (state, action) => {
        state.bookingStatus = "failed";
        state.bookingError = action.payload as string;
      })
      .addCase(bookLabTestAppointment.pending, (state) => {
        state.bookingStatus = "loading";
        state.bookingError = null;
      })
      .addCase(bookLabTestAppointment.fulfilled, (state, action) => {
        state.bookingStatus = "succeeded";
        // Optionally do something with the returned appointment data
      })
      .addCase(bookLabTestAppointment.rejected, (state, action) => {
        state.bookingStatus = "failed";
        state.bookingError = action.payload as string;
      });
  },
});

export const {
  setSelectedPatient,
  setSelectedService,
  setSelectedDoctor,
  setClinicId,
  setAppointmentDetails,
  resetAppointmentBookingState,
} = appointmentBookingSlice.actions;
export default appointmentBookingSlice.reducer;
