import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Patient {
  patientId: string;
  patientFullName: string;
  patientPhoneNumber: string;
  patientAge: number;
  patientGender: string;
  patientDOB: string;
  patientStatus: string;
  patientNextAppointmentDate?: string;
  patientDoctorName?: string;
  patientDoctorDesignation?: string;
}

interface PatientState {
  selectedPatient: Patient | null;
}

const initialState: PatientState = {
  selectedPatient: null,
};

const patientSlice = createSlice({
  name: "patient",
  initialState,
  reducers: {
    setSelectedPatient(state, action: PayloadAction<Patient>) {
      state.selectedPatient = action.payload;
    },
    clearSelectedPatient(state) {
      state.selectedPatient = null;
    },
  },
});

export const { setSelectedPatient, clearSelectedPatient } =
  patientSlice.actions;
export default patientSlice.reducer;
