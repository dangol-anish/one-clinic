// store/slices/clinicOnboardingSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ClinicOnboardingState {
  role: string;
  photo: File | null;
  clinicName: string;
  clinicContact: string;
  address: string;
  clinicType: string;
  domainOption: string;
  preferredDomain: string;
  size: string;
  primaryColor: string;
  secondaryColor: string;
  plan: string;
  appointmentExpectation: string;
}

const initialState: ClinicOnboardingState = {
  role: "",
  photo: null,
  clinicName: "",
  clinicContact: "",
  address: "",
  clinicType: "",
  domainOption: "",
  preferredDomain: "",
  size: "",
  primaryColor: "",
  secondaryColor: "",
  plan: "",
  appointmentExpectation: "",
};

const clinicOnboardingSlice = createSlice({
  name: "clinicOnboarding",
  initialState,
  reducers: {
    setField: (
      state,
      action: PayloadAction<{ field: keyof ClinicOnboardingState; value: any }>
    ) => {
      state[action.payload.field] = action.payload.value;
    },
    resetOnboarding: () => initialState,
  },
});

export const { setField, resetOnboarding } = clinicOnboardingSlice.actions;
export default clinicOnboardingSlice.reducer;
