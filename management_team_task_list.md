# Management Team Feature Implementation Plan

This document outlines the tasks required to complete the "Add Management Team" feature.

### Phase 1: Refactor the Form Structure

1.  **Create Step-Specific Components:**
    *   **Microtask 1.1:** Create a new directory: `app/components/dashboard/admin/team/modals/management-steps`. (Completed)
    *   **Microtask 1.2:** Create `BasicInfoStep.tsx` within this directory. (Completed)
    *   **Microtask 1.3:** Create `AvailabilityStep.tsx` within this directory. (Completed)
    *   **Microtask 1.4:** Move the JSX and initial logic for the "Basic Info" section from `AddManagementTeamForm.tsx` into `BasicInfoStep.tsx`. (Completed)
    *   **Microtask 1.5:** Move the JSX and initial logic for the "Availability" section from `AddManagementTeamForm.tsx` into `AvailabilityStep.tsx`. (Completed)

2.  **Abstract Shared Styles:**
    *   **Microtask 2.1:** Create `formStyles.ts` in `app/components/dashboard/admin/team/modals/`. (Completed)
    *   **Microtask 2.2:** Move all `styled-components` from the original `AddManagementTeamForm.tsx` into `formStyles.ts`. (Completed)
    *   **Microtask 2.3:** Import the necessary styled components into the new step files and the main form component. (Completed)

3.  **Update the Main Form Component (`AddManagementTeamForm.tsx`):**
    *   **Microtask 3.1:** Remove the JSX for the steps that were moved. (Completed)
    *   **Microtask 3.2:** Implement a `renderStepContent` function that will conditionally render `BasicInfoStep` or `AvailabilityStep` based on the `currentStep` prop. (Completed)
    *   **Microtask 3.3:** Pass the required `react-hook-form` props (`register`, `control`, `errors`, `setValue`) down to the active step component. (Completed)

### Phase 2: Solidify Validation and Data Handling

4.  **Refine Zod Schemas:**
    *   **Microtask 4.1:** In `app/form/managementTeamValidators.ts`, ensure the `managementTeamSchema` is composed of smaller, step-specific schemas (`managementBasicInfoSchema` and `managementAvailabilitySchema`). (Completed)

5.  **Implement Data Transformation:**
    *   **Microtask 5.1:** In `AddManagementTeamForm.tsx`, create a `getDefaultValues` function. This function will take the initial data for a team member (when editing) and transform it into the structure expected by the form (`ManagementTeamFormData`). (Completed)
    *   **Microtask 5.2:** Ensure the `mapManagementTeamFormDataToDto.ts` utility correctly converts the form's output data into the exact JSON structure the backend API expects for the `POST /api/management-team/onboard` endpoint, as detailed in the API documentation. (Completed)

### Phase 3: Implement Form Logic and Submission

6.  **Enhance the Main Form Logic (`AddManagementTeamForm.tsx`):**
    *   **Microtask 6.1:** Implement the `handleNext` function. This function will use `react-hook-form`'s `trigger` method to validate only the fields in the current step before allowing navigation to the next step. (Completed)
    *   **Microtask 6.2:** Implement the `handleBack` function to allow navigation to the previous step. (Completed)
    *   **Microtask 6.3:** Implement a `handlePreview` (or similar) function for the final submission. This will trigger a full form validation. (Completed)

7.  **Create the Parent Modal Component:**
    *   **Microtask 7.1:** Create `AddManagementTeamModal.tsx` to manage the modal's visibility, render `AddManagementTeamForm`, fetch `clinicId`, and implement `onNext` and `onSubmit` functions. (Completed)

8.  **Implement the Final Submission Logic (in the parent modal):**
    *   **Microtask 8.1:** Implement the `onSubmit` function that will be passed to `AddManagementTeamForm`. (Completed - in `AddManagementTeamModal.tsx`)
    *   **Microtask 8.2:** This function will call `mapManagementTeamFormDataToDto` to get the final API payload. (Completed - in `AddManagementTeamModal.tsx`)
    *   **Microtask 8.3:** This function will dispatch the `onboardManagementTeamThunk` with the payload. (Completed - in `AddManagementTeamModal.tsx`)
    *   **Microtask 8.4:** This function will handle the API response, displaying success or error toasts to the user and closing the modal on success. (Completed)

### Phase 4: Redux Integration and Finalization

9.  **Complete the Redux Slice (`managementTeamSlice.ts`):**
    *   **Microtask 9.1:** Review the slice to ensure it has all necessary reducers and async thunks to handle creating, fetching, updating, and deleting management team members, according to the API documentation. (Completed - Added thunks and reducers, fixed typo)

10. **Connect the UI to Redux:**
    *   **Microtask 10.1:** Use the `useSelector` hook in the relevant components to get data from the `managementTeamSlice` (e.g., the list of team members). (Completed)
    *   **Microtask 10.2:** Use the `useDispatch` hook to dispatch actions, such as opening the modal for editing and passing the selected member's data. (Completed)

11. **Final Review and Testing:**
    *   **Microtask 11.1:** Thoroughly test the entire user flow for both adding a new team member and editing an existing one. (Pending)
    *   **Microtask 11.2:** Verify that all form fields are correctly validated, data is submitted in the correct format, and the UI updates as expected after the API call. (Pending)