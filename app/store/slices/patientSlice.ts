// patientSlice.ts
import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import { addPatient } from "@/app/services/patientService";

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
  fullName: string;
  mobileNumber: string;
  email: string;
  gender: string;
  age: number;
  remarks: string;
  bloodGroup: string;
  healthProblems: string[];
  accountPin: string;
  familyMembers: FamilyMember[];
}

export interface PatientState extends PatientFormData {
  selectedPatient: PatientFormData | null;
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
  status: "idle",
  error: undefined,
};

// Async thunk for submitting patient data
export const submitPatient = createAsyncThunk(
  "patient/submit",
  async (patientData: PatientFormData, { rejectWithValue }) => {
    try {
      // Destructure to exclude selectedPatient, status, and error
      const { selectedPatient, status, error, ...dataToSend } = patientData as PatientState;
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
      });
  },
});

export const { setPatientData, setSelectedPatient, resetPatientForm } = patientSlice.actions;
export default patientSlice.reducer;