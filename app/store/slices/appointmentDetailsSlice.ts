import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { RootState } from "@/app/store/store";
import { updateAppointmentDocuments } from "@/app/services/appointmentService";

// Define interfaces for type safety
interface PatientFile {
  id: number;
  appointmentId: number;
  fileUrl: string;
  description?: string;
  uploadedBy?: number;
  createdAt: string;
  updatedAt: string;
}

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
  healthProblems?: string[];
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
  doctorYearsOfExperience?: number;
  doctorsNoOfPatientsServed?: number;
}

interface Appointment {
  id: string;
  appointmentDate: string;
  timeSlot: string;
  status: string;
  paymentStatus: string;
  serviceName: string;
  remarks: string;
  appointmentId?: string;
  appointmentType?: string;
  appointmentStatus?: string;
  appointmentScheduleDate?: string;
  appointmentScheduleTime?: string;
  appointmentPaymentStatus?: string;
  appointmentRemarks?: string;
}

interface AppointmentDetailsData {
  appointment: Appointment;
  patient: Patient;
  doctor: Doctor;
  appointmentHistory: any[];
  procedure?: { procedureName: string; description: string };
  labTest?: { testName: string; name: string; description: string };
  adminNameOfClinic?: string | null;
  serviceData?: any;
  doctorData?: any;
  patientData?: any;
  familyMembersData?: any[];
  patientRecords?: PatientFile[];
  patientReports?: PatientFile[];
}

interface AppointmentDetailsState {
  details: AppointmentDetailsData | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  documentsStatus: "idle" | "loading" | "succeeded" | "failed";
  documentsError: string | null;
}

const initialState: AppointmentDetailsState = {
  details: null,
  status: "idle",
  error: null,
  documentsStatus: "idle",
  documentsError: null,
};

// Helper to get auth headers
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
    try {
      const NEXT_PUBLIC_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
      if (!NEXT_PUBLIC_BASE_URL) {
        throw new Error("API Base URL is not configured.");
      }

      const numericAppointmentId = Number(appointmentId);
      if (isNaN(numericAppointmentId)) {
        return rejectWithValue("Invalid appointmentId provided.");
      }

      console.log("Appointment ID", appointmentId, clinicId);

      const response = await axios.get(
        `${NEXT_PUBLIC_BASE_URL}/appointments/${numericAppointmentId}/clinic/${clinicId}/details`,
        { headers: getAuthHeaders() }
      );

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
        patientRecords: apiData.patientRecords || [],
        patientReports: apiData.patientReports || [],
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
      return rejectWithValue(
        err.response?.data?.message ||
          err.message ||
          "Failed to fetch appointment details"
      );
    }
  }
);

// New thunk for updating appointment documents and remarks
export const updateAppointmentDocumentsThunk = createAsyncThunk(
  "appointmentDetails/updateDocuments",
  async (
    {
      appointmentId,
      remarks,
      patientRecords,
      patientReports,
    }: {
      appointmentId: string;
      remarks?: string;
      patientRecords?: Array<{ base64: string; description?: string }>;
      patientReports?: Array<{ base64: string; description?: string }>;
    },
    { rejectWithValue }
  ) => {
    try {
      const updateData: any = {};

      if (remarks !== undefined) {
        updateData.remarks = remarks;
      }

      if (patientRecords && patientRecords.length > 0) {
        updateData.patientRecords = patientRecords;
      }

      if (patientReports && patientReports.length > 0) {
        updateData.patientReports = patientReports;
      }

      const response = await updateAppointmentDocuments(
        appointmentId,
        updateData
      );
      return response.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message ||
          err.message ||
          "Failed to update appointment documents"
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
      const clinicId = state.clinic.clinic?.data.id;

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
      const clinicId = state.clinic.clinic?.data.id;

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
      state.documentsStatus = "idle";
      state.documentsError = null;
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
      })
      .addCase(updateAppointmentDetails.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })
      .addCase(updateAppointmentDocumentsThunk.pending, (state) => {
        state.documentsStatus = "loading";
        state.documentsError = null;
      })
      .addCase(updateAppointmentDocumentsThunk.fulfilled, (state) => {
        state.documentsStatus = "succeeded";
      })
      .addCase(updateAppointmentDocumentsThunk.rejected, (state, action) => {
        state.documentsStatus = "failed";
        state.documentsError = action.payload as string;
      })
      .addCase(deleteAppointment.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(deleteAppointment.fulfilled, (state) => {
        state.status = "succeeded";
        state.details = null;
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
export const selectDocumentsStatus = (state: RootState) =>
  state.appointmentDetails.documentsStatus;
export const selectDocumentsError = (state: RootState) =>
  state.appointmentDetails.documentsError;
