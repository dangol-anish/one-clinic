# API Documentation: Scheduled Lab Test Appointments

This document provides a complete guide for using the API to book `LAB_TEST` appointments with a specific date and time.

## Overview

This new flow allows users to select a specific date and a generic time slot for a lab test. Unlike procedures, these time slots are not tied to a specific doctor's schedule. This process uses a dedicated API endpoint to differentiate it from the original booking flow.

---

## 1. Prerequisite: Fetching Available Lab Time Slots

Before booking an appointment, the client must retrieve the list of available generic time slots for lab tests.

### Endpoint

`GET /api/lab-time-slots`

**Note:** This endpoint needs to be implemented in the backend. It should query the `lab_time_slots` table.

### Successful Response (200 OK)

The endpoint should return a list of all available lab time slots. The client will use the `id` from one of these objects as the `timeSlotId` in the booking request.

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "slotName": "09:00 AM - 10:00 AM",
      "capacity": 5
    },
    {
      "id": 2,
      "slotName": "10:00 AM - 11:00 AM",
      "capacity": 5
    },
    {
      "id": 3,
      "slotName": "11:00 AM - 12:00 PM",
      "capacity": 5
    }
  ]
}
```

---

## 2. Create a Scheduled Lab Test Appointment

This is the dedicated endpoint for creating a `LAB_TEST` appointment with a date and time.

### Endpoint

`POST /api/appointments/lab-test-with-datetime`

### Description

Creates and validates a new lab test appointment for a specific date and time slot. It checks for slot availability and capacity before confirming the booking.

### Request Body

The body of the request must be a JSON object with the following structure.

| Field             | Type     | Required | Description                                                                          |
| ----------------- | -------- | -------- | ------------------------------------------------------------------------------------ |
| `patientId`       | `number` | Yes      | The ID of the patient the appointment is for.                                        |
| `serviceId`       | `number` | Yes      | The ID of the specific lab test service being booked.                                |
| `serviceType`     | `string` | Yes      | Must be the exact string `"LAB_TEST"`.                                               |
| `appointmentDate` | `string` | Yes      | The desired date for the appointment in `YYYY-MM-DD` format.                         |
| `timeSlotId`      | `number` | Yes      | The `id` of the desired time slot, obtained from the `GET /lab-time-slots` endpoint. |
| `appointmentType` | `string` | Yes      | The type of appointment. e.g., `"NEW"`, `"FOLLOW_UP"`.                               |
| `paymentMethod`   | `string` | Yes      | The method of payment. e.g., `"ONLINE"`, `"PAY_AT_CLINIC"`.                          |
| `remarks`         | `string` | No       | Any optional notes or remarks for the appointment.                                   |

### Example Request Body

```json
{
  "patientId": 6,
  "serviceId": 21,
  "serviceType": "LAB_TEST",
  "appointmentDate": "2025-10-28",
  "timeSlotId": 2,
  "appointmentType": "NEW",
  "remarks": "Annual blood work check-up.",
  "paymentMethod": "PAY_AT_CLINIC"
}
```

### Successful Response (200 OK)

Upon successful creation, the API will return the complete appointment object.

```json
{
  "success": true,
  "message": "Appointment created successfully",
  "data": {
    "id": 15,
    "patientId": 6,
    "serviceId": 21,
    "serviceType": "LAB_TEST",
    "medicalTeamId": null,
    "appointmentDate": "2025-10-28T00:00:00.000Z",
    "timeSlotId": 2,
    "appointmentType": "NEW",
    "remarks": "Annual blood work check-up.",
    "status": "SCHEDULED",
    "paymentMethod": "PAY_AT_CLINIC",
    "paymentStatus": "UNPAID",
    "createdAt": "2025-09-23T08:00:00.000Z",
    "updatedAt": "2025-09-23T08:00:00.000Z",
    "deletedAt": null
  }
}
```

### Error Responses

#### 400 Bad Request (Invalid Time Slot ID)

This error occurs if the provided `timeSlotId` does not exist in the `lab_time_slots` table.

```json
{
  "success": false,
  "message": "Invalid lab time slot ID provided."
}
```

#### 400 Bad Request (Slot Unavailable)

This error occurs if the selected time slot on the selected date has already reached its maximum booking capacity.

```json
{
  "success": false,
  "message": "Selected lab time slot is not available or fully booked."
}
```
