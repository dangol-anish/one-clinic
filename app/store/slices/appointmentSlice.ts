import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getAppointmentsByClinic } from "@/app/services/appointmentService";
import { RootState } from "@/app/store/store"; // Import RootState

interface Appointment {
  appointment: any;
  patient: any;
  doctor: any;
}

interface AppointmentState {
  appointments: Appointment[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null | undefined;
}

const initialState: AppointmentState = {
  appointments: [],
  status: "idle",
  error: null,
};

export const fetchAppointmentsByClinic = createAsyncThunk(
  "appointments/fetchByClinic",
  async (clinicId: string, { rejectWithValue }) => {
    try {
      const response = await getAppointmentsByClinic(clinicId);
      return response;
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to fetch appointments"
      );
    }
  }
);

const appointmentSlice = createSlice({
  name: "appointments",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAppointmentsByClinic.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchAppointmentsByClinic.fulfilled, (state, action) => {
        state.status = "succeeded";
        // The service returns an array directly (response.data.data)
        // but be defensive in case of future changes
        const payload = action.payload as any;
        if (Array.isArray(payload)) {
          state.appointments = payload;
        } else if (Array.isArray(payload?.data)) {
          state.appointments = payload.data;
        } else {
          state.appointments = [];
        }
      })
      .addCase(fetchAppointmentsByClinic.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export default appointmentSlice.reducer;

export const selectAppointments = (state: RootState) => {
  console.log("Selector returning:", state.appointments.appointments);
  return state.appointments.appointments;
};

export const selectAppointmentsStatus = (state: RootState) =>
  state.appointments.status;

export const selectAppointmentsError = (state: RootState) =>
  state.appointments.error;
