import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import {
  createMedicalStaff,
  getDepartments,
  createDepartment,
} from "@/app/services/medicalStaffService";
import {
  MedicalStaffFormData,
  CreateMedicalStaffRequest,
} from "../../form/medicalStaffValidators";

interface MedicalStaffState {
  currentStep: number;
  formData: Partial<MedicalStaffFormData>;
  isPreviewMode: boolean;
  status: "idle" | "loading" | "succeeded" | "failed";
  error?: string;
  departments: string[];
}

const initialState: MedicalStaffState = {
  currentStep: 0,
  formData: {},
  isPreviewMode: false,
  status: "idle",
  error: undefined,
  departments: [],
};

// Thunks
export const submitMedicalStaff = createAsyncThunk(
  "medicalStaff/submit",
  async (payload: CreateMedicalStaffRequest, { rejectWithValue }) => {
    try {
      return await createMedicalStaff(payload);
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchDepartments = createAsyncThunk(
  "medicalStaff/fetchDepartments",
  async (_, { rejectWithValue }) => {
    try {
      return await getDepartments();
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const addDepartment = createAsyncThunk(
  "medicalStaff/addDepartment",
  async (name: string, { rejectWithValue }) => {
    try {
      return await createDepartment(name);
    } catch (err: any) {
      return rejectWithValue(err.message);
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
    },
  },
  extraReducers: (builder) => {
    builder
      // create medical staff
      .addCase(submitMedicalStaff.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(submitMedicalStaff.fulfilled, (state) => {
        state.status = "succeeded";
      })
      .addCase(
        submitMedicalStaff.rejected,
        (state, action: PayloadAction<any>) => {
          state.status = "failed";
          state.error = action.payload;
        }
      )

      // fetch departments
      .addCase(fetchDepartments.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(
        fetchDepartments.fulfilled,
        (state, action: PayloadAction<string[]>) => {
          state.status = "succeeded";
          state.departments = action.payload;
        }
      )
      .addCase(
        fetchDepartments.rejected,
        (state, action: PayloadAction<any>) => {
          state.status = "failed";
          state.error = action.payload;
        }
      )

      // add department
      .addCase(addDepartment.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(
        addDepartment.fulfilled,
        (state, action: PayloadAction<{ name: string }>) => {
          state.status = "succeeded";
          state.departments.push(action.payload.name);
        }
      )
      .addCase(addDepartment.rejected, (state, action: PayloadAction<any>) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { setCurrentStep, updateFormData, setPreviewMode, resetForm } =
  medicalStaffSlice.actions;
export default medicalStaffSlice.reducer;
