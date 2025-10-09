# Billing Module API Documentation

This document provides a comprehensive overview of the API endpoints exposed by the Billing Module. It details the functionality of each endpoint, expected request formats, and typical response structures.

## Table of Contents
- [Enums](#enums)
  - [Service Type Enum](#service-type-enum)
  - [Payment Type Enum](#payment-type-enum)
- [Endpoints](#endpoints)
  - [Get All Services by Clinic ID](#get-all-services-by-clinic-id)
  - [Get Patient Names and Emails by Clinic ID](#get-patient-names-and-emails-by-clinic-id)
  - [Create Transaction](#create-transaction)
  - [Find Transaction by ID](#find-transaction-by-id)
  - [Find All Transactions by Clinic ID](#find-all-transactions-by-clinic-id)
  - [Get Transaction Summary by Clinic ID](#get-transaction-summary-by-clinic-id)
  - [Update Transaction](#update-transaction)
  - [Delete Transaction](#delete-transaction)

---

## Enums

### Service Type Enum
Defines the possible types of services that can be part of a transaction.

| Value       | Description                               |
|-------------|-------------------------------------------|
| `PROCEDURE` | Represents a medical procedure.           |
| `LAB_TEST`  | Represents a laboratory test.             |
| `PRODUCT`   | Represents a medical product.             |

### Payment Type Enum
Defines the possible methods of payment for a transaction.

| Value             | Description                               |
|-------------------|-------------------------------------------|
| `Cash`            | Payment made in physical currency.        |
| `Card`            | Payment made via credit or debit card.    |
| `Online Transfer` | Payment made through online banking.      |
| `Insurance`       | Payment covered by an insurance policy.   |
| `Other`           | Any other payment method not listed.      |

---

## Endpoints

### Get All Services by Clinic ID

Retrieves a list of all available services (procedures, products, lab tests) associated with a specific clinic.

- **URL:** `/api/bill/services/:clinicId`
- **Method:** `GET`
- **Authentication:** Required (Implicit from route.ts, usually handled by middleware)

#### Request Parameters

| Name       | Type     | Description                               | Required |
|------------|----------|-------------------------------------------|----------|
| `clinicId` | `number` | The unique identifier of the clinic.      | Yes      |

#### Request Body
None.

#### Response Structure

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Service Name",
      "type": "PROCEDURE" | "LAB_TEST" | "PRODUCT",
      "cost": 100.00
    },
    // ... more services
  ]
}
```

#### Error Response

```json
{
  "success": false,
  "message": "Error message"
}
```

---

### Get Patient Names and Emails by Clinic ID

Retrieves a list of patient names and emails associated with a specific clinic.

- **URL:** `/api/bill/patients/:clinicId`
- **Method:** `GET`
- **Authentication:** Required

#### Request Parameters

| Name       | Type     | Description                               | Required |
|------------|----------|-------------------------------------------|----------|
| `clinicId` | `number` | The unique identifier of the clinic.      | Yes      |

#### Request Body
None.

#### Response Structure

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "fullName": "John Doe",
      "email": "john.doe@example.com"
    },
    // ... more patients
  ]
}
```

#### Error Response

```json
{
  "success": false,
  "message": "Error message"
}
```

---

### Create Transaction

Creates a new billing transaction.

- **URL:** `/api/bill/transactions`
- **Method:** `POST`
- **Authentication:** Required

#### Request Body

```json
{
  "patientId": 1,
  "serviceType": "PROCEDURE" | "LAB_TEST" | "PRODUCT",
  "serviceId": 101,
  "quantity": 1,
  "receivedAmount": 150.00,
  "paymentType": "Cash" | "Card" | "Online Transfer" | "Insurance" | "Other",
  "clinicId": 1,
  "note": "Optional notes about the transaction",
  "vatPercent": 13,
  "discountPercentage": 10,
  "transactionDate": "2025-10-09T10:00:00.000Z"
}
```

#### Request Body Schema (Joi Validation)

| Field                        | Type      | Description                                                              | Required | Default | Validation                                                              |
|------------------------------|-----------|--------------------------------------------------------------------------|----------|---------|-------------------------------------------------------------------------|
| `patientId`                  | `number`  | The ID of the patient associated with the transaction.                   | Yes      |         | Integer, positive.                                                      |
| `serviceType`                | `string`  | The type of service. See [Service Type Enum](#service-type-enum).        | Yes      |         | Must be one of `PROCEDURE`, `LAB_TEST`, `PRODUCT`.                      |
| `serviceId`                  | `number`  | The ID of the specific service (procedure, product, or lab test).        | Yes      |         | Integer, positive.                                                      |
| `quantity`                   | `number`  | The quantity of the service/product.                                     | Yes      |         | Integer, minimum 1.                                                     |
| `receivedAmount`             | `number`  | The amount of money received from the patient.                           | Yes      |         | Minimum 0. Must be sufficient to cover `totalAmountAfterEverything`.    |
| `paymentType`                | `string`  | The method of payment. See [Payment Type Enum](#payment-type-enum).      | Yes      |         | Must be one of `Cash`, `Card`, `Online Transfer`, `Insurance`, `Other`. |
| `clinicId`                   | `number`  | The ID of the clinic where the transaction occurred.                     | Yes      |         | Integer, positive.                                                      |
| `note`                       | `string`  | Optional notes or comments about the transaction.                        | No       | `null`  |                                                                         |
| `vatPercent`                 | `number`  | The VAT percentage applied to the transaction.                           | No       | `0`     | Minimum 0, maximum 100.                                                 |
| `discountPercentage`         | `number`  | The discount percentage applied to the transaction.                      | No       | `0`     | Minimum 0, maximum 100.                                                 |
| `transactionDate`            | `string`  | The date and time of the transaction in ISO format.                      | No       | `new Date()` | ISO date format.                                                        |
| `serviceName`                | `string`  | (Calculated by backend) The name of the service.                         | No       |         | Max 255 characters.                                                     |
| `unitPrice`                  | `number`  | (Calculated by backend) The unit price of the service.                   | No       |         | Positive.                                                               |
| `totalAmountBeforeDiscountVat` | `number`  | (Calculated by backend) Total before discount and VAT.                   | No       |         | Positive.                                                               |
| `changeAmount`               | `number`  | (Calculated by backend) The change to be given back to the patient.      | No       | `0`     | Minimum 0.                                                              |
| `vatAmount`                  | `number`  | (Calculated by backend) The calculated VAT amount.                       | No       | `0`     | Minimum 0.                                                              |
| `discountAmount`             | `number`  | (Calculated by backend) The calculated discount amount.                  | No       | `0`     | Minimum 0.                                                              |
| `totalAmountAfterEverything` | `number`  | (Calculated by backend) The final total amount after all calculations.   | No       |         | Positive.                                                               |

#### Response Structure

```json
{
  "success": true,
  "message": "Transaction created successfully.",
  "data": {
    "id": 1,
    "patientId": 1,
    "serviceType": "PROCEDURE",
    "serviceId": 101,
    "serviceName": "Dental Checkup",
    "unitPrice": 120.00,
    "quantity": 1,
    "totalAmountBeforeDiscountVat": 120.00,
    "transactionId": "TRN-1678886400000",
    "receivedAmount": 150.00,
    "changeAmount": 25.80,
    "paymentType": "Cash",
    "note": "Regular checkup",
    "vatPercent": 13,
    "vatAmount": 13.80,
    "discountPercentage": 10,
    "discountAmount": 12.00,
    "totalAmountAfterEverything": 124.20,
    "clinicId": 1,
    "transactionDate": "2025-10-09T10:00:00.000Z",
    "createdAt": "2025-10-09T10:00:00.000Z",
    "updatedAt": "2025-10-09T10:00:00.000Z"
  }
}
```

#### Error Response

```json
{
  "success": false,
  "message": "Error message"
}
```

---

### Find Transaction by ID

Retrieves a single transaction by its unique identifier.

- **URL:** `/api/bill/transactions/:id`
- **Method:** `GET`
- **Authentication:** Required

#### Request Parameters

| Name | Type     | Description                               | Required |
|------|----------|-------------------------------------------|----------|
| `id` | `number` | The unique identifier of the transaction. | Yes      |

#### Request Body
None.

#### Response Structure

```json
{
  "success": true,
  "data": {
    "id": 1,
    "patientId": 1,
    "serviceType": "PROCEDURE",
    "serviceId": 101,
    "serviceName": "Dental Checkup",
    "unitPrice": 120.00,
    "quantity": 1,
    "totalAmountBeforeDiscountVat": 120.00,
    "transactionId": "TRN-1678886400000",
    "receivedAmount": 150.00,
    "changeAmount": 25.80,
    "paymentType": "Cash",
    "note": "Regular checkup",
    "vatPercent": 13,
    "vatAmount": 13.80,
    "discountPercentage": 10,
    "discountAmount": 12.00,
    "totalAmountAfterEverything": 124.20,
    "clinicId": 1,
    "transactionDate": "2025-10-09T10:00:00.000Z",
    "createdAt": "2025-10-09T10:00:00.000Z",
    "updatedAt": "2025-10-09T10:00:00.000Z"
  }
}
```

#### Error Response

```json
{
  "success": false,
  "message": "Error message"
}
```

---

### Find All Transactions by Clinic ID

Retrieves all transactions associated with a specific clinic.

- **URL:** `/api/bill/transactions/clinic/:clinicId`
- **Method:** `GET`
- **Authentication:** Required

#### Request Parameters

| Name       | Type     | Description                               | Required |
|------------|----------|-------------------------------------------|----------|
| `clinicId` | `number` | The unique identifier of the clinic.      | Yes      |

#### Request Body
None.

#### Response Structure

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "patientId": 1,
      "serviceType": "PROCEDURE",
      "serviceId": 101,
      "serviceName": "Dental Checkup",
      "unitPrice": 120.00,
      "quantity": 1,
      "totalAmountBeforeDiscountVat": 120.00,
      "transactionId": "TRN-1678886400000",
      "receivedAmount": 150.00,
      "changeAmount": 25.80,
      "paymentType": "Cash",
      "note": "Regular checkup",
      "vatPercent": 13,
      "vatAmount": 13.80,
      "discountPercentage": 10,
      "discountAmount": 12.00,
      "totalAmountAfterEverything": 124.20,
      "clinicId": 1,
      "transactionDate": "2025-10-09T10:00:00.000Z",
      "createdAt": "2025-10-09T10:00:00.000Z",
      "updatedAt": "2025-10-09T10:00:00.000Z"
    },
    // ... more transactions
  ]
}
```

#### Error Response

```json
{
  "success": false,
  "message": "Error message"
}
```

---

### Get Transaction Summary by Clinic ID

Retrieves a summarized list of transactions for a specific clinic, including transaction ID, patient name, service type, total price, and transaction date.

- **URL:** `/api/bill/transactions/summary/:clinicId`
- **Method:** `GET`
- **Authentication:** Required

#### Request Parameters

| Name       | Type     | Description                               | Required |
|------------|----------|-------------------------------------------|----------|
| `clinicId` | `number` | The unique identifier of the clinic.      | Yes      |

#### Request Body
None.

#### Response Structure

```json
{
  "success": true,
  "data": [
    {
      "transactionId": "TRN-1678886400000",
      "patientName": "John Doe",
      "serviceType": "PROCEDURE",
      "totalPrice": 124.20,
      "transactionDate": "2025-10-09T10:00:00.000Z"
    },
    // ... more transaction summaries
  ]
}
```

#### Error Response

```json
{
  "success": false,
  "message": "Error message"
}
```

---

### Update Transaction

Updates an existing billing transaction.

- **URL:** `/api/bill/transactions/:id`
- **Method:** `PUT`
- **Authentication:** Required

#### Request Parameters

| Name | Type     | Description                               | Required |
|------|----------|-------------------------------------------|----------|
| `id` | `number` | The unique identifier of the transaction. | Yes      |

#### Request Body

```json
{
  "patientId": 1,
  "serviceType": "PROCEDURE" | "LAB_TEST" | "PRODUCT",
  "serviceId": 101,
  "quantity": 2,
  "receivedAmount": 300.00,
  "paymentType": "Card",
  "note": "Updated notes",
  "vatPercent": 15,
  "discountPercentage": 5
}
```

#### Request Body Schema (Joi Validation)

| Field                        | Type      | Description                                                              | Required | Default | Validation                                                              |
|------------------------------|-----------|--------------------------------------------------------------------------|----------|---------|-------------------------------------------------------------------------|
| `patientId`                  | `number`  | The ID of the patient associated with the transaction.                   | No       |         | Integer, positive.                                                      |
| `serviceType`                | `string`  | The type of service. See [Service Type Enum](#service-type-enum).        | No       |         | Must be one of `PROCEDURE`, `LAB_TEST`, `PRODUCT`.                      |
| `serviceId`                  | `number`  | The ID of the specific service (procedure, product, or lab test).        | No       |         | Integer, positive.                                                      |
| `quantity`                   | `number`  | The quantity of the service/product.                                     | No       |         | Integer, minimum 1.                                                     |
| `receivedAmount`             | `number`  | The amount of money received from the patient.                           | No       |         | Minimum 0. Must be sufficient to cover `totalAmountAfterEverything`.    |
| `paymentType`                | `string`  | The method of payment. See [Payment Type Enum](#payment-type-enum).      | No       |         | Must be one of `Cash`, `Card`, `Online Transfer`, `Insurance`, `Other`. |
| `note`                       | `string`  | Optional notes or comments about the transaction.                        | No       | `null`  |                                                                         |
| `vatPercent`                 | `number`  | The VAT percentage applied to the transaction.                           | No       | `0`     | Minimum 0, maximum 100.                                                 |
| `discountPercentage`         | `number`  | The discount percentage applied to the transaction.                      | No       | `0`     | Minimum 0, maximum 100.                                                 |
| `transactionDate`            | `string`  | The date and time of the transaction in ISO format.                      | No       |         | ISO date format.                                                        |
| `serviceName`                | `string`  | (Calculated by backend) The name of the service.                         | No       |         | Max 255 characters.                                                     |
| `unitPrice`                  | `number`  | (Calculated by backend) The unit price of the service.                   | No       |         | Positive.                                                               |
| `totalAmountBeforeDiscountVat` | `number`  | (Calculated by backend) Total before discount and VAT.                   | No       |         | Positive.                                                               |
| `changeAmount`               | `number`  | (Calculated by backend) The change to be given back to the patient.      | No       | `0`     | Minimum 0.                                                              |
| `vatAmount`                  | `number`  | (Calculated by backend) The calculated VAT amount.                       | No       | `0`     | Minimum 0.                                                              |
| `discountAmount`             | `number`  | (Calculated by backend) The calculated discount amount.                  | No       | `0`     | Minimum 0.                                                              |
| `totalAmountAfterEverything` | `number`  | (Calculated by backend) The final total amount after all calculations.   | No       |         | Positive.                                                               |
| `clinicId`                   | `number`  | (Not updatable via this endpoint) The ID of the clinic.                  | No       |         | Integer, positive.                                                      |

#### Response Structure

```json
{
  "success": true,
  "message": "Transaction updated successfully.",
  "data": {
    "id": 1,
    "patientId": 1,
    "serviceType": "PROCEDURE",
    "serviceId": 101,
    "serviceName": "Dental Checkup",
    "unitPrice": 120.00,
    "quantity": 2,
    "totalAmountBeforeDiscountVat": 240.00,
    "transactionId": "TRN-1678886400000",
    "receivedAmount": 300.00,
    "changeAmount": 30.00,
    "paymentType": "Card",
    "note": "Updated notes",
    "vatPercent": 15,
    "vatAmount": 34.50,
    "discountPercentage": 5,
    "discountAmount": 12.00,
    "totalAmountAfterEverything": 268.50,
    "clinicId": 1,
    "transactionDate": "2025-10-09T10:00:00.000Z",
    "createdAt": "2025-10-09T10:00:00.000Z",
    "updatedAt": "2025-10-09T10:00:00.000Z"
  }
}
```

#### Error Response

```json
{
  "success": false,
  "message": "Error message"
}
```

---

### Delete Transaction

Deletes a transaction by its unique identifier.

- **URL:** `/api/bill/transactions/:id`
- **Method:** `DELETE`
- **Authentication:** Required

#### Request Parameters

| Name | Type     | Description                               | Required |
|------|----------|-------------------------------------------|----------|
| `id` | `number` | The unique identifier of the transaction. | Yes      |

#### Request Body
None.

#### Response Structure

```json
{
  "success": true,
  "message": "Transaction deleted successfully."
}
```

#### Error Response

```json
{
  "success": false,
  "message": "Error message"
}
```
