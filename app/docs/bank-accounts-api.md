i # Bank Accounts API Documentation

This document provides instructions on how to test the API endpoints for the `bank-accounts` module.

**Authentication:**

Endpoints that require authentication need an `Authorization` header with a valid JWT for an admin user.

```
Authorization: Bearer <your_jwt_token>
```

---

### 1. Create Bank Account

- **Description:** Creates a new bank account for a clinic.
- **Method:** `POST`
- **URL:** `/api/bank-accounts`
- **Authorization:** `Admin`

**Request Body:**

```json
{
  "bankName": "Global Bank",
  "accountNumber": "1234567890",
  "holderName": "John Doe",
  "branchAddress": "123 Main St, Anytown",
  "clinicId": 1,
  "qrImage": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA..." // Optional base64 encoded image
}
```

**Successful Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "bankName": "Global Bank",
    "accountNumber": "1234567890",
    "holderName": "John Doe",
    "branchAddress": "123 Main St, Anytown",
    "clinicId": 1,
    "qrImage": "/api/uploads/bank-accounts/1/your-uuid.png",
    "createdAt": "2025-10-15T12:00:00.000Z",
    "updatedAt": "2025-10-15T12:00:00.000Z"
  }
}
```

---

### 2. Get All Bank Accounts for a Clinic

- **Description:** Retrieves all bank accounts associated with a specific clinic.
- **Method:** `GET`
- **URL:** `/api/bank-accounts/clinic/:clinicId`
- **Authorization:** `None`

**URL Parameters:**

- `clinicId` (integer, required): The ID of the clinic.

**Successful Response (200 OK):**

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "bankName": "Global Bank",
      "accountNumber": "1234567890",
      "holderName": "John Doe",
      "branchAddress": "123 Main St, Anytown",
      "clinicId": 1,
      "qrImage": "/api/uploads/bank-accounts/1/your-uuid.png",
      "createdAt": "2025-10-15T12:00:00.000Z",
      "updatedAt": "2025-10-15T12:00:00.000Z"
    }
  ]
}
```

---

### 3. Get Bank Account by ID

- **Description:** Retrieves a single bank account by its ID.
- **Method:** `GET`
- **URL:** `/api/bank-accounts/:id`
- **Authorization:** `Admin`

**URL Parameters:**

- `id` (integer, required): The ID of the bank account.

**Successful Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "bankName": "Global Bank",
    "accountNumber": "1234567890",
    "holderName": "John Doe",
    "branchAddress": "123 Main St, Anytown",
    "clinicId": 1,
    "qrImage": "/api/uploads/bank-accounts/1/your-uuid.png",
    "createdAt": "2025-10-15T12:00:00.000Z",
    "updatedAt": "2025-10-15T12:00:00.000Z"
  }
}
```

---

### 4. Update Bank Account

- **Description:** Updates an existing bank account.
- **Method:** `PUT`
- **URL:** `/api/bank-accounts/:id`
- **Authorization:** `Admin`

**URL Parameters:**

- `id` (integer, required): The ID of the bank account to update.

**Request Body:**

```json
{
  "bankName": "New Global Bank",
  "branchAddress": "456 New Main St, Anytown",
  "qrImage": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA..." // Optional new base64 image
}
```

**Successful Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "bankName": "New Global Bank",
    "accountNumber": "1234567890",
    "holderName": "John Doe",
    "branchAddress": "456 New Main St, Anytown",
    "clinicId": 1,
    "qrImage": "/api/uploads/bank-accounts/1/new-uuid.png",
    "createdAt": "2025-10-15T12:00:00.000Z",
    "updatedAt": "2025-10-15T12:05:00.000Z"
  }
}
```

---

### 5. Delete Bank Account

- **Description:** Deletes a bank account.
- **Method:** `DELETE`
- **URL:** `/api/bank-accounts/:id`
- **Authorization:** `Admin`

**URL Parameters:**

- `id` (integer, required): The ID of the bank account to delete.

**Successful Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "bankName": "New Global Bank",
    "accountNumber": "1234567890",
    "holderName": "John Doe",
    "branchAddress": "456 New Main St, Anytown",
    "clinicId": 1,
    "qrImage": "/api/uploads/bank-accounts/1/new-uuid.png",
    "createdAt": "2025-10-15T12:00:00.000Z",
    "updatedAt": "2025-10-15T12:05:00.000Z"
  }
}
```
