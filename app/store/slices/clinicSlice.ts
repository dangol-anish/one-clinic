import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import {
  createOrUpdateClinic,
  getMyClinic,
  updateClinic,
  getAllClinics,
  ClinicOnboardingPayload,
  ClinicUpdatePayload,
  ClinicData,
  ApiResponse,
  getClinicQrCode,
} from "@/app/services/clinicService";

interface ClinicState {
  clinic?: ApiResponse<ClinicData>;
  clinics?: ClinicData[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error?: string;
  clinicName?: string;
  phoneNumber?: string;
  qrCodeImage?: string;
}

const initialState: ClinicState = {
  clinic: undefined,
  clinics: undefined,
  status: "idle",
  error: undefined,
  clinicName: undefined,
  phoneNumber: undefined,
  qrCodeImage: undefined,
};

// Async thunks
export const submitClinicOnboarding = createAsyncThunk(
  "clinic/onboard",
  async (payload: ClinicOnboardingPayload, { rejectWithValue }) => {
    try {
      const clinicData = await createOrUpdateClinic(payload);
      return clinicData;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchMyClinic = createAsyncThunk(
  "clinic/fetchMy",
  async (_, { rejectWithValue }) => {
    try {
      const clinicData = await getMyClinic();

      return clinicData;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const updateMyClinic = createAsyncThunk(
  "clinic/update",
  async (payload: ClinicUpdatePayload, { rejectWithValue }) => {
    try {
      const clinicData = await updateClinic(payload);
      return clinicData;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchAllClinics = createAsyncThunk(
  "clinic/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const clinicsData = await getAllClinics();
      return clinicsData;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchClinicQrCode = createAsyncThunk(
  "clinic/fetchQrCode",
  async (clinicId: string, { rejectWithValue }) => {
    try {
      const qrCodeData = await getClinicQrCode(clinicId);
      return qrCodeData;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

const clinicSlice = createSlice({
  name: "clinic",
  initialState,
  reducers: {
    resetClinic: (state) => Object.assign(state, initialState),
    clearError: (state) => {
      state.error = undefined;
    },
    setClinicDetails: (
      state,
      action: PayloadAction<{ clinicName: string; phoneNumber: string }>
    ) => {
      state.clinicName = action.payload.clinicName;
      state.phoneNumber = action.payload.phoneNumber;
    },
  },
  extraReducers: (builder) => {
    builder
      // Clinic Onboarding
      .addCase(submitClinicOnboarding.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(
        submitClinicOnboarding.fulfilled,
        (state, action: PayloadAction<ClinicData>) => {
          state.status = "succeeded";

          state.clinic = { success: true, data: action.payload };
        }
      )
      .addCase(
        submitClinicOnboarding.rejected,
        (state, action: PayloadAction<any>) => {
          state.status = "failed";
          state.error = action.payload;
        }
      )
      // Fetch My Clinic
      .addCase(fetchMyClinic.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(
        fetchMyClinic.fulfilled,
        (state, action: PayloadAction<ApiResponse<ClinicData>>) => {
          state.status = "succeeded";
          state.clinic = action.payload;
          console.log("fetchMyClinic.fulfilled: action.payload:", action.payload); // DEBUG
          console.log("fetchMyClinic.fulfilled: state.clinic after update:", state.clinic); // DEBUG
        }
      )
      .addCase(fetchMyClinic.rejected, (state, action: PayloadAction<any>) => {
        state.status = "failed";
        state.error = action.payload;
        console.error("fetchMyClinic.rejected: Error payload:", action.payload); // DEBUG
      })
      // Update Clinic
      .addCase(updateMyClinic.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(
        updateMyClinic.fulfilled,
        (state, action: PayloadAction<ClinicData>) => {
          state.status = "succeeded";

          state.clinic = { success: true, data: action.payload };
        }
      )
      .addCase(updateMyClinic.rejected, (state, action: PayloadAction<any>) => {
        state.status = "failed";
        state.error = action.payload;
      })
      // Fetch All Clinics
      .addCase(fetchAllClinics.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(
        fetchAllClinics.fulfilled,
        (state, action: PayloadAction<ClinicData[]>) => {
          state.status = "succeeded";
          state.clinics = action.payload;
        }
      )
      .addCase(
        fetchAllClinics.rejected,
        (state, action: PayloadAction<any>) => {
          state.status = "failed";
          state.error = action.payload;
        }
      )
      // Fetch Clinic QR Code
      .addCase(fetchClinicQrCode.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(
        fetchClinicQrCode.fulfilled,
        (state, action: PayloadAction<string>) => {
          state.status = "succeeded";
          state.qrCodeImage = action.payload;
          console.log("fetchClinicQrCode.fulfilled: QR Code Data:", action.payload); // Log raw response
        }
      )
      .addCase(
        fetchClinicQrCode.rejected,
        (state, action: PayloadAction<any>) => {
          state.status = "failed";
          state.error = action.payload;
          console.error("fetchClinicQrCode.rejected: Error payload:", action.payload); // DEBUG
        }
      );
  },
});

export const { resetClinic, clearError, setClinicDetails } =
  clinicSlice.actions;
export default clinicSlice.reducer;
