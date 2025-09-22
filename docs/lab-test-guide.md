### **Documentation Guide: LAB_TEST Appointment Booking with Date & Time**

#### **1. Overview**

This document outlines the new functionality for booking `LAB_TEST` appointments, allowing patients to select a specific date and time slot. Unlike `PROCEDURE` appointments, these `LAB_TEST` slots are not tied to a specific doctor's availability but rather to a general pool of lab time slots. This implementation ensures backward compatibility, meaning existing `LAB_TEST` booking flows remain unaffected.

#### **2. Backend Changes Summary**

To support this new feature, the following backend components have been introduced or modified:

- **New Schema (`src/modules/lab-time-slots/`)**:
  - A new module `src/modules/lab-time-slots/` was created.
  - `attributes.ts` and `schema.ts` define the `lab_time_slots` table, which stores generic time slots (e.g., "09:00 AM - 10:00 AM") and their capacity, independent of medical team members.
- **New Validation Schema (`src/modules/appointments/validators.ts`)**:
  - `createLabTestAppointmentWithDateTimeValidation` was added. This specific Joi schema validates requests for `LAB_TEST` appointments that include `appointmentDate` and `timeSlotId`, making them required and ensuring `medicalTeamId` is forbidden. The original `createAppointmentValidation` remains unchanged.
- **New Service Method (`src/modules/appointments/service.ts`)**:
  - `createLabTestWithDateTime` was added. This method handles the business logic for booking `LAB_TEST` appointments with date/time. It uses the new validation schema, checks `lab_time_slots` availability, and creates the appointment. The original `create` method remains unchanged in its behavior for `LAB_TEST`.
- **New Controller Method (`src/modules/appointments/controller.ts`)**:
  - `createLabTestWithDateTime` was added. This method acts as the entry point for the new API route, calling the corresponding service method.
- **New API Route (`src/modules/appointments/route.ts`)**:
  - A new `POST` endpoint: `/appointments/lab-test-with-datetime` was introduced. This endpoint specifically handles `LAB_TEST` appointment requests that include date and time.
- **Database Migration**:
  - A Drizzle migration (`drizzle/0003_slippery_quentin_quire.sql`) was generated and applied to create the `lab_time_slots` table in the database.
- **Seed Data**:
  - A seed script (`src/utilities/seed-lab-time-slots.ts`) was created and executed to populate the `lab_time_slots` table with initial generic time slot data.

#### **3. Frontend Integration Guide**

The frontend application will need updates to allow users to book `LAB_TEST` appointments with specific dates and times.

**3.1. Fetching Available Lab Time Slots (New API Requirement)**

Before a user can select a time slot, the frontend needs to know what generic lab time slots are available. Currently, there is no dedicated API endpoint to retrieve the contents of the `lab_time_slots` table.

**Proposed Backend Enhancement (Required for Frontend UI):**

- **Endpoint**: `GET /lab-time-slots`
- **Purpose**: To retrieve a list of all available generic lab time slots (e.g., "09:00 AM - 10:00 AM", "10:00 AM - 11:00 AM") along with their `id` and `capacity`.
- **Implementation Steps (Backend)**:
  1.  Create `src/modules/lab-time-slots/controller.ts` with a `findAll` method.
  2.  Create `src/modules/lab-time-slots/service.ts` with a `findAll` method that queries the `labTimeSlots` model.
  3.  Create `src/modules/lab-time-slots/model.ts` with a `findAll` method for database interaction.
  4.  Create `src/modules/lab-time-slots/route.ts` to define the `GET /lab-time-slots` endpoint.

**Frontend Action:**

- Make an API call to `GET /lab-time-slots` to populate a time slot selection UI.

**3.2. UI/UX Considerations for LAB_TEST Booking**

When a user selects a `LAB_TEST` service:

- **Date Picker**: Display a calendar or date picker component.
  - **Constraint**: The date picker should ideally restrict selections to a future window (e.g., 1 week or 1 month from the current date), as per the requirement. This can be enforced on the frontend and optionally re-validated on the backend.
- **Time Slot Selector**: After a date is selected, display the available generic time slots fetched from the `GET /lab-time-slots` endpoint.
  - The UI should allow the user to pick one `timeSlotId`.
  - Consider displaying `slotName` (e.g., "09:00 AM - 10:00 AM") to the user.
- **No Doctor Selection**: Ensure that no doctor selection UI is presented for `LAB_TEST` appointments, as they are not doctor-dependent.

**3.3. Constructing the Request Body for the New Endpoint**

Once the user has selected the patient, `LAB_TEST` service, `appointmentDate`, and `timeSlotId`, the frontend should construct a request body similar to this:

```json
{
  "patientId": YOUR_SELECTED_PATIENT_ID,
  "serviceId": YOUR_SELECTED_LAB_TEST_SERVICE_ID,
  "serviceType": "LAB_TEST", // Must be "LAB_TEST"
  "appointmentDate": "YYYY-MM-DD", // Selected date, e.g., "2025-10-26"
  "timeSlotId": YOUR_SELECTED_TIMESLOT_ID, // Selected time slot ID, e.g., 1
  "appointmentType": "NEW", // Or "FOLLOW_UP", "EMERGENCY"
  "remarks": "Optional notes from patient.",
  "paymentMethod": "ONLINE" // Or "CASH", "PAY_AT_CLINIC"
}
```

**3.4. Making the API Call**

- The frontend should make a `POST` request to the **new endpoint**: `/api/appointments/lab-test-with-datetime`.
- Ensure the `Content-Type` header is `application/json`.
- Include appropriate authorization headers (e.g., `Authorization: Bearer YOUR_AUTH_TOKEN`).

**3.5. Handling Responses**

- **Success (200 OK)**: The API will return a success message and the details of the newly created appointment. The frontend should display a confirmation to the user.
- **Error**: The API will return an error if validation fails (e.g., missing required fields, invalid `timeSlotId`) or if the selected slot is fully booked. The frontend should display appropriate error messages to the user.

**3.6. Backward Compatibility**

- Existing `LAB_TEST` booking flows that do not involve date and time selection should continue to use the original `POST /api/appointments` endpoint. The backend will handle these requests without requiring `appointmentDate` or `timeSlotId`.

---
