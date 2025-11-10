import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import {
  authenticatePatient,
  PatientAuthPayload,
  getPatientAccountDetails,
} from "@/app/services/patientAuthService";
import { jwtDecode } from "jwt-decode"; // Assuming jwt-decode is installed

interface Patient {
  id: string;
  fullName: string;
  mobileNumber: string;
  // Add other patient properties as needed from the API response
  // Example: email, gender, age, remarks, bloodGroup, healthProblems, familyMembers
}

interface PatientAuthState {
  token: string | null;
  patient: Patient | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: PatientAuthState = {
  token: null,
  patient: null,
  status: "idle",
  error: null,
};

export const patientLogin = createAsyncThunk(
  "patientAuth/login",
  async (payload: PatientAuthPayload, { rejectWithValue }) => {
    try {
      const response = await authenticatePatient(payload);
      // Backend shape: { message: "SUCCESS", data: { success: true, data: { token, patient, ... } } }
      const envelope = (response as any)?.data;
      const inner = envelope?.data;
      const isSuccess = !!inner?.success;
      const authData = inner?.data;

      if (isSuccess && authData?.token && authData?.patient) {
        const { token, patient } = authData;
        let fullPatientData = { ...patient };

        try {
          const accountDetailsResponse = await getPatientAccountDetails(
            patient.id, // Assuming patient.id is available here, if not, this will still fail
            token
          );
          console.log(
            "Patient account details from GET /patients/:id/account:",
            accountDetailsResponse.data.data
          );
          fullPatientData = { ...fullPatientData, ...accountDetailsResponse.data.data };
        } catch (e) {
          console.error(
            "Could not fetch patient account details after login:",
            e
          );
        }

        return { token, patient: fullPatientData }; // Return the merged patient data
      } else {
        console.error("Login failed: Raw response data:", (response as any)?.data);
        const message =
          inner?.message ||
          envelope?.message ||
          "Login failed";
        return rejectWithValue(message);
      }
    } catch (err: any) {
      console.error("Login failed with raw error object:", err);
      return rejectWithValue(err);
    }
  }
);

export const checkAuthStatus = createAsyncThunk(
  "patientAuth/checkAuthStatus",
  async (_, { dispatch, rejectWithValue }) => {
    const token =
      localStorage.getItem("patientToken") ||
      sessionStorage.getItem("patientToken");

    if (!token) {
      return rejectWithValue("No token found");
    }

    try {
      const decodedToken: { id: string; role: string; [key: string]: any } =
        jwtDecode(token);
      const patientId = decodedToken.id;

      // Attempt to fetch patient profile to validate token and get fresh data
      const response = await getPatientAccountDetails(patientId);
      console.log(
        "checkAuthStatus: getPatientAccountDetails response:",
        response
      );
      if (response.data.success && response.data.data) {
        const patientDataWithId = { ...response.data.data, id: patientId };
        dispatch(setPatientToken(token)); // Re-set token in state
        dispatch(setPatientData(patientDataWithId)); // Set patient data in state
        return { token, patient: patientDataWithId };
      } else {
        console.error(
          "checkAuthStatus: Profile fetch failed or token invalid:",
          response.data.message
        );
        dispatch(resetPatientAuth()); // Clear invalid patient session
        return rejectWithValue(
          response.data.message || "Token invalid or profile fetch failed"
        );
      }
    } catch (err: any) {
      console.error(
        "checkAuthStatus: Error during token verification or profile fetch:",
        err
      );
      dispatch(resetPatientAuth()); // Clear invalid patient session
      const errorMsg = err.message || "Failed to verify token";
      return rejectWithValue(errorMsg);
    }
  }
);

const patientAuthSlice = createSlice({
  name: "patientAuth",
  initialState,
  reducers: {
    resetPatientAuth: (state) => {
      console.log(
        "resetPatientAuth: Clearing patient authentication state and storage."
      );
      Object.assign(state, initialState);
      localStorage.removeItem("patientToken");
      sessionStorage.removeItem("patientToken");
    },
    setPatientToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
      localStorage.setItem("patientToken", action.payload);
      sessionStorage.setItem("patientToken", action.payload);
    },
    setPatientData: (state, action: PayloadAction<Patient>) => {
      state.patient = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(patientLogin.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(
        patientLogin.fulfilled,
        (state, action: PayloadAction<{ token: string; patient: Patient }>) => {
          console.log(
            "patientLogin.fulfilled: Payload token received:",
            action.payload.token
          );
          state.status = "succeeded";
          state.token = action.payload.token;
          state.patient = action.payload.patient;
          console.log(
            "patientLogin.fulfilled: Attempting to set token in localStorage/sessionStorage..."
          );
          localStorage.setItem("patientToken", action.payload.token);
          sessionStorage.setItem("patientToken", action.payload.token);
          console.log(
            "patientLogin.fulfilled: Token set. localStorage value:",
            localStorage.getItem("patientToken")
          );
        }
      )
      .addCase(patientLogin.rejected, (state, action: PayloadAction<any>) => {
        state.status = "failed";
        state.error = action.payload;
        state.token = null;
        state.patient = null;
        localStorage.removeItem("patientToken");
        sessionStorage.removeItem("patientToken");
      })
      .addCase(checkAuthStatus.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(
        checkAuthStatus.fulfilled,
        (state, action: PayloadAction<{ token: string; patient: Patient }>) => {
          state.status = "succeeded";
          state.token = action.payload.token;
          state.patient = action.payload.patient;
        }
      )
      .addCase(
        checkAuthStatus.rejected,
        (state, action: PayloadAction<any>) => {
          state.status = "failed";
          state.error = action.payload;
          state.token = null;
          state.patient = null;
          localStorage.removeItem("patientToken");
          sessionStorage.removeItem("patientToken");
        }
      );
  },
});

export const { resetPatientAuth, setPatientToken, setPatientData } =
  patientAuthSlice.actions;
export default patientAuthSlice.reducer;
