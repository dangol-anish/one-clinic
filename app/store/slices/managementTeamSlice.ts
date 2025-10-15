import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { ManagementTeamFormData } from "@/app/form/managementTeamValidators";
import {
  onboardManagementTeam,
  getManagementTeam,
  updateManagementTeam,
  deleteManagementTeam,
  getManagementTeamMemberById,
} from "@/app/services/managementTeamService";

// Define the DTO structure expected by the backend API for a single member
export interface ManagementTeamMemberDto {
  id: string;
  clinicId: number;
  fullName: string;
  role: "receptionist" | "accountant";
  gender?: "male" | "female" | "other";
  age?: number;
  phoneNumber?: string;
  email?: string;
  department?: string;
  address?: string;
  images?: string[]; // Array of base64 strings for profile image
  status?: "active" | "inactive";
  workingDays?: Array<{
    dayOfWeek: string;
    isActive: boolean;
    timeSlots?: Array<{
      startTime: string;
      endTime: string;
    }>;
  }>;
  createdAt: string;
  updatedAt: string;
}

interface ManagementTeamState {
  managementTeamMembers: ManagementTeamMemberDto[];
  managementTeamMemberToEdit: ManagementTeamMemberDto | null;
  isEditingManagementTeam: boolean;
  status: "idle" | "loading" | "succeeded" | "failed";
  editMemberStatus: "idle" | "loading" | "succeeded" | "failed"; // New property for individual member edit loading
  error: string | null | undefined;
  lastFetchedClinicId: number | null;
  formData: Partial<ManagementTeamMemberDto>; // For form data during edit/add
  editMode: boolean; // To indicate if we are in edit mode
  currentManagementTeamId: string | null; // ID of the member being edited
  selectedManagementTeamMember: ManagementTeamMemberDto | null; // To store the data of the member currently being viewed/edited
}

const initialState: ManagementTeamState = {
  managementTeamMembers: [],
  managementTeamMemberToEdit: null,
  isEditingManagementTeam: false,
  status: "idle",
  editMemberStatus: "idle", // Initialize new property
  error: null,
  lastFetchedClinicId: null,
  formData: {},
  editMode: false,
  currentManagementTeamId: null,
  selectedManagementTeamMember: null,
};

// Async thunk for onboarding a new management team member
export const onboardManagementTeamThunk = createAsyncThunk(
  "managementTeam/onboard",
  async (payload: any, { rejectWithValue }) => {
    try {
      const response = await onboardManagementTeam(payload);
      return response.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message ||
          err.message ||
          "Failed to onboard management team member"
      );
    }
  }
);

export const getManagementTeamThunk = createAsyncThunk(
  "managementTeam/getManagementTeam",
  async (clinicId: string, { rejectWithValue }) => {
    try {
      const response = await getManagementTeam(clinicId);
      return response.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message ||
          err.message ||
          "Failed to fetch management team members"
      );
    }
  }
);

export const updateManagementTeamThunk = createAsyncThunk(
  "managementTeam/updateManagementTeam",
  async (
    {
      clinicId,
      memberId,
      payload,
    }: { clinicId: string; memberId: string; payload: Partial<any> },
    { rejectWithValue }
  ) => {
    try {
      const response = await updateManagementTeam(clinicId, memberId, payload);
      return response.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message ||
          err.message ||
          `Failed to update management team member with ID ${memberId}`
      );
    }
  }
);

export const deleteManagementTeamThunk = createAsyncThunk(
  "managementTeam/deleteManagementTeam",
  async (
    { clinicId, memberId }: { clinicId: string; memberId: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await deleteManagementTeam(clinicId, memberId);
      return response.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message ||
          err.message ||
          `Failed to delete management team member with ID ${memberId}`
      );
    }
  }
);

export const fetchManagementTeamMemberForEdit = createAsyncThunk(
  "managementTeam/fetchManagementTeamMemberForEdit",
  async (
    { clinicId, memberId }: { clinicId: string; memberId: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await getManagementTeamMemberById(clinicId, memberId);
      // The response from getManagementTeamMemberById directly contains the management team member data
      if (response) {
        return response;
      }
      return rejectWithValue(
        "Management team member data not found in response."
      );
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const managementTeamSlice = createSlice({
  name: "managementTeam",
  initialState,
  reducers: {
    setEditMode: (
      state,
      action: PayloadAction<{ enable: boolean; id?: string }>
    ) => {
      state.editMode = action.payload.enable;
      state.currentManagementTeamId = action.payload.id || null;
      if (!action.payload.enable) {
        state.formData = {};
        state.selectedManagementTeamMember = null;
      }
    },
    resetForm: (state) => {
      state.formData = {};
      state.editMode = false;
      state.currentManagementTeamId = null;
      state.selectedManagementTeamMember = null;
    },
    clearManagementTeamEditState: (state) => {
      state.managementTeamMemberToEdit = null;
      state.isEditingManagementTeam = false;
      state.status = "idle";
      state.editMemberStatus = "idle"; // Reset new status
      state.error = null;
    },
    // Add other reducers as needed for fetching, updating, deleting
  },
  extraReducers: (builder) => {
    builder
      .addCase(onboardManagementTeamThunk.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(onboardManagementTeamThunk.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.managementTeamMembers.push(action.payload);
      })
      .addCase(onboardManagementTeamThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })
      .addCase(getManagementTeamThunk.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(getManagementTeamThunk.fulfilled, (state, action) => {
        state.status = "succeeded";
        const managementTeamMembersArray = Array.isArray(action.payload.data)
          ? action.payload.data
          : [];
        state.managementTeamMembers = managementTeamMembersArray;
      })
      .addCase(getManagementTeamThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })
      .addCase(updateManagementTeamThunk.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(updateManagementTeamThunk.fulfilled, (state, action) => {
        state.status = "succeeded";
        const index = state.managementTeamMembers.findIndex(
          (member) => member.id === action.payload.id
        );
        if (index !== -1) {
          state.managementTeamMembers[index] = action.payload;
        }
      })
      .addCase(updateManagementTeamThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })
      .addCase(deleteManagementTeamThunk.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(deleteManagementTeamThunk.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.managementTeamMembers = state.managementTeamMembers.filter(
          (member) => member.id !== action.payload.id
        );
      })
      .addCase(deleteManagementTeamThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })
      .addCase(fetchManagementTeamMemberForEdit.pending, (state) => {
        state.editMemberStatus = "loading"; // Use dedicated status
        state.isEditingManagementTeam = true;
        state.managementTeamMemberToEdit = null;
        state.error = null; // Clear error on new attempt
      })
      .addCase(
        fetchManagementTeamMemberForEdit.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.editMemberStatus = "succeeded"; // Use dedicated status
          state.managementTeamMemberToEdit = action.payload;
          state.isEditingManagementTeam = true;
        }
      )
      .addCase(fetchManagementTeamMemberForEdit.rejected, (state, action) => {
        state.editMemberStatus = "failed"; // Use dedicated status
        state.error = action.payload as string;
        state.isEditingManagementTeam = false;
        state.managementTeamMemberToEdit = null;
      });
  },
});

export const { setEditMode, resetForm, clearManagementTeamEditState } =
  managementTeamSlice.actions;
export default managementTeamSlice.reducer;
