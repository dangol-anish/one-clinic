import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { medicalStaffService } from "@/app/services/medicalStaffService";
import {
  MedicalStaffFormData,
  MedicalStaffDto,
} from "../../form/medicalStaffValidators";

interface MedicalStaffState {
  currentStep: number;
  formData: Partial<MedicalStaffFormData>;
  isPreviewMode: boolean;
  status: "idle" | "loading" | "succeeded" | "failed";
  error?: string;
  departments: string[];
  lastSubmissionResult?: any;
  staffIdToEdit: string | null;
  isEditMode: boolean;
  editedStaffData: MedicalStaffDto | null;
}

const initialState: MedicalStaffState = {
  currentStep: 0,
  formData: {},
  isPreviewMode: false,
  status: "idle",
  error: undefined,
  departments: [
    "Cardiology",
    "Dermatology",
    "Emergency Medicine",
    "General Medicine",
    "Gynecology",
    "Neurology",
    "Orthopedics",
    "Pediatrics",
    "Radiology",
    "Surgery",
  ],
  lastSubmissionResult: undefined,
  staffIdToEdit: null,
  isEditMode: false,
  editedStaffData: null,
};

// Async thunk for onboarding medical staff
export const onboardMedicalStaff = createAsyncThunk(
  "medicalStaff/onboard",
  async (payload: MedicalStaffDto, { rejectWithValue }) => {
    try {
      console.log("Redux Thunk: Starting onboard process...");
      console.log("Redux Thunk: Payload:", JSON.stringify(payload, null, 2));

      const result = await medicalStaffService.onboardMedicalStaff(payload);

      console.log("Redux Thunk: Onboard successful:", result);
      return result;
    } catch (error: any) {
      console.error("Redux Thunk: Onboard failed:", error);
      return rejectWithValue(
        error.message || "Failed to onboard medical staff"
      );
    }
  }
);

// Async thunk for fetching medical staff for edit
export const fetchMedicalStaffForEdit = createAsyncThunk(
  "medicalStaff/fetchForEdit",
  async ({ clinicId, staffId }: { clinicId: number; staffId: string }, { rejectWithValue }) => {
    try {
      const data = await medicalStaffService.getMedicalStaffById(clinicId, staffId);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch medical staff for edit");
    }
  }
);

// Async thunk for updating medical staff
export const updateMedicalStaff = createAsyncThunk(
  "medicalStaff/update",
  async (payload: { clinicId: number; staffId: string; data: MedicalStaffDto }, { rejectWithValue }) => {
    try {
      const result = await medicalStaffService.updateMedicalStaff(payload.clinicId, payload.staffId, payload.data);
      return result;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to update medical staff");
    }
  }
);

// Async thunk for fetching departments
export const fetchDepartments = createAsyncThunk(
  "medicalStaff/fetchDepartments",
  async (_, { rejectWithValue }) => {
    try {
      const departments = await medicalStaffService.getDepartments();
      return departments;
    } catch (error: any) {
      console.error("Failed to fetch departments:", error);
      return rejectWithValue(error.message || "Failed to fetch departments");
    }
  }
);

// Async thunk for creating departments
export const createDepartment = createAsyncThunk(
  "medicalStaff/createDepartment",
  async (name: string, { rejectWithValue }) => {
    try {
      const result = await medicalStaffService.createDepartment(name);
      return { name, result };
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to create department");
    }
  }
);

const medicalStaffSlice = createSlice({
  name: "medicalStaff",
  initialState,
  reducers: {
    setCurrentStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },

    updateFormData: (
      state,
      action: PayloadAction<Partial<MedicalStaffFormData>>
    ) => {
      state.formData = { ...state.formData, ...action.payload };
    },

    setPreviewMode: (state, action: PayloadAction<boolean>) => {
      state.isPreviewMode = action.payload;
    },

    resetForm: (state) => {
      state.currentStep = 0;
      state.formData = {};
      state.isPreviewMode = false;
      state.status = "idle";
      state.error = undefined;
      state.lastSubmissionResult = undefined;
      state.staffIdToEdit = null;
      state.isEditMode = false;
      state.editedStaffData = null;
    },

    resetStatus: (state) => {
      state.status = "idle";
      state.error = undefined;
    },

    addDepartmentLocal: (state, action: PayloadAction<string>) => {
      if (!state.departments.includes(action.payload)) {
        state.departments.push(action.payload);
      }
    },

    setDepartments: (state, action: PayloadAction<string[]>) => {
      state.departments = action.payload;
    },

    clearError: (state) => {
      state.error = undefined;
    },

    setEditMode: (state, action: PayloadAction<{ id: string | null; isEdit: boolean }>) => {
      state.staffIdToEdit = action.payload.id;
      state.isEditMode = action.payload.isEdit;
      if (!action.payload.isEdit) {
        state.editedStaffData = null;
      }
    },

    setEditedStaffData: (state, action: PayloadAction<MedicalStaffDto | null>) => {
      state.editedStaffData = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      // Onboard medical staff cases
      .addCase(onboardMedicalStaff.pending, (state) => {
        console.log("Redux: onboardMedicalStaff pending");
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(onboardMedicalStaff.fulfilled, (state, action) => {
        console.log("Redux: onboardMedicalStaff fulfilled", action.payload);
        state.status = "succeeded";
        state.lastSubmissionResult = action.payload;
        state.error = undefined;
      })
      .addCase(onboardMedicalStaff.rejected, (state, action) => {
        console.log("Redux: onboardMedicalStaff rejected", action.payload);
        state.status = "failed";
        state.error = action.payload as string;
      })

      // Fetch medical staff for edit cases
      .addCase(fetchMedicalStaffForEdit.pending, (state) => {
        console.log("Redux: fetchMedicalStaffForEdit pending"); // Added log
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(fetchMedicalStaffForEdit.fulfilled, (state, action) => {
        console.log("Redux: fetchMedicalStaffForEdit fulfilled", action.payload); // Added log
        state.status = "succeeded";
        state.editedStaffData = action.payload; // Store fetched data
      })
      .addCase(fetchMedicalStaffForEdit.rejected, (state, action) => {
        console.log("Redux: fetchMedicalStaffForEdit rejected", action.payload); // Added log
        state.status = "failed";
        state.error = action.payload as string;
        state.editedStaffData = null;
      })

      // Update medical staff cases
      .addCase(updateMedicalStaff.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(updateMedicalStaff.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.lastSubmissionResult = action.payload;
        state.error = undefined;
        state.isEditMode = false;
        state.staffIdToEdit = null;
        state.editedStaffData = null;
      })
      .addCase(updateMedicalStaff.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })

      // Fetch departments cases
      .addCase(fetchDepartments.pending, (state) => {
        // Don't change main status for department fetching
      })
      .addCase(fetchDepartments.fulfilled, (state, action) => {
        state.departments = action.payload;
      })
      .addCase(fetchDepartments.rejected, (state, action) => {
        console.error("Failed to fetch departments:", action.payload);
        // Keep default departments on error
      })

      // Create department cases
      .addCase(createDepartment.pending, (state) => {
        // Don't change main status for department creation
      })
      .addCase(createDepartment.fulfilled, (state, action) => {
        if (!state.departments.includes(action.payload.name)) {
          state.departments.push(action.payload.name);
        }
      })
      .addCase(createDepartment.rejected, (state, action) => {
        console.error("Failed to create department:", action.payload);
      });
  },
});

export const {
  setCurrentStep,
  updateFormData,
  setPreviewMode,
  resetForm,
  resetStatus,
  addDepartmentLocal,
  setDepartments,
  clearError,
  setEditMode,
  setEditedStaffData,
} = medicalStaffSlice.actions;

export default medicalStaffSlice.reducer;
