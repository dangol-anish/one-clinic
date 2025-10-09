# Billing Module Testing Guide

This document outlines the testing procedures for the enhanced Billing Module API, focusing on the new multi-item transaction functionality and expanded patient data retrieval. It provides detailed test cases with example JSON payloads to ensure proper functionality and backward compatibility.

## Table of Contents
1.  [Introduction](#1-introduction)
2.  [Database Setup/Verification](#2-database-setupverification)
3.  [Testing Patient Data Endpoint (`GET /api/bill/patients/:clinicId`)](#3-testing-patient-data-endpoint-get-apibillpatientsclinicid)
4.  [Testing Create Transaction Endpoint (`POST /api/bill/transactions`)](#4-testing-create-transaction-endpoint-post-apibilltransactions)
    *   [Test Case 1: Single-Item Transaction (Backward Compatibility)](#41-test-case-1-single-item-transaction-backward-compatibility)
    *   [Test Case 2: Multi-Item Transaction](#42-test-case-2-multi-item-transaction)
    *   [Test Case 3: Invalid Request (Both single-item fields and `items` array)](#43-test-case-3-invalid-request-both-single-item-fields-and-items-array)
5.  [Testing Retrieve Transaction Endpoint (`GET /api/bill/transactions/:id`)](#5-testing-retrieve-transaction-endpoint-get-apibilltransactionsid)
6.  [Testing Retrieve All Transactions by Clinic ID Endpoint (`GET /api/bill/transactions/clinic/:clinicId`)](#6-testing-retrieve-all-transactions-by-clinic-id-endpoint-get-apibilltransactionsclinicclinicid)
7.  [Testing Get Transaction Summary by Clinic ID Endpoint (`GET /api/bill/transactions/summary/:clinicId`)](#7-testing-get-transaction-summary-by-clinic-id-endpoint-get-apibilltransactionssummaryclinicid)
8.  [Testing Update Transaction Endpoint (`PUT /api/bill/transactions/:id`)](#8-testing-update-transaction-endpoint-put-apibilltransactionsid)
    *   [Test Case 1: Update Main Transaction Fields](#81-test-case-1-update-main-transaction-fields)
    *   [Test Case 2: Add Items to an Existing Transaction](#82-test-case-2-add-items-to-an-existing-transaction)
    *   [Test Case 3: Update Existing Items in a Transaction](#83-test-case-3-update-existing-items-in-a-transaction)
    *   [Test Case 4: Delete Items from a Transaction](#84-test-case-4-delete-items-from-a-transaction)
9.  [Testing Delete Transaction Endpoint (`DELETE /api/bill/transactions/:id`)](#9-testing-delete-transaction-endpoint-delete-apibilltransactionsid)

---

## 1. Introduction
This guide provides a structured approach to testing the recent enhancements made to the Billing Module API. The primary changes include:
*   Support for multi-item transactions, allowing a single bill to comprise multiple service items, with **VAT and discount applied at the transaction level**.
*   Expansion of patient data returned by the `GET /api/bill/patients/:clinicId` endpoint to include `age`, `gender`, and `bloodGroup`.

Testers should follow these steps to ensure all new and modified functionalities work as expected and that backward compatibility is maintained where applicable.

## 2. Database Setup/Verification
Before testing, ensure your database schema is updated to reflect the changes:
*   A new table `transaction_items` should exist, linked to the `transactions` table. It should **NOT** contain `vatPercent`, `vatAmount`, `discountPercentage`, or `discountAmount` columns.
*   The `transactions` table should have its item-specific fields (`serviceType`, `serviceId`, `serviceName`, `unitPrice`, `quantity`) marked as nullable.
*   The `transactions` table's transaction-level fields (`totalAmountBeforeDiscountVat`, `vatPercent`, `vatAmount`, `discountPercentage`, `discountAmount`) should be `NOT NULL` with appropriate default values (e.g., `0`).

## 3. Testing Patient Data Endpoint (`GET /api/bill/patients/:clinicId`)

**Purpose:** Verify that the patient retrieval endpoint now includes `age`, `gender`, and `bloodGroup`.

- **URL:** `/api/bill/patients/{clinicId}`
- **Method:** `GET`
- **Headers:**
    ```
    Authorization: Bearer <your_auth_token>
    ```

**Expected Response (Example):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "fullName": "John Doe",
      "email": "john.doe@example.com",
      "age": 30,
      "gender": "Male",
      "bloodGroup": "A+"
    },
    {
      "id": 2,
      "fullName": "Jane Smith",
      "email": "jane.smith@example.com",
      "age": 25,
      "gender": "Female",
      "bloodGroup": "B-"
    }
  ]
}
```

## 4. Testing Create Transaction Endpoint (`POST /api/bill/transactions`)

**Purpose:** Verify that both single-item and multi-item transaction creation works correctly, and that validation rules are enforced.

- **URL:** `/api/bill/transactions`
- **Method:** `POST`
- **Headers:**
    ```
    Authorization: Bearer <your_auth_token>
    Content-Type: application/json
    ```

### 4.1. Test Case 1: Single-Item Transaction (Backward Compatibility)

**Request Body (Example):**
```json
{
  "patientId": 1,
  "serviceType": "PROCEDURE",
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

**Expected Response (Example):**
```json
{
  "success": true,
  "message": "Transaction created successfully.",
  "data": {
    "id": 1,
    "patientId": 1,
    "serviceType": "PROCEDURE",
    "serviceId": 1,
    "serviceName": "Dental Checkup",
    "unitPrice": 120.00, // Assuming fetched from service details
    "quantity": 1,
    "totalAmountBeforeDiscountVat": 120.00,
    "transactionId": "TRN-1678886400000",
    "receivedAmount": 150.00,
    "changeAmount": 25.80, // Calculated
    "paymentType": "Cash",
    "note": "Regular dental checkup",
    "vatPercent": 10,
    "vatAmount": 10.80, // Calculated
    "discountPercentage": 5,
    "discountAmount": 6.00, // Calculated
    "totalAmountAfterEverything": 124.80, // Calculated
    "clinicId": 1,
    "transactionDate": "2025-10-09T10:00:00.000Z",
    "createdAt": "2025-10-09T10:00:00.000Z",
    "updatedAt": "2025-10-09T10:00:00.000Z",
    "items": [] // Should be an empty array or null
  }
}
```

### 4.2. Test Case 2: Multi-Item Transaction

**Request Body (Example):**
```json
{
  "patientId": 2,
  "receivedAmount": 350.00,
  "paymentType": "Card",
  "clinicId": 1,
  "note": "Purchase of multiple medical supplies and a lab test",
  "vatPercent": 13, // Transaction-level VAT
  "discountPercentage": 10, // Transaction-level Discount
  "items": [
    {
      "serviceType": "PRODUCT",
      "serviceId": 2, // Example Product ID
      "quantity": 3
    },
    {
      "serviceType": "LAB_TEST",
      "serviceId": 1, // Example Lab Test ID
      "quantity": 1
    },
    {
      "serviceType": "PROCEDURE",
      "serviceId": 2, // Example Procedure ID
      "quantity": 1
    }
  ]
}
```

**Expected Response (Example):**
```json
{
  "success": true,
  "message": "Transaction created successfully.",
  "data": {
    "id": 2, // New transaction ID
    "patientId": 2,
    "transactionId": "TRN-1678886400001",
    "receivedAmount": 350.00,
    "changeAmount": 50.00, // Example calculated change
    "paymentType": "Card",
    "note": "Purchase of multiple medical supplies and a lab test",
    "totalAmountAfterEverything": 300.00, // Example calculated total
    "clinicId": 1,
    "transactionDate": "2025-10-09T10:05:00.000Z",
    "createdAt": "2025-10-09T10:05:00.000Z",
    "updatedAt": "2025-10-09T10:05:00.000Z",
    "serviceType": null, // Should be null for multi-item transactions
    "serviceId": null,   // Should be null for multi-item transactions
    "serviceName": null, // Should be null for multi-item transactions
    "unitPrice": null,   // Should be null for multi-item transactions
    "quantity": null,    // Should be null for multi-item transactions
    "totalAmountBeforeDiscountVat": 280.00, // Aggregated sum of item totals before transaction-level VAT/discount
    "vatPercent": 13,  // Transaction-level VAT
    "vatAmount": 20.00,  // Calculated transaction-level VAT
    "discountPercentage": 10, // Transaction-level Discount
    "discountAmount": 20.00, // Calculated transaction-level Discount
    "items": [
      {
        "id": 1, // Transaction Item ID
        "transactionId": 2,
        "serviceType": "PRODUCT",
        "serviceId": 2,
        "serviceName": "Product B", // Assuming fetched
        "unitPrice": 50.00, // Assuming fetched
        "quantity": 3,
        "totalAmount": 150.00 // Total for this item before transaction-level VAT/discount
      },
      {
        "id": 2, // Transaction Item ID
        "transactionId": 2,
        "serviceType": "LAB_TEST",
        "serviceId": 1,
        "serviceName": "Blood Test", // Assuming fetched
        "unitPrice": 100.00, // Assuming fetched
        "quantity": 1,
        "totalAmount": 100.00 // Total for this item before transaction-level VAT/discount
      },
      {
        "id": 3, // Transaction Item ID
        "transactionId": 2,
        "serviceType": "PROCEDURE",
        "serviceId": 2,
        "serviceName": "X-Ray", // Assuming fetched
        "unitPrice": 50.00, // Assuming fetched
        "quantity": 1,
        "totalAmount": 50.00 // Total for this item before transaction-level VAT/discount
      }
    ]
  }
}
```

### 4.3. Test Case 3: Invalid Request (Both single-item fields and `items` array)

**Request Body (Example):**
```json
{
  "patientId": 1,
  "serviceType": "PROCEDURE",
  "serviceId": 1,
  "quantity": 1,
  "receivedAmount": 100.00,
  "paymentType": "Cash",
  "clinicId": 1,
  "items": [
    {
      "serviceType": "PRODUCT",
      "serviceId": 2,
      "quantity": 1
    }
  ]
}
```

**Expected Response (Example):**
```json
{
  "success": false,
  "message": "\"value\" must contain a single-item transaction (serviceId) or a multi-item transaction (items), but not both"
}
```

## 5. Testing Retrieve Transaction Endpoint (`GET /api/bill/transactions/:id`)

**Purpose:** Verify that a transaction, including its associated `transaction_items`, can be retrieved.

- **URL:** `/api/bill/transactions/{id}` (Use an ID from a multi-item transaction created in 4.2)
- **Method:** `GET`
- **Headers:**
    ```
    Authorization: Bearer <your_auth_token>
    ```

**Expected Response (Example - similar to 4.2 response `data` field):**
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

## 6. Testing Retrieve All Transactions by Clinic ID Endpoint (`GET /api/bill/transactions/clinic/:clinicId`)

**Purpose:** Verify that all transactions for a given clinic, including their associated `transaction_items`, can be retrieved.

- **URL:** `/api/bill/transactions/clinic/{clinicId}`
- **Method:** `GET`
- **Headers:**
    ```
    Authorization: Bearer <your_auth_token>
    ```

**Expected Response (Example - array of transactions, each similar to 5. response `data` field):**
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
      "vatPercent": null,
      "vatAmount": 20.00,
      "discountPercentage": null,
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
          "discountPercentage": 0,
          "discountAmount": 0.00,
          "vatPercent": 13,
          "vatAmount": 19.50,
          "totalAmount": 169.50,
          "createdAt": "2025-10-09T10:05:00.000Z",
          "updatedAt": "2025-10-09T10:05:00.000Z"
        },
        {
          "id": 2,
          "transactionId": 2,
          "serviceType": "LAB_TEST",
          "serviceId": 1,
          "serviceName": "Blood Test",
          "unitPrice": 100.00,
          "quantity": 1,
          "discountPercentage": 10,
          "discountAmount": 10.00,
          "vatPercent": 10,
          "vatAmount": 9.00,
          "totalAmount": 99.00,
          "createdAt": "2025-10-09T10:05:00.000Z",
          "updatedAt": "2025-10-09T10:05:00.000Z"
        },
        {
          "id": 3,
          "transactionId": 2,
          "serviceType": "PROCEDURE",
          "serviceId": 2,
          "serviceName": "X-Ray",
          "unitPrice": 50.00,
          "quantity": 1,
          "discountPercentage": 0,
          "discountAmount": 0.00,
          "vatPercent": 0,
          "vatAmount": 0.00,
          "totalAmount": 50.00,
          "createdAt": "2025-10-09T10:05:00.000Z",
          "updatedAt": "2025-10-09T10:05:00.000Z"
        }
      ]
    }
  ]
}
```

## 7. Testing Get Transaction Summary by Clinic ID Endpoint (`GET /api/bill/transactions/summary/:clinicId`)

**Purpose:** Verify that the summary endpoint correctly aggregates and displays information for both single-item and multi-item transactions.

- **URL:** `/api/bill/transactions/summary/{clinicId}`
- **Method:** `GET`
- **Headers:**
    ```
    Authorization: Bearer <your_auth_token>
    ```

**Expected Response (Example):**
```json
{
  "success": true,
  "data": [
    {
      "transactionId": "TRN-1678886400000",
      "patientName": "John Doe",
      "serviceType": "PROCEDURE: Dental Checkup", // Single item
      "totalPrice": 124.80,
      "transactionDate": "2025-10-09T10:00:00.000Z"
    },
    {
      "transactionId": "TRN-1678886400001",
      "patientName": "Jane Smith",
      "serviceType": "PRODUCT: Product B, LAB_TEST: Blood Test, PROCEDURE: X-Ray", // Summarized multi-item
      "totalPrice": 300.00,
      "transactionDate": "2025-10-09T10:05:00.000Z"
    }
  ]
}
```

## 8. Testing Update Transaction Endpoint (`PUT /api/bill/transactions/:id`)

**Purpose:** Verify that main transaction fields can be updated, and that transaction items can be created, updated, and deleted within an existing transaction.

- **URL:** `/api/bill/transactions/{id}`
- **Method:** `PUT`
- **Headers:**
    ```
    Authorization: Bearer <your_auth_token>
    Content-Type: application/json
    ```

### 8.1. Test Case 1: Update Main Transaction Fields

**Request Body (Example - for a single-item transaction ID 1):**
```json
{
  "note": "Updated note for single item transaction",
  "receivedAmount": 160.00,
  "vatPercent": 12,
  "discountPercentage": 7
}
```

**Expected Response (Example):**
```json
{
  "success": true,
  "message": "Transaction updated successfully.",
  "data": {
    "id": 1,
    "patientId": 1,
    "serviceType": "PROCEDURE",
    "serviceId": 1,
    "serviceName": "Dental Checkup",
    "unitPrice": 120.00,
    "quantity": 1,
    "totalAmountBeforeDiscountVat": 120.00,
    "transactionId": "TRN-1678886400000",
    "receivedAmount": 160.00,
    "changeAmount": 30.40, // Recalculated
    "paymentType": "Cash",
    "note": "Updated note for single item transaction",
    "vatPercent": 12,
    "vatAmount": 12.60, // Recalculated
    "discountPercentage": 7,
    "discountAmount": 8.40, // Recalculated
    "totalAmountAfterEverything": 129.60, // Recalculated
    "clinicId": 1,
    "transactionDate": "2025-10-09T10:00:00.000Z",
    "createdAt": "2025-10-09T10:00:00.000Z",
    "updatedAt": "2025-10-09T10:10:00.000Z", // Updated timestamp
    "items": []
  }
}
```

### 8.2. Test Case 2: Add Items to an Existing Transaction

**Request Body (Example - for multi-item transaction ID 2):**
```json
{
  "vatPercent": 15, // Updated transaction-level VAT
  "discountPercentage": 5, // Updated transaction-level Discount
  "items": {
    "create": [
      {
        "serviceType": "PRODUCT",
        "serviceId": 3, // Another example Product ID
        "quantity": 1
      }
    ]
  }
}
```

**Expected Response (Example):**
```json
{
  "success": true,
  "message": "Transaction updated successfully.",
  "data": {
    "id": 2,
    "patientId": 2,
    "transactionId": "TRN-1678886400001",
    "receivedAmount": 350.00,
    "changeAmount": 47.50, // Recalculated
    "paymentType": "Card",
    "note": "Purchase of multiple medical supplies and a lab test",
    "totalAmountAfterEverything": 302.50, // Recalculated
    "clinicId": 1,
    "transactionDate": "2025-10-09T10:05:00.000Z",
    "createdAt": "2025-10-09T10:05:00.000Z",
    "updatedAt": "2025-10-09T10:15:00.000Z", // Updated timestamp
    "serviceType": null,
    "serviceId": null,
    "serviceName": null,
    "unitPrice": null,
    "quantity": null,
    "totalAmountBeforeDiscountVat": 280.00, // Recalculated
    "vatPercent": 15,
    "vatAmount": 37.50, // Recalculated
    "discountPercentage": 5,
    "discountAmount": 14.00, // Recalculated
    "items": [
      // ... existing items (from 4.2)
      {
        "id": 4, // New Transaction Item ID
        "transactionId": 2,
        "serviceType": "PRODUCT",
        "serviceId": 3,
        "serviceName": "Product C", // Assuming fetched
        "unitPrice": 20.00, // Assuming fetched
        "quantity": 1,
        "totalAmount": 20.00 // Total for this item before transaction-level VAT/discount
      }
    ]
  }
}
```

### 8.3. Test Case 3: Update Existing Items in a Transaction

**Request Body (Example - for multi-item transaction ID 2, update item ID 1):**
```json
{
  "vatPercent": 15, // Updated transaction-level VAT
  "discountPercentage": 5, // Updated transaction-level Discount
  "items": {
    "update": [
      {
        "id": 1, // ID of the transaction item to update (Product B from 4.2)
        "data": {
          "quantity": 2
        }
      }
    ]
  }
}
```

**Expected Response (Example):**
```json
{
  "success": true,
  "message": "Transaction updated successfully.",
  "data": {
    "id": 2,
    "patientId": 2,
    "transactionId": "TRN-1678886400001",
    "receivedAmount": 350.00,
    "changeAmount": 70.00, // Recalculated
    "paymentType": "Card",
    "note": "Purchase of multiple medical supplies and a lab test",
    "totalAmountAfterEverything": 280.00, // Recalculated
    "clinicId": 1,
    "transactionDate": "2025-10-09T10:05:00.000Z",
    "createdAt": "2025-10-09T10:05:00.000Z",
    "updatedAt": "2025-10-09T10:20:00.000Z", // Updated timestamp
    "serviceType": null,
    "serviceId": null,
    "serviceName": null,
    "unitPrice": null,
    "quantity": null,
    "totalAmountBeforeDiscountVat": 260.00, // Recalculated
    "vatPercent": 15,
    "vatAmount": 39.00, // Recalculated
    "discountPercentage": 5,
    "discountAmount": 13.00, // Recalculated
    "items": [
      {
        "id": 1,
        "transactionId": 2,
        "serviceType": "PRODUCT",
        "serviceId": 2,
        "serviceName": "Product B",
        "unitPrice": 50.00,
        "quantity": 2, // Updated
        "totalAmount": 100.00 // Recalculated
      },
      // ... other existing items (from 4.2)
    ]
  }
}
```

### 8.4. Test Case 4: Delete Items from a Transaction

**Request Body (Example - for multi-item transaction ID 2, delete item ID 3):**
```json
{
  "vatPercent": 15, // Transaction-level VAT (can be updated or kept same)
  "discountPercentage": 5, // Transaction-level Discount (can be updated or kept same)
  "items": {
    "delete": [3] // ID of the transaction item to delete (Procedure X-Ray from 4.2)
  }
}
```

**Expected Response (Example):**
```json
{
  "success": true,
  "message": "Transaction updated successfully.",
  "data": {
    "id": 2,
    "patientId": 2,
    "transactionId": "TRN-1678886400001",
    "receivedAmount": 350.00,
    "changeAmount": 120.00, // Recalculated
    "paymentType": "Card",
    "note": "Purchase of multiple medical supplies and a lab test",
    "totalAmountAfterEverything": 230.00, // Recalculated
    "clinicId": 1,
    "transactionDate": "2025-10-09T10:05:00.000Z",
    "createdAt": "2025-10-09T10:05:00.000Z",
    "updatedAt": "2025-10-09T10:25:00.000Z", // Updated timestamp
    "serviceType": null,
    "serviceId": null,
    "serviceName": null,
    "unitPrice": null,
    "quantity": null,
    "totalAmountBeforeDiscountVat": 200.00, // Recalculated
    "vatPercent": 15,
    "vatAmount": 28.50, // Recalculated
    "discountPercentage": 5,
    "discountAmount": 10.00, // Recalculated
    "items": [
      // ... remaining items (Product B and Blood Test from 4.2, potentially updated from 8.3)
    ]
  }
}
```

## 9. Testing Delete Transaction Endpoint (`DELETE /api/bill/transactions/:id`)

**Purpose:** Verify that deleting a transaction also cascades and deletes all its associated `transaction_items`.

- **URL:** `/api/bill/transactions/{id}` (Use an ID from a created transaction)
- **Method:** `DELETE`
- **Headers:**
    ```
    Authorization: Bearer <your_auth_token>
    ```

**Expected Response (Example):**
```json
{
  "success": true,
  "message": "Transaction deleted successfully."
}
```

**Verification Steps:**
1.  After receiving a successful response, attempt to retrieve the deleted transaction using `GET /api/bill/transactions/{id}`. It should return a "Transaction not found" error.
2.  (If direct database access is available) Verify that no records exist in the `transaction_items` table with the `transactionId` of the deleted transaction.
