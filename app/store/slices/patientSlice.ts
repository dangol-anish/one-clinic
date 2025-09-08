// patientSlice.ts
import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import { addPatient, getPatients, getPatientById } from "@/app/services/patientService";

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
  patients: PatientFormData[]; // Add this line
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
  patients: [], // Initialize patients array
  status: "idle",
  error: undefined,
};

// Async thunk for fetching patient data
export const fetchPatients = createAsyncThunk(
  "patient/fetchPatients",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getPatients();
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

// Async thunk for submitting patient data
export const submitPatient = createAsyncThunk(
  "patient/submit",
  async (patientData: PatientFormData, { rejectWithValue }) => {
    try {
      // Destructure to exclude selectedPatient, status, and error
      const { selectedPatient, status, error, ...dataToSend } =
        patientData as PatientState;
      const response = await addPatient(dataToSend);
      return response;
    } catch (err: any) {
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
      })
      .addCase(fetchPatients.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(fetchPatients.fulfilled, (state, action) => {
        state.status = "succeeded";
        console.log("Fetched patients data:", action.payload);
        state.patients = Array.isArray(action.payload.data.data) ? action.payload.data.data : [];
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
        const patientData = action.payload.data;
        state.selectedPatient = patientData;
      })
      .addCase(fetchPatientById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export const { setPatientData, setSelectedPatient, resetPatientForm } =
  patientSlice.actions;
export default patientSlice.reducer;
