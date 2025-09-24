import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { getCalendarData, CalendarEvent } from "@/app/services/calendarService";

interface CalendarState {
  events: CalendarEvent[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: CalendarState = {
  events: [],
  status: "idle",
  error: null,
};

export const fetchCalendarEvents = createAsyncThunk(
  "calendar/fetchCalendarEvents",
  async (
    { clinicId, startDate, endDate }: {
      clinicId: number;
      startDate?: string;
      endDate?: string;
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await getCalendarData(clinicId, startDate, endDate);
      if (response.data.success) {
        return response.data.data;
      } else {
        return rejectWithValue(response.message);
      }
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch calendar events"
      );
    }
  }
);

const calendarSlice = createSlice({
  name: "calendar",
  initialState,
  reducers: {
    clearCalendarEvents: (state) => {
      state.events = [];
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCalendarEvents.pending, (state) => {
        state.status = "loading";
        state.error = null;
        console.log("calendarSlice - fetchCalendarEvents.pending");
      })
      .addCase(fetchCalendarEvents.fulfilled, (state, action: PayloadAction<CalendarEvent[]>) => {
        state.status = "succeeded";
        state.events = action.payload;
        console.log("calendarSlice - fetchCalendarEvents.fulfilled - Payload:", action.payload);
      })
      .addCase(fetchCalendarEvents.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
        console.error("calendarSlice - fetchCalendarEvents.rejected - Error:", action.payload);
      });
  },
});

export const { clearCalendarEvents } = calendarSlice.actions;
export default calendarSlice.reducer;
