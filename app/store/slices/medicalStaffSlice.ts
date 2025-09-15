import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getMedicalTeamByClinic } from "@/app/services/service";

interface Doctor {
  id: number;
  fullName: string;
  profilePicture: string | null;
  specialization?: string;
  email?: string;
  phone?: string;
  isActive?: boolean;
}

interface MedicalStaffState {
  doctors: Doctor[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null | undefined;
  lastFetchedClinicId: number | null;
}

const initialState: MedicalStaffState = {
  doctors: [],
  status: "idle",
  error: null,
  lastFetchedClinicId: null,
};

export const fetchDoctorsByClinic = createAsyncThunk(
  "medicalStaff/fetchByClinic",
  async (clinicId: number, { rejectWithValue }) => {
    try {
      const response = await getMedicalTeamByClinic(clinicId.toString());

      console.log("Raw API response:", response);

      // Normalize doctors array safely
      const doctorsArray = Array.isArray(response)
        ? response
        : Array.isArray(response?.data?.data)
        ? response.data.data
        : [];

      console.log("Normalized doctors array:", doctorsArray);

      return doctorsArray;
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to fetch doctors"
      );
    }
  }
);

const medicalStaffSlice = createSlice({
  name: "medicalStaff",
  initialState,
  reducers: {
    // Reset doctors and status
    resetDoctors: (state) => {
      state.doctors = [];
      state.status = "idle";
      state.error = null;
      state.lastFetchedClinicId = null;
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },

    // Add a single doctor (useful for real-time updates)
    addDoctor: (state, action: PayloadAction<Doctor>) => {
      const existingIndex = state.doctors.findIndex(
        (doctor) => doctor.id === action.payload.id
      );

      if (existingIndex === -1) {
        state.doctors.push(action.payload);
      } else {
        // Update existing doctor
        state.doctors[existingIndex] = action.payload;
      }
    },

    // Remove a doctor
    removeDoctor: (state, action: PayloadAction<number>) => {
      state.doctors = state.doctors.filter(
        (doctor) => doctor.id !== action.payload
      );
    },

    // Update a doctor
    updateDoctor: (state, action: PayloadAction<Doctor>) => {
      const index = state.doctors.findIndex(
        (doctor) => doctor.id === action.payload.id
      );

      if (index !== -1) {
        state.doctors[index] = action.payload;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDoctorsByClinic.pending, (state, action) => {
        state.status = "loading";
        state.error = null;
        console.log("Starting to fetch doctors for clinic:", action.meta.arg);
      })
      .addCase(fetchDoctorsByClinic.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.lastFetchedClinicId = action.meta.arg;

        const doctors = action.payload;
        console.log("Successfully fetched doctors:", doctors);

        // Double-check that we have an array
        if (Array.isArray(doctors)) {
          // Deduplicate the array of doctors based on their ID
          const uniqueDoctors = doctors.filter(
            (doctor, index, self) =>
              index === self.findIndex((d) => d.id === doctor.id)
          );

          state.doctors = uniqueDoctors;
          console.log("Unique doctors set in state:", uniqueDoctors.length);
        } else {
          console.error(
            "Received non-array doctors data in fulfilled case:",
            doctors
          );
          state.doctors = [];
        }
      })
      .addCase(fetchDoctorsByClinic.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
        state.doctors = []; // Clear doctors on error
        console.error("Failed to fetch doctors:", action.payload);
      });
  },
});

export const {
  resetDoctors,
  clearError,
  addDoctor,
  removeDoctor,
  updateDoctor,
} = medicalStaffSlice.actions;

export default medicalStaffSlice.reducer;

// Selectors for easy access to state
export const selectDoctors = (state: { medicalStaff: MedicalStaffState }) =>
  state.medicalStaff.doctors;

export const selectDoctorsStatus = (state: {
  medicalStaff: MedicalStaffState;
}) => state.medicalStaff.status;

export const selectDoctorsError = (state: {
  medicalStaff: MedicalStaffState;
}) => state.medicalStaff.error;

export const selectDoctorById =
  (doctorId: number) => (state: { medicalStaff: MedicalStaffState }) =>
    state.medicalStaff.doctors.find((doctor) => doctor.id === doctorId);

export const selectActiveDoctors = (state: {
  medicalStaff: MedicalStaffState;
}) => state.medicalStaff.doctors.filter((doctor) => doctor.isActive !== false);
