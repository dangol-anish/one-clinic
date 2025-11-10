# Patient Manage Appointments API

This document provides details on the API endpoint for fetching a patient's appointment summary.

## API Endpoint

`GET /patients/:id/manage-appointments`

### Authorization

This endpoint requires authentication as a `patient`. The request must include a valid authentication token for the patient whose ID is in the URL.

### Description

This endpoint retrieves a comprehensive summary of a patient's appointments. It provides counts of total, active, and pending appointments, details of the next upcoming appointment, and a complete history of all past and future appointments.

### Response Data Format

The API returns a JSON object with the following structure:

```json
{
  "success": true,
  "data": {
    "totalAppointments": 10,
    "activeAppointments": 2,
    "pendingAppointments": 1,
    "nextAppointment": {
      "id": 123,
      "name": "Dental Check-up",
      "image": "service-images/dental-checkup.jpg",
      "duration": "30 mins",
      "doctor": {
        "name": "Dr. Smith",
        "image": "doctor-images/dr-smith.jpg",
        "designation": "Dentist",
        "experience": "10 years",
        "patientsServed": "1500+"
      },
      "date": "2025-12-25",
      "time": "10:00-10:30",
      "amount": 50.00,
      "paymentStatus": "PAID",
      "status": "CONFIRMED"
    },
    "appointmentHistory": [
      {
        "id": 122,
        "name": "General Consultation",
        "image": "service-images/consultation.jpg",
        "duration": "20 mins",
        "doctor": {
          "name": "Dr. Jones",
          "image": "doctor-images/dr-jones.jpg",
          "designation": "General Physician",
          "experience": "5 years",
          "patientsServed": "800+"
        },
        "date": "2025-11-15",
        "time": "14:00-14:20",
        "amount": 30.00,
        "paymentStatus": "PAID",
        "status": "COMPLETED"
      }
    ]
  }
}
```

### Field Descriptions

-   `totalAppointments` (number): The total number of appointments the patient has ever had.
-   `activeAppointments` (number): The number of upcoming appointments that are confirmed.
-   `pendingAppointments` (number): The number of upcoming appointments that are scheduled but not yet confirmed.
-   `nextAppointment` (object | null): An object containing details of the next upcoming appointment. It is `null` if there are no upcoming appointments.
    -   `id` (number): The unique ID of the appointment.
    -   `name` (string | null): The name of the service (procedure, product, or lab test).
    -   `image` (string | null): The URL of an image for the service.
    -   `duration` (string | number | null): The estimated duration of the service.
    -   `doctor` (object): Details of the medical professional assigned to the appointment.
        -   `name` (string | null): The doctor's full name.
        -   `image` (string | null): The URL of the doctor's profile image.
        -   `designation` (string | null): The doctor's specialization.
        -   `experience` (string | null): The doctor's years of experience.
        -   `patientsServed` (string | null): The number of patients the doctor has served.
    -   `date` (string | null): The date of the appointment in `YYYY-MM-DD` format.
    -   `time` (string | null): The time slot of the appointment (e.g., "10:00-10:30").
    -   `amount` (number | null): The cost of the service.
    -   `paymentStatus` (string | null): The payment status of the appointment (e.g., "PAID", "UNPAID").
    -   `status` (string | null): The current status of the appointment (e.g., "CONFIRMED", "SCHEDULED", "COMPLETED", "CANCELLED").
-   `appointmentHistory` (array): An array of objects, where each object represents an appointment in the patient's history (both past and future). The structure of each object is the same as `nextAppointment`.
