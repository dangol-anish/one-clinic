// patientSlice.ts
import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import {
  addPatient,
  getPatients,
  getPatientById,
  updatePatient,
  deletePatient as deletePatientService, // Alias to avoid naming conflict
} from "@/app/services/patientService";

interface FamilyMember {
  remarks: string;
  fullName: string;
  mobileNumber: string;
  relation: string;
  gender: string;
  age: number;
  bloodGroup: string;
  healthProblems: string[];
}

export interface PatientFormData {
  id?: number;
  fullName: string;
  mobileNumber: string;
  email: string;
  gender: string;
  age: number;
  remarks: string;
  bloodGroup: string;
  healthProblems?: { id: string; [key: string]: any }[];
  accountPin?: string;
  familyMembers?: FamilyMember[];
  patientStatus?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PatientState extends PatientFormData {
  selectedPatient: PatientFormData | null;
  patients: PatientFormData[];
  status?: "idle" | "loading" | "succeeded" | "failed";
  error?: string;
}

const initialState: PatientState = {
  fullName: "",
  mobileNumber: "",
  email: "",
  gender: "",
  age: 0,
  remarks: "",
  bloodGroup: "",
  healthProblems: [],
  accountPin: "",
  familyMembers: [],
  selectedPatient: null,
  patients: [],
  status: "idle",
  error: undefined,
};

// Async thunk for fetching patient data
export const fetchPatients = createAsyncThunk(
  "patient/fetchPatients",
  async (_, { rejectWithValue, getState }) => {
    console.log("fetchPatients thunk started.");
    try {
      const state = getState() as any; // Cast to any to access clinic slice
      console.log("State clinic object:", state.clinic);
      const clinicId = state.clinic.clinic?.data.id;

      if (!clinicId) {
        return rejectWithValue("Clinic ID not found in state.");
      }
      const response = await getPatients(clinicId);
      return response;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchPatientById = createAsyncThunk(
  "patient/fetchPatientById",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await getPatientById(id);
      return response;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const updatePatientData = createAsyncThunk(
  "patient/updatePatientData",
  async (
    { id, patientData }: { id: string; patientData: PatientFormData },
    { dispatch, rejectWithValue }
  ) => {
    try {
      console.log("Updating patient with data:", patientData);
      console.log("Patient ID:", id);
      const response = await updatePatient(id, patientData);
      dispatch(fetchPatientById(id));
      return response;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

// Async thunk for deleting patient data
// Async thunk for deleting patient data
// Async thunk for deleting patient data
export const deletePatient = createAsyncThunk(
  "patient/deletePatient",
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await deletePatientService(id);
      // Refetch the patients list after successful deletion
      dispatch(fetchPatients());
      return parseInt(id); // Convert to number before returning
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

// Async thunk for submitting patient data
export const submitPatient = createAsyncThunk(
  "patient/submit",
  async (patientData: PatientFormData, { dispatch, rejectWithValue }) => {
    try {
      // Destructure to exclude selectedPatient, status, error, and patients array
      const { selectedPatient, status, error, patients, ...dataToSend } =
        patientData as PatientState;

      console.log("Patient data sent to backend:", dataToSend);
      const response = await addPatient(dataToSend);
      console.log("Backend response for patient creation:", response);

      // Check for success flag in the response data
      if (response.data && response.data.success === false) {
        return rejectWithValue(response.data.message || "Patient creation failed due to backend logic.");
      }

      dispatch(fetchPatients()); // Dispatch fetchPatients to refresh the list
      return response;
    } catch (err: any) {
      console.error("Error during patient creation:", err);
      return rejectWithValue(err.message);
    }
  }
);

const patientSlice = createSlice({
  name: "patient",
  initialState,
  reducers: {
    setPatientData(state, action: PayloadAction<Partial<PatientFormData>>) {
      return { ...state, ...action.payload };
    },
    setSelectedPatient(state, action: PayloadAction<PatientFormData | null>) {
      state.selectedPatient = action.payload;
    },
    resetPatientForm(state) {
      Object.assign(state, initialState);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitPatient.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(submitPatient.fulfilled, (state) => {
        state.status = "succeeded";
      })
      .addCase(submitPatient.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
        // Removed toast.error from here
      })
      .addCase(fetchPatients.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(fetchPatients.fulfilled, (state, action) => {
        state.status = "succeeded";
        console.log("Fetched patients data:", action.payload);
        state.patients = Array.isArray(action.payload.data.data)
          ? action.payload.data.data
          : [];
        console.log("Patients data after processing:", state.patients);
      })
      .addCase(fetchPatients.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })
      .addCase(fetchPatientById.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(fetchPatientById.fulfilled, (state, action) => {
        state.status = "succeeded";
        console.log("Fetched patient by ID - Full payload:", action.payload);

        // Handle different possible data structures from the API
        const patientData =
          action.payload?.data?.data || action.payload?.data || action.payload;
        console.log("Extracted patient data:", patientData);

        state.selectedPatient = patientData;
      })
      .addCase(fetchPatientById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })
      .addCase(updatePatientData.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(updatePatientData.fulfilled, (state, action) => {
        state.status = "succeeded";
        console.log("Updated patient data in slice:", action.payload);
        // Check if the response has nested data structure
        const updatedPatient =
          action.payload.data?.data || action.payload.data || action.payload;
        state.selectedPatient = updatedPatient;

        // Also update the patient in the patients array if it exists
        const patientIndex = state.patients.findIndex(
          (patient) => patient.id === updatedPatient.id
        );
        if (patientIndex !== -1) {
          state.patients[patientIndex] = updatedPatient;
        }
      })
      .addCase(updatePatientData.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })
      .addCase(deletePatient.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(deletePatient.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.patients = state.patients.filter(
          (patient) => patient.id !== action.payload
        );
        state.selectedPatient = null; // Clear selected patient after deletion
      })
      .addCase(deletePatient.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export const { setPatientData, setSelectedPatient, resetPatientForm } =
  patientSlice.actions;
export default patientSlice.reducer;
