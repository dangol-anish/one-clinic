# Patient Service Request Endpoint for Frontend Developers

This document outlines the `GET /patients/:id/service-request` API endpoint, providing details necessary for frontend integration. This endpoint delivers a comprehensive overview of a patient's services, including service counts, upcoming appointments, and a historical list of all services.

## Endpoint Details

-   **URL:** `/patients/:id/service-request`
-   **Method:** `GET`
-   **Authorization:** Required (JWT Token must be included in the `Authorization` header as `Bearer <YOUR_AUTH_TOKEN>`).
-   **Roles:** `patient` (Only authenticated patients can access their own service requests).
-   **Description:** Retrieves aggregated service data for a specific patient, including counts of procedures, products, and lab tests, details of their next appointment, and a history of all services.

### Path Parameters

| Parameter | Type     | Description                                   |
| :-------- | :------- | :-------------------------------------------- |
| `id`      | `number` | The unique identifier of the patient.         |

### Example Request

```bash
curl -X GET \
  -H "Authorization: Bearer <YOUR_AUTH_TOKEN>" \
  http://localhost:3000/patients/123/service-request
```

### Example Success Response

```json
{
  "success": true,
  "data": {
    "numberOfProcedures": 5,
    "numberOfProducts": 2,
    "numberOfLabTests": 3,
    "nextAppointment": {
      "id": 101,
      "name": "Dental Check-up",
      "image": "service-images/dental-checkup.jpg",
      "date": "2025-12-01",
      "time": "10:00-10:30",
      "doctor": {
        "name": "Dr. Jane Doe",
        "image": "doctor-images/jane-doe.jpg",
        "designation": "Dentist"
      },
      "amount": 150.00,
      "paymentStatus": "UNPAID",
      "status": "SCHEDULED"
    },
    "appointmentList": [
      {
        "serviceId": 201,
        "date": "2025-10-15",
        "serviceName": "Blood Test",
        "serviceType": "LAB_TEST",
        "doctorAssigned": "Dr. John Smith",
        "price": 75.00,
        "status": "COMPLETED",
        "remarks": "Routine check-up",
        "image": "service-images/blood-test.jpg"
      },
      {
        "serviceId": 202,
        "date": "2025-09-20",
        "serviceName": "Vitamin D Supplement",
        "serviceType": "PRODUCT",
        "doctorAssigned": null,
        "price": 30.00,
        "status": "COMPLETED",
        "remarks": null,
        "image": "service-images/vitamin-d.jpg"
      }
    ]
  }
}
```

### Data Structure Details

*   **`numberOfProcedures` (number)**: Total count of appointments with `serviceType` as "PROCEDURE".
*   **`numberOfProducts` (number)**: Total count of appointments with `serviceType` as "PRODUCT".
*   **`numberOfLabTests` (number)**: Total count of appointments with `serviceType` as "LAB_TEST".
*   **`nextAppointment` (object or `null`)**: Represents the patient's next upcoming appointment. `null` if no future appointments.
    *   **`id` (number)**: Unique ID of the appointment.
    *   **`name` (string or `null`)**: Name of the service (procedure, product, or lab test).
    *   **`image` (string or `null`)**: URL to the service's image.
    *   **`date` (string or `null`)**: Date of the appointment (format: "YYYY-MM-DD").
    *   **`time` (string or `null`)**: Time slot for the appointment (format: "HH:MM-HH:MM").
    *   **`doctor` (object)**: Details of the assigned medical professional.
        *   **`name` (string or `null`)**: Doctor's full name.
        *   **`image` (string or `null`)**: URL to the doctor's profile image.
        *   **`designation` (string or `null`)**: Doctor's specialization or title.
    *   **`amount` (number or `null`)**: Cost of the service.
    *   **`paymentStatus` (string or `null`)**: Current payment status (e.g., "UNPAID", "PAID").
    *   **`status` (string or `null`)**: Current status of the appointment (e.g., "SCHEDULED", "CONFIRMED", "COMPLETED").
*   **`appointmentList` (array of objects)**: A list of all services in the patient's history.
    *   **`serviceId` (number)**: Unique ID of the appointment/service record.
    *   **`date` (string or `null`)**: Date of the service (format: "YYYY-MM-DD").
    *   **`serviceName` (string or `null`)**: Name of the service.
    *   **`serviceType` (string or `null`)**: Type of service ("PROCEDURE", "PRODUCT", "LAB_TEST").
    *   **`doctorAssigned` (string or `null`)**: Name of the doctor assigned to the service.
    *   **`price` (number or `null`)**: Price of the service.
    *   **`status` (string or `null`)**: Status of the service.
    *   **`remarks` (string or `null`)**: Any additional notes about the service.
    *   **`image` (string or `null`)**: URL to the service's image.

### Error Responses

-   **`401 Unauthorized`**: If no authentication token is provided or the token is invalid.
-   **`403 Forbidden`**: If the authenticated user does not have the `patient` role.
-   **`404 Not Found`**: If the patient with the provided `id` does not exist.
-   **`500 Internal Server Error`**: For any unexpected server-side errors.
