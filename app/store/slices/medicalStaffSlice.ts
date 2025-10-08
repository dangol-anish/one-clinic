import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  getMedicalStaff,
  getMedicalStaffById,
  MedicalStaffPayload,
  deleteMedicalStaff,
} from "@/app/services/medicalStaffService";

interface TimeSlot {
  startTime: string;
  endTime: string;
  maxPatients: number;
}

interface WorkingDay {
  dayOfWeek: string;
  isActive: boolean;
  timeSlots: TimeSlot[];
}

export interface MedicalStaffDto {
  id: string;
  fullName: string;
  profilePicture?: string | null;
  specializations?: string[];
  email?: string;
  phone?: string;
  isActive?: boolean;
  images?: string[];
  category: string;
  department: string;
  status: string;
  gender?: string;
  age?: number;
  phoneNumber?: string;
  address?: string;
  documents?: string[];
  degrees?: string;
  nmcNumber?: string;
  experience?: number;
  patientsServed?: number;
  doctorStatus?: boolean;
  workingDays?: WorkingDay[];
  consultationFee?: number;
  followUpFee?: number;
}

interface Doctor extends MedicalStaffDto {
  // Doctor specific fields if any, otherwise it's just MedicalStaffDto
}

interface MedicalStaffState {
  doctors: Doctor[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null | undefined;
  lastFetchedClinicId: number | null;
  departments: string[];
  formData: Partial<MedicalStaffDto>; // For form data
  editMode: boolean; // To indicate if we are in edit mode
  currentMedicalStaffId: string | null; // ID of the staff being edited
  selectedMedicalStaff: MedicalStaffDto | null; // To store the medical staff data when in edit mode
}

const initialState: MedicalStaffState = {
  doctors: [],
  status: "idle",
  error: null,
  lastFetchedClinicId: null,
  formData: {},
  editMode: false,
  currentMedicalStaffId: null,
  selectedMedicalStaff: null,
  departments: [],
};

export const fetchDoctorsByClinic = createAsyncThunk(
  "medicalStaff/fetchByClinic",
  async (clinicId: number, { rejectWithValue }) => {
    try {
      const response = await getMedicalStaff(clinicId.toString());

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

export const fetchMedicalStaffForEdit = createAsyncThunk(
  "medicalStaff/fetchForEdit",
  async (
    { clinicId, staffId }: { clinicId: number; staffId: string },
    { rejectWithValue }
  ) => {
    try {
      const responseFromService = await getMedicalStaffById(
        clinicId.toString(),
        staffId.toString()
      );
      console.log(
        "Raw data from backend (before transformation):",
        responseFromService
      );

      // Extract the actual data from the nested structure
      const actualData = responseFromService?.data?.data;

      if (!actualData || !actualData.doctor) {
        throw new Error(
          "Invalid medical staff data received from API: 'doctor' field is missing or data is malformed."
        );
      }

      const professionalInfo = actualData.professionalInfo?.[0] || {};
      const serviceInfo = actualData.services?.[0] || {};

      const transformedData: MedicalStaffDto = {
        id: String(actualData.doctor.id),
        fullName: actualData.doctor.fullName,
        category: actualData.doctor.category,
        gender: actualData.doctor.gender,
        age: actualData.doctor.age,
        phoneNumber: actualData.doctor.phoneNumber,
        email: actualData.doctor.email,
        department: actualData.doctor.department,
        address: actualData.doctor.address,
        images: actualData.doctor.images,
        status: actualData.doctor.status,
        isActive: actualData.doctor.status === "active",
        doctorStatus: actualData.doctor.status === "active",

        degrees: professionalInfo.degrees,
        specializations: professionalInfo.specialization
          ? [professionalInfo.specialization]
          : [],
        nmcNumber: professionalInfo.nmcNumber,
        experience: professionalInfo.experience,
        patientsServed: professionalInfo.patientsServed,
        documents: professionalInfo.documents,

        consultationFee: serviceInfo.consultationFee,
        followUpFee: serviceInfo.followUpFee,

        workingDays: actualData.schedules,
      };

      return transformedData;
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.message ||
          error?.message ||
          `Failed to fetch medical staff with ID ${staffId}`
      );
    }
  }
);

export const deleteMedicalStaffThunk = createAsyncThunk(
  "medicalStaff/deleteMedicalStaff",
  async (
    { clinicId, staffId }: { clinicId: string; staffId: string },
    { rejectWithValue }
  ) => {
    try {
      await deleteMedicalStaff(clinicId, staffId);
      return staffId; // Return the ID of the deleted staff member
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message ||
          err.message ||
          `Failed to delete medical staff member with ID ${staffId}`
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
        (doctor) => String(doctor.id) !== String(action.payload)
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
    updateFormData: (
      state,
      action: PayloadAction<Partial<MedicalStaffPayload>>
    ) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    setEditMode: (
      state,
      action: PayloadAction<{ enable: boolean; id?: string }>
    ) => {
      state.editMode = action.payload.enable;
      state.currentMedicalStaffId = action.payload.id || null;
      console.log("medicalStaffSlice: setEditMode payload:", action.payload);
      if (!action.payload.enable) {
        state.formData = {};
        state.selectedMedicalStaff = null;
      }
    },
    resetForm: (state) => {
      state.formData = {};
      state.editMode = false;
      state.currentMedicalStaffId = null;
      state.selectedMedicalStaff = null;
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
      })
      .addCase(fetchMedicalStaffForEdit.pending, (state, action) => {
        state.status = "loading";
        state.error = null;
        console.log(
          "medicalStaffSlice: fetchMedicalStaffForEdit.pending for clinicId:",
          action.meta.arg.clinicId,
          "staffId:",
          action.meta.arg.staffId
        );
      })
      .addCase(fetchMedicalStaffForEdit.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.selectedMedicalStaff = action.payload;
        state.formData = action.payload; // Populate form with fetched data
        console.log(
          "Fetched and transformed medical staff data for edit:",
          action.payload
        );
      })
      .addCase(fetchMedicalStaffForEdit.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
        state.selectedMedicalStaff = null;
        state.formData = {};
      })
      .addCase(deleteMedicalStaffThunk.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(deleteMedicalStaffThunk.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.doctors = state.doctors.filter(
          (doctor) => doctor.id !== action.payload
        );
      })
      .addCase(deleteMedicalStaffThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export const {
  resetDoctors,
  clearError,
  addDoctor,
  removeDoctor,
  updateDoctor,
  updateFormData,
  setEditMode,
  resetForm,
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
    state.medicalStaff.doctors.find(
      (doctor) => String(doctor.id) === String(doctorId)
    );

export const selectActiveDoctors = (state: {
  medicalStaff: MedicalStaffState;
}) => state.medicalStaff.doctors.filter((doctor) => doctor.isActive !== false);

export const selectFormData = (state: { medicalStaff: MedicalStaffState }) =>
  state.medicalStaff.formData;

export const selectEditMode = (state: { medicalStaff: MedicalStaffState }) =>
  state.medicalStaff.editMode;

export const selectCurrentMedicalStaffId = (state: {
  medicalStaff: MedicalStaffState;
}) => state.medicalStaff.currentMedicalStaffId;

export const selectSelectedMedicalStaff = (state: {
  medicalStaff: MedicalStaffState;
}) => state.medicalStaff.selectedMedicalStaff;
