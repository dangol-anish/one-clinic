## Patient Login Flow - Success Implementation Plan

This document outlines the step-by-step process for implementing the successful patient login flow, integrating with the existing Redux Toolkit architecture and services.

---

### Phase 1: Redux Slice and Store Integration

**Step 1: Create `patientAuthSlice.ts`**

*   **Action:** Create a new file: `/Users/anishdangol/Downloads/one-clinic/app/store/slices/patientAuthSlice.ts`.
*   **Content:** This file will define the Redux slice for patient authentication.
    *   Define `PatientAuthState` interface to type the slice's state, including `token`, `patient` object, `status` (idle, loading, succeeded, failed), and `error`.
    *   Define `initialState` for `PatientAuthState`.
    *   Create `patientLogin` using `createAsyncThunk`. This thunk will:
        *   Take `PatientAuthPayload` (mobileNumber, accountPin) as input.
        *   Call the `authenticatePatient` service function.
        *   Return `response.data` on success (which contains `token` and `patient` object).
        *   Use `rejectWithValue` to pass error messages on failure.
    *   Define `patientAuthSlice` using `createSlice`. This slice will include:
        *   `name: "patientAuth"`.
        *   `initialState`.
        *   `reducers`:
            *   `resetPatientAuth`: To clear the state and remove tokens from `localStorage`/`sessionStorage` (for logout).
            *   `setPatientToken`: To manually set the token (if needed, e.g., on app load from storage).
            *   `setPatientData`: To manually set patient data.
        *   `extraReducers`: To handle the lifecycle actions of `patientLogin` thunk:
            *   `patientLogin.pending`: Set `status` to `"loading"`, clear `error`.
            *   `patientLogin.fulfilled`: Set `status` to `"succeeded"`, store `action.payload.token` in state and `localStorage`/`sessionStorage`, store `action.payload.patient` in state.
            *   `patientLogin.rejected`: Set `status` to `"failed"`, store `error`, clear `token` and `patient` from state and storage.

**Step 2: Integrate `patientAuthSlice` into `store.ts`**

*   **Action:** Modify `/Users/anishdangol/Downloads/one-clinic/app/store/store.ts`.
*   **Content Changes:**
    *   Import the `patientAuthReducer` from the newly created slice file.
    *   Add `patientAuth: patientAuthReducer` to the `reducer` object within `configureStore`.

### Phase 2: `LoginModal` Integration

**Step 3: Modify `LoginModal.tsx` to Dispatch Login Action**

*   **Action:** Modify `/Users/anishdangol/Downloads/one-clinic/app/components/shared/login-modal/LoginModal.tsx`.
*   **Content Changes:**
    *   Import `useDispatch` from `react-redux` and the `patientLogin` thunk from `patientAuthSlice`. Also import `AppDispatch` type.
    *   Initialize `dispatch` using `useDispatch<AppDispatch>()`.
    *   Modify the `handleSubmit` function:
        *   It will become an `async` function.
        *   It will dispatch `patientLogin(loginData)`.
        *   It will use `.unwrap()` on the dispatched thunk to handle the promise chain.
        *   On successful completion of the thunk (within the `try` block after `await dispatch(...).unwrap()`):
            *   Call `onClose()` to close the modal.
            *   Optionally, display a success toast notification.
        *   The `catch` block will remain to handle errors, displaying them via `toast.error`.

### Phase 3: Navbar UI Update

**Step 4: Modify `Navbar.tsx` to Display Patient Info**

*   **Action:** Modify `/Users/anishdangol/Downloads/one-clinic/app/components/shared/navbar/Navbar.tsx`.
*   **Content Changes:**
    *   Import `useSelector` from `react-redux` and `RootState` type.
    *   Use `useSelector` to extract `token` (aliased as `patientToken`) and `patient` data from `state.patientAuth`.
    *   Locate the `ButtonContainer` where the "Login" and "Book Appointment" buttons are currently rendered.
    *   Implement conditional rendering:
        *   If `patientToken` exists, render patient-specific UI (e.g., patient's `fullName` or an avatar, and a "Logout" button).
        *   If `patientToken` does not exist, render the existing "Login" and "Book Appointment" buttons.
    *   Add a `handleLogout` function that dispatches the `resetPatientAuth` action to clear the patient's session.
    *   (Need to import `useDispatch` and `resetPatientAuth` into `Navbar.tsx` as well for the logout functionality).

**Step 5: Modify `NavbarWhite.tsx` (if applicable)**

*   **Action:** If `/Users/anishdangol/Downloads/one-clinic/app/components/shared/navbar/NavbarWhite.tsx` is also used in public routes and needs the same dynamic behavior, apply the exact same changes as described in Step 4 to this file.
