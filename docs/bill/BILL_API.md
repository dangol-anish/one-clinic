# Bill Module API Documentation

## Overview

The `bill` module provides functionalities related to billing and service aggregation within the OneClinic system. This document details the API endpoints for fetching all available services (Procedures, Products, and Lab Tests), patient information, and managing billing transactions for a specific clinic.

## Endpoints

### Get All Services by Clinic ID

Fetches a comprehensive list of all services (procedures, products, and lab tests) offered by a specific clinic, including their name, picture, price, departments, and type.

- **URL:** `/bill/services/:clinicId`
- **Method:** `GET`
- **Authorization:** Required (Admin, Patient)
- **Tags:** `Bill`

#### Path Parameters

| Name       | Type      | Description                          |
| :--------- | :-------- | :----------------------------------- |
| `clinicId` | `integer` | The unique identifier of the clinic. |

#### Responses

##### `200 OK`

Successfully retrieves the list of services.

```json
{
  "success": true,
  "data": [
    {
      "type": "PROCEDURE",
      "id": 1,
      "name": "Dental Check-up",
      "price": "50.00",
      "departments": ["Dentistry"],
      "image": "/api/uploads/procedures/1/some-uuid-image.jpg"
    },
    {
      "type": "PRODUCT",
      "id": 101,
      "name": "Toothbrush",
      "price": "5.99",
      "departments": ["Dental Care"],
      "image": "/api/uploads/products/1/another-uuid-image.png"
    },
    {
      "type": "LAB_TEST",
      "id": 201,
      "name": "Blood Test",
      "price": "75.00",
      "departments": ["Pathology"],
      "image": "/api/uploads/lab-tests/1/lab-test-image.jpeg"
    }
  ]
}
```

##### `500 Internal Server Error`

An unexpected error occurred on the server.

```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

### Get Patient Names, Emails, and IDs by Clinic ID

Fetches a list of all patients associated with a specific clinic, including their ID, name, and email. This endpoint is designed for efficient searching of patient information.

- **URL:** `/bill/patients/:clinicId`
- **Method:** `GET`
- **Authorization:** Required (Admin)
- **Tags:** `Bill`

#### Path Parameters

| Name       | Type      | Description                          |
| :--------- | :-------- | :----------------------------------- |
| `clinicId` | `integer` | The unique identifier of the clinic. |

#### Responses

##### `200 OK`

Successfully retrieves the list of patients.

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john.doe@example.com"
    },
    {
      "id": 2,
      "name": "Jane Smith",
      "email": "jane.smith@example.com"
    }
  ]
}
```

##### `500 Internal Server Error`

An unexpected error occurred on the server.

```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

### Create Transaction

Records a new billing transaction for a patient.

- **URL:** `/bill/transactions`
- **Method:** `POST`
- **Authorization:** Required (Admin)
- **Tags:** `Bill - Transactions`

#### Request Body

```json
{
  "patientId": 1,
  "serviceType": "PROCEDURE",
  "serviceId": 1,
  "unitPrice": 50.0,
  "quantity": 1,
  "receivedAmount": 60.0,
  "paymentType": "Cash",
  "note": "Routine dental check-up",
  "vatPercent": 13.0,
  "discountPercentage": 0,
  "clinicId": 1
}
```

#### Responses

##### `200 OK`

Successfully created the transaction.

```json
{
  "success": true,
  "message": "Transaction created successfully.",
  "data": {
    "id": 1,
    "patientId": 1,
    "serviceType": "PROCEDURE",
    "serviceId": 1,
    "serviceName": "Dental Check-up",
    "unitPrice": "50.00",
    "quantity": 1,
    "totalAmountBeforeDiscountVat": "50.00",
    "transactionId": "TRN-20231027-001",
    "receivedAmount": "60.00",
    "changeAmount": "4.35",
    "paymentType": "Cash",
    "note": "Routine dental check-up",
    "vatPercent": "13.00",
    "vatAmount": "5.65",
    "discountPercentage": "0.00",
    "discountAmount": "0.00",
    "totalAmountAfterEverything": "55.65",
    "clinicId": 1,
    "transactionDate": "2023-10-27T10:00:00.000Z",
    "createdAt": "2023-10-27T10:00:00.000Z",
    "updatedAt": "2023-10-27T10:00:00.000Z"
  }
}
```

##### `500 Internal Server Error`

An unexpected error occurred on the server.

```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

### Get Transaction by ID

Retrieves a single billing transaction by its unique ID.

- **URL:** `/bill/transactions/:id`
- **Method:** `GET`
- **Authorization:** Required (Admin)
- **Tags:** `Bill - Transactions`

#### Path Parameters

| Name | Type      | Description                               |
| :--- | :-------- | :---------------------------------------- |
| `id` | `integer` | The unique identifier of the transaction. |

#### Responses

##### `200 OK`

Successfully retrieves the transaction.

```json
{
  "success": true,
  "data": {
    "id": 1,
    "patientId": 1,
    "serviceType": "PROCEDURE",
    "serviceId": 1,
    "serviceName": "Dental Check-up",
    "unitPrice": "50.00",
    "quantity": 1,
    "totalAmountBeforeDiscountVat": "50.00",
    "transactionId": "TRN-20231027-001",
    "receivedAmount": "60.00",
    "changeAmount": "4.35",
    "paymentType": "Cash",
    "note": "Routine dental check-up",
    "vatPercent": "13.00",
    "vatAmount": "5.65",
    "discountPercentage": "0.00",
    "discountAmount": "0.00",
    "totalAmountAfterEverything": "55.65",
    "clinicId": 1,
    "transactionDate": "2023-10-27T10:00:00.000Z",
    "createdAt": "2023-10-27T10:00:00.000Z",
    "updatedAt": "2023-10-27T10:00:00.000Z"
  }
}
```

##### `500 Internal Server Error`

An unexpected error occurred on the server.

```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

### Get All Transactions by Clinic ID

Retrieves a list of all billing transactions for a specific clinic.

- **URL:** `/bill/transactions/clinic/:clinicId`
- **Method:** `GET`
- **Authorization:** Required (Admin)
- **Tags:** `Bill - Transactions`

#### Path Parameters

| Name       | Type      | Description                          |
| :--------- | :-------- | :----------------------------------- |
| `clinicId` | `integer` | The unique identifier of the clinic. |

#### Responses

##### `200 OK`

Successfully retrieves the list of transactions.

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "patientId": 1,
      "serviceType": "PROCEDURE",
      "serviceId": 1,
      "serviceName": "Dental Check-up",
      "unitPrice": "50.00",
      "quantity": 1,
      "totalAmountBeforeDiscountVat": "50.00",
      "transactionId": "TRN-20231027-001",
      "receivedAmount": "60.00",
      "changeAmount": "4.35",
      "paymentType": "Cash",
      "note": "Routine dental check-up",
      "vatPercent": "13.00",
      "vatAmount": "5.65",
      "discountPercentage": "0.00",
      "discountAmount": "0.00",
      "totalAmountAfterEverything": "55.65",
      "clinicId": 1,
      "transactionDate": "2023-10-27T10:00:00.000Z",
      "createdAt": "2023-10-27T10:00:00.000Z",
      "updatedAt": "2023-10-27T10:00:00.000Z"
    }
  ]
}
```

##### `500 Internal Server Error`

An unexpected error occurred on the server.

```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

### Get Transaction Summary by Clinic ID

Retrieves a summarized list of all billing transactions for a specific clinic.

- **URL:** `/bill/transactions/summary/:clinicId`
- **Method:** `GET`
- **Authorization:** Required (Admin)
- **Tags:** `Bill - Transactions`

#### Path Parameters

| Name       | Type      | Description                          |
| :--------- | :-------- | :----------------------------------- |
| `clinicId` | `integer` | The unique identifier of the clinic. |

#### Responses

##### `200 OK`

Successfully retrieves the transaction summary.

```json
{
  "success": true,
  "data": [
    {
      "transactionId": "TRN-1672531200000",
      "patientName": "John Doe",
      "serviceType": "PROCEDURE",
      "totalPrice": "55.65",
      "transactionDate": "2023-10-27T10:00:00.000Z"
    }
  ]
}
```

##### `500 Internal Server Error`

An unexpected error occurred on the server.

```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

### Update Transaction

Updates an existing billing transaction by its unique ID.

- **URL:** `/bill/transactions/:id`
- **Method:** `PUT`
- **Authorization:** Required (Admin)
- **Tags:** `Bill - Transactions`

#### Path Parameters

| Name | Type      | Description                                         |
| :--- | :-------- | :-------------------------------------------------- |
| `id` | `integer` | The unique identifier of the transaction to update. |

#### Request Body

```json
{
  "receivedAmount": 70.0,
  "note": "Updated note for dental check-up"
}
```

#### Responses

##### `200 OK`

Successfully updated the transaction.

```json
{
  "success": true,
  "message": "Transaction updated successfully.",
  "data": {
    "id": 1,
    "patientId": 1,
    "serviceType": "PROCEDURE",
    "serviceId": 1,
    "serviceName": "Dental Check-up",
    "unitPrice": "50.00",
    "quantity": 1,
    "totalAmountBeforeDiscountVat": "50.00",
    "transactionId": "TRN-20231027-001",
    "receivedAmount": "70.00",
    "changeAmount": "14.35",
    "paymentType": "Cash",
    "note": "Updated note for dental check-up",
    "vatPercent": "13.00",
    "vatAmount": "5.65",
    "discountPercentage": "0.00",
    "discountAmount": "0.00",
    "totalAmountAfterEverything": "55.65",
    "clinicId": 1,
    "transactionDate": "2023-10-27T10:00:00.000Z",
    "createdAt": "2023-10-27T10:00:00.000Z",
    "updatedAt": "2023-10-27T10:00:00.000Z"
  }
}
```

##### `500 Internal Server Error`

An unexpected error occurred on the server.

```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

### Delete Transaction

Deletes a billing transaction by its unique ID.

- **URL:** `/bill/transactions/:id`
- **Method:** `DELETE`
- **Authorization:** Required (Admin)
- **Tags:** `Bill - Transactions`

#### Path Parameters

| Name | Type      | Description                                         |
| :--- | :-------- | :-------------------------------------------------- |
| `id` | `integer` | The unique identifier of the transaction to delete. |

#### Responses

##### `200 OK`

Successfully deleted the transaction.

```json
{
  "success": true,
  "message": "Transaction deleted successfully."
}
```

##### `500 Internal Server Error`

An unexpected error occurred on the server.

```json
{
  "success": false,
  "message": "Internal Server Error"
}
```
