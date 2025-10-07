# Management Team & Schedule Modules API Documentation

This document provides a deep-down analysis of the `management-team` and `management-team-schedule` modules, detailing their purpose, connections, functionalities, and the data structures expected for their endpoints.

---

## Module: `management-team`

- **Purpose:** Manages comprehensive information about non-medical staff members (such as receptionists and accountants), including their core personal details and roles within a clinic.

- **Database Table: `management_team`**

| Column Name   | Type         | Description                                                             |
| :------------ | :----------- | :---------------------------------------------------------------------- |
| `id`          | SERIAL       | Primary Key                                                             |
| `clinicId`    | INTEGER      | Foreign Key to `clinics.id`                                             |
| `fullName`    | TEXT         | The full name of the team member                                        |
| `role`        | VARCHAR(50)  | The role of the member (e.g., `receptionist`, `accountant`)             |
| `gender`      | VARCHAR(10)  | Optional: "male", "female", "other"                                     |
| `age`         | INTEGER      | Optional: The age of the team member                                    |
| `phoneNumber` | VARCHAR(20)  | Optional: The contact phone number                                      |
| `email`       | VARCHAR(255) | Optional: The contact email address (unique)                            |
| `department`  | VARCHAR(100) | Optional: The department the member belongs to                          |
| `address`     | VARCHAR(255) | Optional: The physical address of the member                            |
| `images`      | JSON         | Optional: An array of strings for profile image URLs                    |
| `status`      | VARCHAR(20)  | The status of the member (e.g., `active`, `inactive`), default `active` |
| `createdAt`   | TIMESTAMP    | Timestamp of creation                                                   |
| `updatedAt`   | TIMESTAMP    | Timestamp of last update                                                |

---

## Endpoints

### 1. Onboard Management Team Member

This is the primary endpoint for creating a new member with all their details in one call.

- **Endpoint:** `POST /api/management-team/onboard`
- **Purpose:** Receives all data from a frontend form and orchestrates the creation of records across the `management_team`, `management_team_schedule`, and `management_team_time_slots` tables.
- **Authorization:** Requires `admin` authorization.

#### Test / Dummy Data for Onboarding

**Example 1: Full-Time Receptionist**

```json
{
  "clinicId": 1,
  "fullName": "Sarah Connor",
  "role": "receptionist",
  "gender": "female",
  "age": 32,
  "phoneNumber": "555-0101",
  "email": "s.connor@clinic.com",
  "department": ["Front Desk"],
  "address": "123 Future St, Los Angeles",
  "status": "active",
  "workingDays": [
    {
      "dayOfWeek": "monday",
      "isActive": true,
      "timeSlots": [{ "startTime": "09:00", "endTime": "17:00" }]
    },
    {
      "dayOfWeek": "tuesday",
      "isActive": true,
      "timeSlots": [{ "startTime": "09:00", "endTime": "17:00" }]
    },
    {
      "dayOfWeek": "wednesday",
      "isActive": true,
      "timeSlots": [{ "startTime": "09:00", "endTime": "17:00" }]
    },
    {
      "dayOfWeek": "thursday",
      "isActive": true,
      "timeSlots": [{ "startTime": "09:00", "endTime": "17:00" }]
    },
    {
      "dayOfWeek": "friday",
      "isActive": true,
      "timeSlots": [{ "startTime": "09:00", "endTime": "17:00" }]
    }
  ]
}
```

**Example 2: Part-Time Accountant with Split Shift**

```json
{
  "clinicId": 1,
  "fullName": "Arthur Dent",
  "role": "accountant",
  "gender": "male",
  "age": 42,
  "phoneNumber": "555-0142",
  "email": "a.dent@clinic.com",
  "department": ["Finance", "Hello"],
  "address": "42 Earth Ave, London",
  "status": "active",
  "workingDays": [
    {
      "dayOfWeek": "tuesday",
      "isActive": true,
      "timeSlots": [{ "startTime": "10:00", "endTime": "16:00" }]
    },
    {
      "dayOfWeek": "thursday",
      "isActive": true,
      "timeSlots": [
        { "startTime": "09:00", "endTime": "12:00" },
        { "startTime": "13:00", "endTime": "16:00" }
      ]
    }
  ]
}
```

**Example 3: Member with Minimal Data and No Schedule**

```json
{
  "clinicId": 2,
  "fullName": "Ford Prefect",
  "role": "accountant",
  "email": "f.prefect@clinic.com"
}
```

---

### 2. Get All Management Team Members

- **Endpoint:** `GET /api/management-team/:clinicId`
- **Description:** Retrieves a list of all management team members for a specified clinic.
- **Authorization:** `admin`
- **Success Response:** An array of management team member objects.

### 3. Get Single Management Team Member

- **Endpoint:** `GET /api/management-team/:clinicId/member/:id`
- **Description:** Retrieves a single management team member by their unique ID and clinic ID.
- **Authorization:** `admin`
- **Success Response:** A single management team member object.

---

### 4. Update Management Team Member

- **Endpoint:** `PUT /api/management-team/:clinicId/member/:id`
- **Description:** Updates the details of a specific management team member. This endpoint supports **partial updates**, meaning you only need to provide the fields you want to change. Any fields not included in the request body will retain their current values.
- **Authorization:** `admin`

#### Request Body Format

The request body should be a JSON object containing only the fields you wish to update. All fields are optional.

| Field Name    | Type         | Description                                                             | Example Value                            |
| :------------ | :----------- | :---------------------------------------------------------------------- | :--------------------------------------- |
| `fullName`    | TEXT         | The full name of the team member                                        | `"Jane Doe"`                             |
| `role`        | VARCHAR(50)  | The role of the member (e.g., `receptionist`, `accountant`)             | `"senior receptionist"`                  |
| `gender`      | VARCHAR(10)  | "male", "female", "other"                                               | `"female"`                               |
| `age`         | INTEGER      | The age of the team member                                              | `35`                                     |
| `phoneNumber` | VARCHAR(20)  | The contact phone number                                                | `"+1234567890"`                          |
| `email`       | VARCHAR(255) | The contact email address (unique)                                      | `"new.email@clinic.com"`                 |
| `department`  | VARCHAR(100) | The department the member belongs to                                    | `"Human Resources"`                      |
| `address`     | VARCHAR(255) | The physical address of the member                                      | `"789 Oak Ave, Anytown"`                 |
| `images`      | JSON         | An array of strings for profile image URLs                              | `["/path/to/new_image.webp"]`            |
| `description` | TEXT         | A description or bio of the team member                                 | `"Experienced in patient coordination."` |
| `status`      | VARCHAR(20)  | The status of the member (e.g., `active`, `inactive`), default `active` | `"active"`                               |

#### Test / Dummy Data for Update

**Example 1: Change Role and Department**

```json
{
  "role": "accountant",
  "department": ["Finance & Billing"]
}
```

**Example 2: Update Contact Information and Description**

```json
{
  "phoneNumber": "555-0199",
  "email": "sarah.connor.new@clinic.com",
  "address": "456 New Past Ave, Los Angeles",
  "description": "Updated description for Sarah Connor."
}
```

**Example 3: Deactivate a Member via Status Update**

```json
{
  "status": "inactive"
}
```

---

### 5. Delete Management Team Member

- **Endpoint:** `DELETE /api/management-team/:clinicId/member/:id`
- **Description:** Performs a soft delete on a management team member by setting their `status` to `inactive`.
- **Authorization:** `admin`
- **Success Response:** The updated management team member object with `status: "inactive"`.

---

## API Response Format

This section details the JSON structure that the backend sends to the frontend for the `management-team` module.

### Onboard / Get Member Response

When the frontend successfully creates or fetches a management team member, the backend will respond with a JSON object in the following format. The root object contains a `data` property, which holds the information about the member and their schedule.

```json
{
  "data": {
    "managementTeam": {
      "id": 1,
      "clinicId": 1,
      "fullName": "Sarah Connor",
      "role": "receptionist",
      "gender": "female",
      "age": 32,
      "phoneNumber": "555-0101",
      "email": "s.connor@clinic.com",
      "department": "Front Desk",
      "address": "123 Future St, Los Angeles",
      "images": ["/api/uploads/management-team/1/a1b2c3d4.webp"],
      "status": "active",
      "createdAt": "2025-10-07T10:00:00.000Z",
      "updatedAt": "2025-10-07T10:00:00.000Z"
    },
    "schedules": [
      {
        "id": 1,
        "managementTeamId": 1,
        "dayOfWeek": "monday",
        "isActive": "true",
        "createdAt": "2025-10-07T10:00:00.000Z",
        "updatedAt": "2025-10-07T10:00:00.000Z",
        "timeSlots": [
          {
            "id": 1,
            "scheduleId": 1,
            "startTime": "09:00",
            "endTime": "17:00",
            "createdAt": "2025-10-07T10:00:00.000Z",
            "updatedAt": "2025-10-07T10:00:00.000Z"
          }
        ]
      },
      {
        "id": 2,
        "managementTeamId": 1,
        "dayOfWeek": "tuesday",
        "isActive": "true",
        "createdAt": "2025-10-07T10:00:00.000Z",
        "updatedAt": "2025-10-07T10:00:00.000Z",
        "timeSlots": [
          {
            "id": 2,
            "scheduleId": 2,
            "startTime": "09:00",
            "endTime": "17:00",
            "createdAt": "2025-10-07T10:00:00.000Z",
            "updatedAt": "2025-10-07T10:00:00.000Z"
          }
        ]
      }
    ]
  },
  "message": "SUCCESS"
}
```

### Key Takeaways for the Frontend:

- **Image URLs:** The `images` field inside the `managementTeam` object is an array of strings. Each string is a **complete, ready-to-use URL path**. The frontend can directly use these paths in the `src` attribute of an `<img>` tag without any modification.
- **Structure:** The response separates the core member details (`managementTeam`) from their work schedule (`schedules`).
- **Other Endpoints:**
  - A `GET` request to fetch a single member will return a `managementTeam` object with the same structure (though likely without the `schedules` part unless specifically requested).
  - A `GET` request to fetch a list of all members will return an array of these `managementTeam` objects.
