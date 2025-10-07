# Plan to Complete AddManagementTeamForm Functionality

Here is the step-by-step plan to make the `AddManagementTeamForm` component fully functional, keeping all changes within that single file as requested.

### 1. Consolidate Form State Management
- **Goal:** Unify state management using `react-hook-form`.
- **Action:** I will refactor the component to remove all `useState` hooks that manage form input values (like `selectedRole`, `gender`, `age`, and `selectedDepartments`). All form fields will be registered with `react-hook-form` to centralize form state and make validation and submission more robust.

### 2. Clean Up UI
- **Goal:** Align the form with the API requirements.
- **Action:** I will remove the "Consultation Fee" and "Follow up Fee" fields from the second step ("Availability") as they are not part of the management team API specification.

### 3. Implement Data Transformation
- **Goal:** Ensure the form data matches the required API payload structure.
- **Action:** I will create a data mapping function inside `AddManagementTeamForm.tsx`. This function will take the data from `react-hook-form` and transform it into the exact JSON format specified in `docs/management-team-api.md`. This includes converting the `availability` state into the `workingDays` array structure.

### 4. Finalize Submission Logic
- **Goal:** Connect the form to the submission handler with the correctly formatted data.
- **Action:** I will update the `handleFinalSubmitAndPreview` function to use the new data transformation function. The resulting, correctly-formatted data object will then be passed to the `onShowManagementTeamPreview` prop.
