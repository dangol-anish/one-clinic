# Appointment Booking Flow - End-to-End Guide

This document outlines the complete multi-step appointment booking flow, detailing the frontend interactions and the corresponding backend API calls. This guide reflects the current implementation and discussions.

## Overall Flow

The appointment booking process is a multi-step flow, primarily initiated by an **admin** on behalf of a patient.

1.  **Select Patient:** The admin chooses the patient for whom the appointment is being booked.
2.  **Select Service:** The admin selects the type of service (Lab Test, Procedure, or Product).
3.  **Select Doctor (if applicable):** If a Procedure is selected, the admin chooses a doctor who performs that procedure.
4.  **Choose Date & Time:** The admin selects an available date and time slot for the appointment.
5.  **Summary & Payment:** The admin reviews the appointment details and confirms the booking.

## Backend Implementation Details & API Usage

### Prerequisites

Before starting the flow, ensure the following:

- The backend server is running.
- You have an **admin authentication token** (`YOUR_ADMIN_AUTH_TOKEN`) for authorization.
- You have a valid `Api-Key` (`YOUR_API_KEY`) for the `Api-Key` header.
- Your database contains sample data for:
  - Clinics
  - Patients
  - Lab Tests, Procedures, Products
  - Medical Team members (doctors)
  - Medical Team Schedules and Time Slots
  - **Crucially, ensure you have run the Drizzle migration after the schema changes for the `appointments` table.**

### Step 1: Select Patient

The admin needs to select the patient for whom the appointment is being booked.

- **Frontend Action:** Display a list of all active patients.
- **Backend API Call:** `GET /api/patients/by-clinic/:clinicId`
  - **Endpoint:** `GET /api/patients/by-clinic/{clinicId}`
  - **Authorization:** Required (`admin` role)
  - **Description:** Retrieves a list of all patients for a specific clinic.
  - **Path Parameters:**
    - `clinicId`: The ID of the clinic.
  - **Request Example (cURL):**
    ```bash
    curl -X GET "http://localhost:3000/api/patients/by-clinic/YOUR_CLINIC_ID" \
         -H "Api-Key: YOUR_API_KEY" \
         -H "Authorization: Bearer YOUR_ADMIN_AUTH_TOKEN"
    ```
  - **Expected Response:** A list of patient objects. The admin will use the `id` of the chosen patient.

### Step 2: Select Service

The admin selects the type of service (Lab Test, Procedure, or Product).

- **Frontend Action:** Display lists of available Lab Tests, Procedures, and Products.
- **Backend API Call:** `GET /api/marketplace/:clinicId`
  - **Endpoint:** `GET /api/marketplace/{clinicId}`
  - **Authorization:** Required (`admin` role) - _Note: This endpoint's authorization was updated during our discussion._
  - **Description:** Retrieves a consolidated list of all Lab Tests, Procedures, and Products for a specific clinic.
  - **Path Parameters:**
    - `clinicId`: The ID of the clinic the admin is associated with.
  - \*\*Request Example (cURL):
    ```bash
    curl -X GET "http://localhost:3000/api/marketplace/YOUR_CLINIC_ID" \
         -H "Api-Key: YOUR_API_KEY" \
         -H "Authorization: Bearer YOUR_ADMIN_AUTH_TOKEN"
    ```
  - **Expected Response:** An object containing `labTests`, `procedures`, and `products` arrays. The admin will use the `id` and `serviceType` of the chosen service.

### Step 3: Select Doctor (for Procedures)

If a Procedure is selected, the admin chooses a doctor who performs that procedure. This step is skipped for Lab Tests and Products.

- **Frontend Action:** Display a list of doctors associated with the selected procedure.
- **Backend API Call:** `GET /api/medical-team/:clinicId/doctors?procedureId=<procedure_id>`
  - **Endpoint:** `GET /api/medical-team/{clinicId}/doctors`
  - **Authorization:** Required (`admin` role)
  - **Description:** Retrieves a list of doctors who perform the specified procedure within a given clinic.
  - **Path Parameters:**
    - `clinicId`: The ID of the clinic.
  - **Query Parameters:**
    - `procedureId`: The ID of the selected procedure.
  - \*\*Request Example (cURL):
    ```bash
    curl -X GET "http://localhost:3000/api/medical-team/YOUR_CLINIC_ID/doctors?procedureId=YOUR_PROCEDURE_ID" \
         -H "Api-Key: YOUR_API_KEY" \
         -H "Authorization: Bearer YOUR_ADMIN_AUTH_TOKEN"
    ```
  - **Expected Response:** A list of medical team member objects (doctors). The admin will use the `id` of the chosen doctor.

### Step 4: Choose Date & Time

The admin selects an available date and time slot for the appointment.

- **Frontend Action:** Display available dates and time slots for the selected doctor.
- **Backend API Call:** `GET /api/doctor-schedule/available-slots/:medicalTeamId`

  - **Endpoint:** `GET /api/doctor-schedule/available-slots/{medicalTeamId}`
  - **Authorization:** Required (`admin` role)
  - **Description:** Retrieves a list of available (unbooked) time slots for a specified doctor for the current, previous, and next month.
  - **Path Parameters:**
    - `medicalTeamId`: The ID of the selected doctor.
  - **Request Example (cURL):**

    ```bash
    curl -X GET "http://localhost:3000/api/doctor-schedule/available-slots/YOUR_DOCTOR_ID" \
         -H "Api-Key: YOUR_API_KEY" \
         -H "Authorization: Bearer YOUR_ADMIN_AUTH_TOKEN"
    ```

  - **Expected Response:** A list of available time slot objects, each including `scheduleId`, `dayOfWeek`, `date` (specific date), `startTime`, `endTime`, and `maxPatients`. The admin will use the `timeSlotId` and the specific `date` of the chosen slot.

### Step 5: Summary & Payment

The admin reviews the appointment details and confirms the booking.

- **Frontend Action:** Collect all selected information and send it to create the appointment.
- **Backend API Call:** `POST /api/appointments`

  - **Endpoint:** `POST /api/appointments`
  - **Authorization:** Required (`admin` role)
  - **Description:** Creates a new appointment. This endpoint performs validation, checks slot availability, and handles payment status.
  - **Request Body:**

    ```json
    {
      "patientId": YOUR_PATIENT_ID,
      "serviceId": YOUR_SERVICE_ID,
      "serviceType": "YOUR_SERVICE_TYPE",
      "medicalTeamId": YOUR_DOCTOR_ID,
      "appointmentDate": "YYYY-MM-DD",
      "timeSlotId": YOUR_TIMESLOT_ID, // The ID of the specific time slot chosen in Step 4
      "appointmentType": "NEW", // or "FOLLOW_UP", "EMERGENCY"
      "remarks": "Optional notes from admin.",
      "paymentMethod": "ONLINE" // or "CASH", "PAY_AT_CLINIC"
    }
    ```

    ```json
    {
      "patientId": 3,
      "serviceId": 12,
      "serviceType": "PROCEDURE",
      "medicalTeamId": 17,
      "appointmentDate": "2025-08-05",
      "timeSlotId": 90,
      "appointmentType": "NEW",
      "remarks": "Optional notes from admin.",
      "paymentMethod": "ONLINE"
    }
    ```

  - \*\*Request Example (cURL):
    ```bash
    curl -X POST "http://localhost:3000/api/appointments" \
         -H "Content-Type: application/json" \
         -H "Api-Key: YOUR_API_KEY" \
         -H "Authorization: Bearer YOUR_ADMIN_AUTH_TOKEN" \
         -d '{
               "patientId": 1,
               "serviceId": 12,
               "serviceType": "PROCEDURE",
               "medicalTeamId": 3,
               "appointmentDate": "2025-09-07",
               "timeSlotId": 501,
               "appointmentType": "NEW",
               "remarks": "Admin booked for patient.",
               "paymentMethod": "PAY_AT_CLINIC"
             }'
    ```
  - \*\*Success Response (200 OK):
    ```json
    {
      "success": true,
      "message": "Appointment created successfully",
      "data": {
        "id": 1,
        "patientId": 1,
        "serviceId": 12,
        "serviceType": "PROCEDURE",
        "medicalTeamId": 3,
        "appointmentDate": "2025-09-07T00:00:00.000Z",
        "timeSlotId": 501,
        "appointmentType": "NEW",
        "remarks": "Admin booked for patient.",
        "status": "SCHEDULED",
        "paymentMethod": "PAY_AT_CLINIC",
        "paymentStatus": "UNPAID",
        "createdAt": "2025-09-17T10:00:00.000Z",
        "updatedAt": "2025-09-17T10:00:00.000Z",
        "deletedAt": null
      }
    }
    ```
  - \*\*Error Response (e.g., Slot not available):
    ```json
    {
      "success": false,
      "message": "Selected time slot is not available."
    }
    ```

### Additional Appointment Management Endpoints

These endpoints are part of the `appointments` module for managing appointments after creation.

#### Get All Appointments

- **Endpoint:** `GET /api/appointments`
- **Auth:** Required (`admin` role)
- **Description:** Retrieves a list of all non-deleted appointments.
- **Query Params:** `?patientId=<id>` (Optional, to filter by patient)
- \*\*Request Example (cURL):
  ```bash
  curl -X GET "http://localhost:3000/api/appointments?patientId=YOUR_PATIENT_ID" \
       -H "Api-Key: YOUR_API_KEY" \
       -H "Authorization: Bearer YOUR_ADMIN_AUTH_TOKEN"
  ```

#### Get a Single Appointment

- **Endpoint:** `GET /api/appointments/:id`
- **Auth:** Required (`admin` role)
- **Description:** Retrieves the details of a single appointment by its ID.
- \*\*Request Example (cURL):
  ```bash
  curl -X GET "http://localhost:3000/api/appointments/YOUR_APPOINTMENT_ID" \
       -H "Api-Key: YOUR_API_KEY" \
       -H "Authorization: Bearer YOUR_ADMIN_AUTH_TOKEN"
  ```

#### Update Appointment Status

- **Endpoint:** `PATCH /api/appointments/:id/status`
- **Auth:** Required (`admin` role)
- **Description:** Updates the status of an appointment (e.g., to `CONFIRMED`, `COMPLETED`, `CANCELLED`).
- **Request Body:**
  ```json
  {
    "status": "CONFIRMED" // or "COMPLETED", "CANCELLED", etc.
  }
  ```
- \*\*Request Example (cURL):
  ```bash
  curl -X PATCH "http://localhost:3000/api/appointments/YOUR_APPOINTMENT_ID/status" \
       -H "Content-Type: application/json" \
       -H "Api-Key: YOUR_API_KEY" \
       -H "Authorization: Bearer YOUR_ADMIN_AUTH_TOKEN" \
       -d '{"status": "CONFIRMED"}'
  ```

#### Cancel (Soft Delete) an Appointment

- **Endpoint:** `DELETE /api/appointments/:id`
- **Auth:** Required (`admin` role)
- **Description:** Soft deletes an appointment by setting the `deletedAt` timestamp.
- \*\*Request Example (cURL):
  ````bash
  curl -X DELETE "http://localhost:3000/api/appointments/YOUR_APPOINTMENT_ID" \
       -H "Api-Key: YOUR_API_KEY" \
       -H "Authorization: Bearer YOUR_ADMIN_AUTH_TOKEN"
  ```n
  ````
