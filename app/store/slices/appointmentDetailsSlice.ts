import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { RootState } from "@/app/store/store";
import { useAuthToken } from "@/app/hooks/useAuthToken"; // This hook cannot be used in a slice

// Define interfaces for type safety
interface Patient {
  id: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  gender: string;
  age: number;
  bloodGroup: string;
  patientStatus: string;
  familyMembers: FamilyMember[];
}

interface FamilyMember {
  fullName: string;
  mobileNumber: string;
  relation: string;
  gender: string;
  age: number;
  bloodGroup: string;
}

interface Doctor {
  fullName: string;
  specialization: string;
  department: string;
  category: string;
  images: string[];
}

interface Appointment {
  id: string;
  appointmentDate: string;
  timeSlot: string;
  status: string;
  paymentStatus: string;
  serviceName: string;
  remarks: string;
}

interface AppointmentDetailsData {
  appointment: Appointment;
  patient: Patient;
  doctor: Doctor;
  appointmentHistory: any[];
  procedure?: { procedureName: string; description: string };
  labTest?: { testName: string; name: string; description: string };
  adminNameOfClinic?: string | null;
  serviceData?: any; // Add serviceData
  doctorData?: any; // Add doctorData
  patientData?: any; // Add patientData
  familyMembersData?: any[]; // Add familyMembersData
}

interface AppointmentDetailsState {
  details: AppointmentDetailsData | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: AppointmentDetailsState = {
  details: null,
  status: "idle",
  error: null,
};

// Helper to get auth headers (cannot use hook here, must be passed or retrieved directly)
const getAuthHeaders = () => {
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token") || sessionStorage.getItem("token")
      : null;
  return {
    "Content-Type": "application/json",
    "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
    Authorization: `Bearer ${token}`,
  };
};

export const fetchAppointmentDetails = createAsyncThunk(
  "appointmentDetails/fetchDetails",
  async (
    { appointmentId, clinicId }: { appointmentId: string; clinicId: string },
    { rejectWithValue }
  ) => {
    console.log("fetchAppointmentDetails called with:", {
      appointmentId,
      clinicId,
    }); // <-- log input
    try {
      const NEXT_PUBLIC_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
      if (!NEXT_PUBLIC_BASE_URL) {
        throw new Error("API Base URL is not configured.");
      }

      const response = await axios.get(
        `${NEXT_PUBLIC_BASE_URL}/appointments/${appointmentId}/clinic/${clinicId}/details`,
        { headers: getAuthHeaders() }
      );

      console.log("API response data:", response.data); // <-- log API response

      const apiData = response.data.data.data;
      const transformedData: AppointmentDetailsData = {
        appointment: apiData.appointmentData,
        patient: apiData.patientData,
        doctor: apiData.doctorData,
        appointmentHistory: apiData.appointmentHistory,
        adminNameOfClinic: apiData.adminNameOfClinic,
        serviceData: apiData.serviceData,
        doctorData: apiData.doctorData,
        patientData: apiData.patientData,
        familyMembersData: apiData.familyMembersData,
        procedure:
          apiData.serviceData?.serviceType === "PROCEDURE"
            ? apiData.serviceData
            : undefined,
        labTest:
          apiData.serviceData?.serviceType === "LAB_TEST"
            ? apiData.serviceData
            : undefined,
      };
      return transformedData;
    } catch (err: any) {
      console.error("Error in fetchAppointmentDetails:", err); // <-- log error
      return rejectWithValue(
        err.response?.data?.message ||
          err.message ||
          "Failed to fetch appointment details"
      );
    }
  }
);

export const updateAppointmentDetails = createAsyncThunk(
  "appointmentDetails/updateDetails",
  async (
    {
      appointmentId,
      patientId,
      updateData,
    }: { appointmentId: string; patientId: string; updateData: any },
    { rejectWithValue, dispatch, getState }
  ) => {
    try {
      const state = getState() as RootState;
      console.log("updateAppointmentDetails: Full RootState:", state); // DEBUG
      console.log("updateAppointmentDetails: state.clinic.clinic:", state.clinic.clinic); // DEBUG
      console.log("updateAppointmentDetails: state.clinic.clinic?.data:", state.clinic.clinic?.data); // DEBUG
      const clinicId = state.clinic.clinic?.data.id;
      console.log("updateAppointmentDetails: Retrieved clinicId:", clinicId); // DEBUG

      if (!clinicId) {
        return rejectWithValue("Clinic ID not found in state.");
      }

      const NEXT_PUBLIC_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
      if (!NEXT_PUBLIC_BASE_URL) {
        throw new Error("API Base URL is not configured.");
      }
      await axios.put(
        `${NEXT_PUBLIC_BASE_URL}/patients/${patientId}`,
        updateData,
        { headers: getAuthHeaders() }
      );
      // After successful update, refetch details to ensure state is fresh
      dispatch(
        fetchAppointmentDetails({
          appointmentId,
          clinicId: String(clinicId),
        })
      );
      return true;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message ||
          err.message ||
          "Failed to update appointment details"
      );
    }
  }
);

export const deleteAppointment = createAsyncThunk(
  "appointmentDetails/deleteAppointment",
  async (appointmentId: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      console.log("deleteAppointment: Full RootState:", state); // DEBUG
      console.log("deleteAppointment: state.clinic.clinic:", state.clinic.clinic); // DEBUG
      console.log("deleteAppointment: state.clinic.clinic?.data:", state.clinic.clinic?.data); // DEBUG
      const clinicId = state.clinic.clinic?.data.id;
      console.log("deleteAppointment: Retrieved clinicId:", clinicId); // DEBUG

      if (!clinicId) {
        return rejectWithValue("Clinic ID not found in state.");
      }
      const NEXT_PUBLIC_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
      if (!NEXT_PUBLIC_BASE_URL) {
        throw new Error("API Base URL is not configured.");
      }
      await axios.delete(
        `${NEXT_PUBLIC_BASE_URL}/appointments/${appointmentId}/clinic/${clinicId}`,
        { headers: getAuthHeaders() }
      );
      return appointmentId;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message ||
          err.message ||
          "Failed to delete appointment"
      );
    }
  }
);

const appointmentDetailsSlice = createSlice({
  name: "appointmentDetails",
  initialState,
  reducers: {
    clearAppointmentDetails: (state) => {
      state.details = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAppointmentDetails.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(
        fetchAppointmentDetails.fulfilled,
        (state, action: PayloadAction<AppointmentDetailsData>) => {
          state.status = "succeeded";
          state.details = action.payload;
          console.log("Backend data for appointment details:", action.payload);
        }
      )
      .addCase(fetchAppointmentDetails.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })
      .addCase(updateAppointmentDetails.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(updateAppointmentDetails.fulfilled, (state) => {
        state.status = "succeeded";
        // Details will be refetched by the thunk, so no direct state update here
      })
      .addCase(updateAppointmentDetails.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })
      .addCase(deleteAppointment.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(deleteAppointment.fulfilled, (state) => {
        state.status = "succeeded";
        state.details = null; // Clear details after successful deletion
      })
      .addCase(deleteAppointment.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export const { clearAppointmentDetails } = appointmentDetailsSlice.actions;
export default appointmentDetailsSlice.reducer;

// Selectors
export const selectAppointmentDetails = (state: RootState) =>
  state.appointmentDetails.details;
export const selectAppointmentDetailsStatus = (state: RootState) =>
  state.appointmentDetails.status;
export const selectAppointmentDetailsError = (state: RootState) =>
  state.appointmentDetails.error;
