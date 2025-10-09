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

### Transaction Item Service Type Enum
Defines the possible types of services that can be part of a transaction item (used for multi-item transactions).

| Value       | Description                               |
|-------------|-------------------------------------------|
| `PROCEDURE` | Represents a medical procedure.           |
| `LAB_TEST`  | Represents a laboratory test.             |
| `PRODUCT`   | Represents a medical product.             |

---

## Planned API Enhancements: Multi-Item Transactions

**Problem:** The current `Create Transaction` endpoint (`POST /api/bill/transactions`) was initially designed to handle only a single service item per transaction, and the initial enhancement plan incorrectly assumed per-item VAT/discount. This limits its ability to accurately represent a complete bill or invoice where VAT and discount are applied to the entire transaction.

**Goal:** To enhance the billing module to support the creation and management of transactions with multiple associated service items, where a **single VAT percentage and a single discount percentage are applied to the entire transaction**, not to individual items. This also maintains backward compatibility for existing single-item transaction flows.

**Proposed Solution:**
We have introduced a new database table, `transaction_items`, to store individual service details for each transaction. The existing `transactions` table has been modified to store overall transaction totals and establishes a one-to-many relationship with `transaction_items`. The `vatPercent` and `discountPercentage` are now fields of the main `transactions` table, representing the transaction-level values.

**Key Changes:**

1.  **New `transaction_items` Table:** A new table has been created to store details of each item within a transaction (e.g., `serviceType`, `serviceId`, `serviceName`, `unitPrice`, `quantity`, and the calculated `totalAmount` for that specific item *before* transaction-level VAT/discount). Each item is linked to a parent transaction via a foreign key. **Note: `discountPercentage`, `discountAmount`, `vatPercent`, `vatAmount` are NOT stored per item.**
2.  **Modified `transactions` Table:**
    *   Existing item-specific fields (`serviceType`, `serviceId`, `serviceName`, `unitPrice`, `quantity`) in the `transactions` table have been made **optional**. This ensures backward compatibility for existing single-item transactions.
    *   The `vatPercent`, `vatAmount`, `discountPercentage`, `discountAmount`, and `totalAmountBeforeDiscountVat` fields in the `transactions` table are now **NOT optional** and represent the **transaction-level** aggregated values.
    *   A new relation has been added to link `transactions` to the new `transaction_items` table.
    *   The `transactions` table primarily stores overall totals for the entire bill (e.g., `totalAmountAfterEverything`, `receivedAmount`, `changeAmount`).
3.  **Updated `Create Transaction` Endpoint (`POST /api/bill/transactions`):**
    *   The request body accepts an optional array of `items`, where each item object contains its own service details (excluding VAT/discount). The transaction-level `vatPercent` and `discountPercentage` are provided at the top level of the request.
    *   The backend logic calculates the `totalAmountBeforeDiscountVat` by summing item totals, then applies the transaction-level `vatPercent` and `discountPercentage` to derive `vatAmount`, `discountAmount`, and `totalAmountAfterEverything` for the main transaction.
    *   The main `transaction` record is created, followed by the creation of individual `transaction_item` records linked to it.
4.  **Updated `Update Transaction` Endpoint (`PUT /api/bill/transactions/:id`):**
    *   This endpoint has been enhanced to allow modifications to the main transaction details (including transaction-level `vatPercent` and `discountPercentage`) and to its associated `transaction_items` (e.g., adding new items, updating existing items, or removing items).
    *   All transaction-level totals are recalculated based on item changes and updated transaction-level percentages.
5.  **Updated Retrieval Endpoints (`GET /api/bill/transactions/:id`, `GET /api/bill/transactions/clinic/:clinicId`):**
    *   These endpoints have been modified to include the list of associated `transaction_items` in their responses, providing a complete view of the transaction.
6.  **Validation and Resource Layers:** The Joi validation schemas and data transformation resources have been updated to reflect these new data structures and calculation logic.

This enhancement provides a more flexible and accurate representation of billing transactions, allowing a single API call to manage a complete invoice with multiple line items, with VAT and discount correctly applied at the transaction level.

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
      "email": "john.doe@example.com",
      "age": 30,
      "gender": "Male" | "Female" | "Other",
      "bloodGroup": "A+"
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

**Option 1: Single-Item Transaction (for backward compatibility)**

```json
{
  "patientId": 1,
  "serviceType": "PROCEDURE" | "LAB_TEST" | "PRODUCT",
  "serviceId": 1,
  "quantity": 1,
  "receivedAmount": 150.00,
  "paymentType": "Cash",
  "clinicId": 1,
  "note": "Regular dental checkup",
  "vatPercent": 10,
  "discountPercentage": 5
}
```

**Option 2: Multi-Item Transaction**

```json
{
  "patientId": 1,
  "receivedAmount": 300.00,
  "paymentType": "Card",
  "clinicId": 1,
  "note": "Multiple items purchased",
  "vatPercent": 13,       // Transaction-level VAT
  "discountPercentage": 10, // Transaction-level Discount
  "transactionDate": "2025-10-09T10:00:00.000Z",
  "items": [
    {
      "serviceType": "PROCEDURE",
      "serviceId": 101,
      "quantity": 1
    },
    {
      "serviceType": "PRODUCT",
      "serviceId": 205,
      "quantity": 2
    },
    {
      "serviceType": "LAB_TEST",
      "serviceId": 302,
      "quantity": 1
    }
  ]
}
```

#### Request Body Schema (Joi Validation)

**Note:** Either `serviceId` (for single-item) or `items` array (for multi-item) must be provided, but not both.

| Field                        | Type      | Description                                                              | Required | Default | Validation                                                              |
|------------------------------|-----------|--------------------------------------------------------------------------|----------|---------|-------------------------------------------------------------------------|
| `patientId`                  | `number`  | The ID of the patient associated with the transaction.                   | Yes      |         | Integer, positive.                                                      |
| `serviceType`                | `string`  | **(Optional for multi-item)** The type of service. See [Service Type Enum](#service-type-enum). | No       |         | Must be one of `PROCEDURE`, `LAB_TEST`, `PRODUCT`.                      |
| `serviceId`                  | `number`  | **(Optional for multi-item)** The ID of the specific service.            | No       |         | Integer, positive.                                                      |
| `quantity`                   | `number`  | **(Optional for multi-item)** The quantity of the service/product.       | No       |         | Integer, minimum 1.                                                     |
| `receivedAmount`             | `number`  | The amount of money received from the patient.                           | Yes      |         | Minimum 0. Must be sufficient to cover `totalAmountAfterEverything`.    |
| `paymentType`                | `string`  | The method of payment. See [Payment Type Enum](#payment-type-enum).      | Yes      |         | Must be one of `Cash`, `Card`, `Online Transfer`, `Insurance`, `Other`. |
| `clinicId`                   | `number`  | The ID of the clinic where the transaction occurred.                     | Yes      |         | Integer, positive.                                                      |
| `note`                       | `string`  | Optional notes or comments about the transaction.                        | No       | `null`  |                                                                         |
| `vatPercent`                 | `number`  | The VAT percentage applied to the entire transaction.                    | No       | `0`     | Minimum 0, maximum 100.                                                 |
| `discountPercentage`         | `number`  | The discount percentage applied to the entire transaction.               | No       | `0`     | Minimum 0, maximum 100.                                                 |
| `transactionDate`            | `string`  | The date and time of the transaction in ISO format.                      | No       | `new Date()` | ISO date format.                                                        |
| `items`                      | `array`   | **(Optional for single-item)** An array of service items.                | No       |         | Each item must conform to `transactionItemSchema`.                      |
| `items[].serviceType`        | `string`  | Type of service for the item. See [Transaction Item Service Type Enum](#transaction-item-service-type-enum). | Yes      |         | Must be one of `PROCEDURE`, `LAB_TEST`, `PRODUCT`.                      |
| `items[].serviceId`          | `number`  | ID of the specific service for the item.                                 | Yes      |         | Integer, positive.                                                      |
| `items[].quantity`           | `number`  | Quantity of the service/product for the item.                            | Yes      |         | Integer, minimum 1.                                                     |
| `items[].unitPrice`          | `number`  | Unit price for the item. (Fetched by backend if not provided).           | No       |         | Positive.                                                               |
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
    "transactionId": "TRN-1678886400000",
    "receivedAmount": 300.00,
    "changeAmount": 31.50,
    "paymentType": "Card",
    "note": "Multiple items purchased",
    "totalAmountAfterEverything": 268.50,
    "clinicId": 1,
    "transactionDate": "2025-10-09T10:00:00.000Z",
    "createdAt": "2025-10-09T10:00:00.000Z",
    "updatedAt": "2025-10-09T10:00:00.000Z",
    "serviceType": null, // Null for multi-item transactions
    "serviceId": null,   // Null for multi-item transactions
    "serviceName": null, // Null for multi-item transactions
    "unitPrice": null,   // Null for multi-item transactions
    "quantity": null,    // Null for multi-item transactions
    "totalAmountBeforeDiscountVat": 250.00, // Aggregated sum of item totals before transaction-level VAT/discount
    "vatPercent": 13,  // Transaction-level VAT
    "vatAmount": 28.75,  // Calculated transaction-level VAT
    "discountPercentage": 10, // Transaction-level Discount
    "discountAmount": 25.00, // Calculated transaction-level Discount
    "items": [
      {
        "id": 1,
        "transactionId": 1,
        "serviceType": "PROCEDURE",
        "serviceId": 101,
        "serviceName": "Dental Checkup",
        "unitPrice": 100.00,
        "quantity": 1,
        "totalAmount": 100.00 // Total for this item before transaction-level VAT/discount
      },
      {
        "id": 2,
        "transactionId": 1,
        "serviceType": "PRODUCT",
        "serviceId": 205,
        "serviceName": "Toothbrush",
        "unitPrice": 50.00,
        "quantity": 2,
        "totalAmount": 100.00 // Total for this item before transaction-level VAT/discount
      }
    ]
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
    "id": 2,
    "patientId": 2,
    "transactionId": "TRN-1678886400001",
    "receivedAmount": 350.00,
    "changeAmount": 50.00,
    "paymentType": "Card",
    "note": "Purchase of multiple medical supplies and a lab test",
    "totalAmountAfterEverything": 300.00,
    "clinicId": 1,
    "transactionDate": "2025-10-09T10:05:00.000Z",
    "createdAt": "2025-10-09T10:05:00.000Z",
    "updatedAt": "2025-10-09T10:05:00.000Z",
    "serviceType": null,
    "serviceId": null,
    "serviceName": null,
    "unitPrice": null,
    "quantity": null,
    "totalAmountBeforeDiscountVat": 280.00, // Aggregated sum of item totals before transaction-level VAT/discount
    "vatPercent": 13,  // Transaction-level VAT
    "vatAmount": 20.00,  // Calculated transaction-level VAT
    "discountPercentage": 10, // Transaction-level Discount
    "discountAmount": 20.00, // Calculated transaction-level Discount
    "items": [
      {
        "id": 1,
        "transactionId": 2,
        "serviceType": "PRODUCT",
        "serviceId": 2,
        "serviceName": "Product B",
        "unitPrice": 50.00,
        "quantity": 3,
        "totalAmount": 150.00 // Total for this item before transaction-level VAT/discount
      },
      {
        "id": 2,
        "transactionId": 2,
        "serviceType": "LAB_TEST",
        "serviceId": 1,
        "serviceName": "Blood Test",
        "unitPrice": 100.00,
        "quantity": 1,
        "totalAmount": 100.00 // Total for this item before transaction-level VAT/discount
      },
      {
        "id": 3,
        "transactionId": 2,
        "serviceType": "PROCEDURE",
        "serviceId": 2,
        "serviceName": "X-Ray",
        "unitPrice": 50.00,
        "quantity": 1,
        "totalAmount": 50.00 // Total for this item before transaction-level VAT/discount
      }
    ]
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
      "transactionId": "TRN-1678886400000",
      "receivedAmount": 150.00,
      "changeAmount": 25.80,
      "paymentType": "Cash",
      "note": "Regular dental checkup",
      "totalAmountAfterEverything": 124.80,
      "clinicId": 1,
      "transactionDate": "2025-10-09T10:00:00.000Z",
      "createdAt": "2025-10-09T10:00:00.000Z",
      "updatedAt": "2025-10-09T10:00:00.000Z",
      "serviceType": "PROCEDURE",
      "serviceId": 1,
      "serviceName": "Dental Checkup",
      "unitPrice": 120.00,
      "quantity": 1,
      "totalAmountBeforeDiscountVat": 120.00,
      "vatPercent": 10,
      "vatAmount": 10.80,
      "discountPercentage": 5,
      "discountAmount": 6.00,
      "items": []
    },
    {
      "id": 2,
      "patientId": 2,
      "transactionId": "TRN-1678886400001",
      "receivedAmount": 350.00,
      "changeAmount": 50.00,
      "paymentType": "Card",
      "note": "Purchase of multiple medical supplies and a lab test",
      "totalAmountAfterEverything": 300.00,
      "clinicId": 1,
      "transactionDate": "2025-10-09T10:05:00.000Z",
      "createdAt": "2025-10-09T10:05:00.000Z",
      "updatedAt": "2025-10-09T10:05:00.000Z",
      "serviceType": null,
      "serviceId": null,
      "serviceName": null,
      "unitPrice": null,
      "quantity": null,
      "totalAmountBeforeDiscountVat": 280.00,
      "vatPercent": 13,
      "vatAmount": 20.00,
      "discountPercentage": 10,
      "discountAmount": 20.00,
      "items": [
        {
          "id": 1,
          "transactionId": 2,
          "serviceType": "PRODUCT",
          "serviceId": 2,
          "serviceName": "Product B",
          "unitPrice": 50.00,
          "quantity": 3,
          "totalAmount": 150.00
        },
        {
          "id": 2,
          "transactionId": 2,
          "serviceType": "LAB_TEST",
          "serviceId": 1,
          "serviceName": "Blood Test",
          "unitPrice": 100.00,
          "quantity": 1,
          "totalAmount": 100.00
        },
        {
          "id": 3,
          "transactionId": 2,
          "serviceType": "PROCEDURE",
          "serviceId": 2,
          "serviceName": "X-Ray",
          "unitPrice": 50.00,
          "quantity": 1,
          "totalAmount": 50.00
        }
      ]
    }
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
      "serviceType": "PROCEDURE: Dental Checkup", // Single item
      "totalPrice": 124.80,
      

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

**Option 1: Update main transaction details or single-item transaction details**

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

**Option 2: Update multi-item transaction details and/or items**

```json
{
  "receivedAmount": 350.00,
  "paymentType": "Online Transfer",
  "note": "Updated multiple items purchase",
  "vatPercent": 15,       // Updated transaction-level VAT
  "discountPercentage": 5, // Updated transaction-level Discount
  "items": {
    "create": [
      {
        "serviceType": "PRODUCT",
        "serviceId": 206,
        "quantity": 1
      }
    ],
    "update": [
      {
        "id": 1, // ID of the transaction item to update
        "data": {
          "quantity": 2
        }
      }
    ],
    "delete": [2] // Array of transaction item IDs to delete
  }
}
```

#### Request Body Schema (Joi Validation)

| Field                        | Type      | Description                                                              | Required | Default | Validation                                                              |
|------------------------------|-----------|--------------------------------------------------------------------------|----------|---------|-------------------------------------------------------------------------|
#### Request Body Schema (Joi Validation)

| Field                        | Type      | Description                                                              | Required | Default | Validation                                                              |
|------------------------------|-----------|--------------------------------------------------------------------------|----------|---------|-------------------------------------------------------------------------|
| `patientId`                  | `number`  | The ID of the patient associated with the transaction.                   | No       |         | Integer, positive.                                                      |
| `serviceType`                | `string`  | **(Optional for multi-item)** The type of service. See [Service Type Enum](#service-type-enum). | No       |         | Must be one of `PROCEDURE`, `LAB_TEST`, `PRODUCT`.                      |
| `serviceId`                  | `number`  | **(Optional for multi-item)** The ID of the specific service.            | No       |         | Integer, positive.                                                      |
| `quantity`                   | `number`  | **(Optional for multi-item)** The quantity of the service/product.       | No       |         | Integer, minimum 1.                                                     |
| `receivedAmount`             | `number`  | The amount of money received from the patient.                           | No       |         | Minimum 0. Must be sufficient to cover `totalAmountAfterEverything`.    |
| `paymentType`                | `string`  | The method of payment. See [Payment Type Enum](#payment-type-enum).      | No       |         | Must be one of `Cash`, `Card`, `Online Transfer`, `Insurance`, `Other`. |
| `note`                       | `string`  | Optional notes or comments about the transaction.                        | No       | `null`  |                                                                         |
| `vatPercent`                 | `number`  | The VAT percentage applied to the entire transaction.                    | No       | `0`     | Minimum 0, maximum 100.                                                 |
| `discountPercentage`         | `number`  | The discount percentage applied to the entire transaction.               | No       | `0`     | Minimum 0, maximum 100.                                                 |
| `transactionDate`            | `string`  | The date and time of the transaction in ISO format.                      | No       |         | ISO date format.                                                        |
| `items`                      | `object`  | **(Optional)** Object for managing transaction items.                    | No       |         |                                                                         |
| `items.create`               | `array`   | Array of new service items to add. Each item must conform to `transactionItemSchema` (excluding VAT/discount). | No       |         |                                                                         |
| `items.update`               | `array`   | Array of existing service items to update. Each object must have `id` and `data` (conforming to `transactionItemSchema` excluding VAT/discount). | No       |         |                                                                         |
| `items.delete`               | `array`   | Array of transaction item IDs to delete.                                 | No       |         | Array of positive integers.                                             |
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
    "id": 2,
    "patientId": 2,
    "transactionId": "TRN-1678886400001",
    "receivedAmount": 350.00,
    "changeAmount": 81.50,
    "paymentType": "Online Transfer",
    "note": "Updated multiple items purchase",
    "totalAmountAfterEverything": 268.50,
    "clinicId": 1,
    "transactionDate": "2025-10-09T10:05:00.000Z",
    "createdAt": "2025-10-09T10:05:00.000Z",
    "updatedAt": "2025-10-09T10:05:00.000Z",
    "serviceType": null,
    "serviceId": null,
    "serviceName": null,
    "unitPrice": null,
    "quantity": null,
    "totalAmountBeforeDiscountVat": 250.00, // Aggregated sum of item totals before transaction-level VAT/discount
    "vatPercent": 15,  // Transaction-level VAT
    "vatAmount": 28.75,  // Calculated transaction-level VAT
    "discountPercentage": 5, // Transaction-level Discount
    "discountAmount": 12.50, // Calculated transaction-level Discount
    "items": [
      {
        "id": 1,
        "transactionId": 1,
        "serviceType": "PROCEDURE",
        "serviceId": 101,
        "serviceName": "Dental Checkup",
        "unitPrice": 100.00,
        "quantity": 2, // Updated quantity
        "totalAmount": 200.00 // Total for this item before transaction-level VAT/discount
      },
      {
        "id": 3, // Newly created item
        "transactionId": 1,
        "serviceType": "PRODUCT",
        "serviceId": 206,
        "serviceName": "Dental Floss",
        "unitPrice": 20.00,
        "quantity": 1,
        "totalAmount": 20.00 // Total for this item before transaction-level VAT/discount
      }
    ]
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

Deletes a transaction by its unique identifier. This will also delete all associated transaction items.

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
