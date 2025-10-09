# Billing Module Frontend Developer Changes Guide

This document outlines the key changes made to the Billing Module API, specifically focusing on what frontend developers need to know to adapt their applications. The primary enhancements involve supporting multi-item transactions and expanding patient data retrieval.

## Table of Contents
1.  [Introduction](#1-introduction)
2.  [Patient Data Endpoint Changes (`GET /api/bill/patients/:clinicId`)](#2-patient-data-endpoint-changes-get-apibillpatientsclinicid)
3.  [Create Transaction Endpoint Changes (`POST /api/bill/transactions`)](#3-create-transaction-endpoint-changes-post-apibilltransactions)
4.  [Retrieve Transaction Endpoints Changes (`GET /api/bill/transactions/:id` and `GET /api/bill/transactions/clinic/:clinicId`)](#4-retrieve-transaction-endpoints-changes-get-apibilltransactionsid-and-get-apibilltransactionsclinicclinicid)
5.  [Update Transaction Endpoint Changes (`PUT /api/bill/transactions/:id`)](#5-update-transaction-endpoint-changes-put-apibilltransactionsid)
6.  [Get Transaction Summary by Clinic ID Endpoint Changes (`GET /api/bill/transactions/summary/:clinicId`)](#6-get-transaction-summary-by-clinic-id-endpoint-changes-get-apibilltransactionssummaryclinicid)
7.  [Delete Transaction Endpoint Changes (`DELETE /api/bill/transactions/:id`)](#7-delete-transaction-endpoint-changes-delete-apibilltransactionsid)

---

## 1. Introduction
This guide highlights the recent API changes in the Billing Module. The main updates are:
*   **Multi-Item Transactions:** The `Create Transaction` and `Update Transaction` endpoints now support handling multiple service items within a single transaction, with **VAT and discount applied at the transaction level**.
*   **Expanded Patient Data:** The `GET /api/bill/patients/:clinicId` endpoint now returns additional patient demographic information.

Frontend applications will need to adjust how they construct requests for creating and updating transactions, and how they consume responses from transaction retrieval endpoints.

## 2. Patient Data Endpoint Changes (`GET /api/bill/patients/:clinicId`)

**What Changed:** The response for retrieving patient names and emails now includes `age`, `gender`, and `bloodGroup` fields for each patient.

**Impact on Frontend:**
*   Existing calls to this endpoint will automatically receive the new fields.
*   Frontend can now utilize these additional patient details for display or further processing.
*   No changes are required for the request structure.

**Example Response:**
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

## 3. Create Transaction Endpoint Changes (`POST /api/bill/transactions`)

**What Changed:** This endpoint now supports two distinct ways to create a transaction:
1.  **Single-Item Transaction:** (Backward Compatible) Create a transaction with a single service item, using the original request body structure.
2.  **Multi-Item Transaction:** Create a transaction with multiple service items by providing an `items` array in the request body.

**Impact on Frontend:**
*   **Existing Implementations:** If your frontend currently creates single-item transactions using the old structure, it will continue to work as before.
*   **New Implementations/Multi-Item Support:** To create transactions with multiple items, you must use the new `items` array structure.
*   **Validation:** The API enforces that you *either* provide the single-item fields (`serviceType`, `serviceId`, `quantity`) *or* the `items` array, but not both.

**Request Body (Option 1: Single-Item Transaction - Backward Compatible):**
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

**Request Body (Option 2: Multi-Item Transaction):**
```json
{
  "patientId": 2,
  "receivedAmount": 350.00,
  "paymentType": "Card",
  "clinicId": 1,
  "note": "Purchase of multiple medical supplies and a lab test",
  "vatPercent": 13,       // Transaction-level VAT
  "discountPercentage": 10, // Transaction-level Discount
  "items": [
    {
      "serviceType": "PRODUCT",
      "serviceId": 2, 
      "quantity": 3
    },
    {
      "serviceType": "LAB_TEST",
      "serviceId": 1, 
      "quantity": 1
    },
    {
      "serviceType": "PROCEDURE",
      "serviceId": 2, 
      "quantity": 1
    }
  ]
}
```

**Response Structure:**
*   For **single-item transactions**, the response will be similar to before, with `serviceType`, `serviceId`, etc., populated directly in the main transaction object, and the `items` array will be empty or null.
*   For **multi-item transactions**, the `serviceType`, `serviceId`, `serviceName`, `unitPrice`, `quantity`, `totalAmountBeforeDiscountVat`, `vatPercent`, `vatAmount`, `discountPercentage`, `discountAmount` fields in the main transaction object will be `null`. The details of each service item will be found in the `items` array.

**Example Response (Multi-Item Transaction):**
```json
{
  "success": true,
  "message": "Transaction created successfully.",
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
      }
    ]
  }
}
```
## 4. Retrieve Transaction Endpoints Changes (`GET /api/bill/transactions/:id` and `GET /api/bill/transactions/clinic/:clinicId`)

**What Changed:** The responses from these endpoints will now include an `items` array within each transaction object. This array will contain the details of all service items associated with that transaction.

**Impact on Frontend:**
*   Frontend applications should now expect and process the `items` array when displaying transaction details.
*   For transactions created as single-item transactions (using the old structure), the `items` array will be empty or null, and the single-item details (`serviceType`, `serviceId`, etc.) will be populated directly in the main transaction object.
*   For multi-item transactions, the single-item fields in the main transaction object will be `null`, and all item details will be within the `items` array.

**Example Response (for a multi-item transaction):**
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
}
```

## 5. Update Transaction Endpoint Changes (`PUT /api/bill/transactions/:id`)

**What Changed:** This endpoint now allows for comprehensive management of transaction details and its associated service items.

**Impact on Frontend:**
*   **Updating Main Transaction Fields:** You can still update fields like `patientId`, `receivedAmount`, `paymentType`, `note`, etc., by sending them directly in the request body.
*   **Managing Service Items:** To modify the service items within a transaction, you will send an `items` object in the request body. This object can contain three arrays:
    *   `create`: An array of new service items to add to the transaction.
    *   `update`: An array of objects, each specifying an `id` of an existing item and `data` (partial item details) to update.
    *   `delete`: An array of `id`s of service items to remove from the transaction.
*   **Recalculations:** The backend will automatically recalculate `totalAmountBeforeDiscountVat`, `vatAmount`, `discountAmount`, `totalAmountAfterEverything`, and `changeAmount` based on any item modifications.

**Request Body (Example: Update main transaction details and manage items):**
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
        "id": 1, 
        "data": {
          "quantity": 2
        }
      }
    ],
    "delete": [2] 
  }
}
```

**Response Structure:**
*   The response will include the updated main transaction details and the current list of `items` after all modifications.

**Example Response:**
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
        "quantity": 2, 
        "totalAmount": 200.00 
      },
      {
        "id": 3, 
        "transactionId": 1,
        "serviceType": "PRODUCT",
        "serviceId": 206,
        "serviceName": "Dental Floss",
        "unitPrice": 20.00,
        "quantity": 1,
        "totalAmount": 20.00 
      }
    ]
  }
}
```

## 6. Get Transaction Summary by Clinic ID Endpoint Changes (`GET /api/bill/transactions/summary/:clinicId`)

**What Changed:** The `serviceType` field in the summary response will now provide a comma-separated list of service names if a transaction contains multiple items. For single-item transactions, it will continue to show the single service type/name.

**Impact on Frontend:**
*   Frontend applications displaying transaction summaries should be prepared to handle `serviceType` as a potentially longer string containing multiple service names.

**Example Response:**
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

## 7. Delete Transaction Endpoint Changes (`DELETE /api/bill/transactions/:id`)

**What Changed:** Deleting a main transaction record will now automatically cascade and delete all associated `transaction_items` from the `transaction_items` table.

**Impact on Frontend:**
*   No changes are required for the request structure.
*   Frontend applications can be assured that when a transaction is deleted, all its line items are also removed from the system.

**Example Response:**
```json
{
  "success": true,
  "message": "Transaction deleted successfully."
}
```
