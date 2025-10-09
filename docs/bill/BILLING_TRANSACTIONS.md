# Billing Transactions Requirements

This document outlines the requirements for recording and managing billing transactions within the `bill` module.

## Core Transaction Details

Each transaction record must capture the following essential information:

1.  **Patient ID:** The unique identifier of the patient involved in the transaction.
2.  **Service Type:** The type of service purchased. This should clearly indicate whether the service was a `PROCEDURE`, `PRODUCT`, or `LAB_TEST`.
3.  **Service ID:** The unique identifier of the specific service (e.g., `procedure.id`, `product.id`, `labTest.id`) that was purchased.
4.  **Service Name:** The name of the service (e.g., `procedureName`, `productName`, `testName`) at the time of the transaction.
5.  **Unit Price at Time of Transaction:** The price of the individual service item or product unit at the exact moment the transaction occurred. This is crucial for historical accuracy.
6.  **Quantity:** The number of units of the service or product purchased by the patient.
7.  **Total Amount (Before Discounts & VAT):** The calculated total cost based on `Unit Price` multiplied by `Quantity`, before any discounts or VAT are applied.
8.  **Transaction ID:** A unique identifier generated for each billing transaction.
9.  **Received Amount:** The actual amount of money received from the patient for this transaction.
10. **Change Amount:** The amount of change given back to the patient (`Received Amount - Total Amount After Everything`).
11. **Payment Type:** The method used by the patient for payment (e.g., `Cash`, `Card`, `Online Transfer`, `Insurance`).
12. **Note about the Purchase:** An optional field for any additional remarks, comments, or specific details related to the transaction.
13. **VAT Percent:** The Value Added Tax percentage that was applicable and applied to this transaction.
14. **VAT Amount:** The calculated amount of VAT based on the `VAT Percent` and the relevant subtotal.
15. **Discount Percentage:** The percentage of discount applied to the transaction.
16. **Discount Amount:** The calculated amount of discount based on the `Discount Percentage`.
17. **Total Amount (After Everything):** The final, net amount payable by the patient after all discounts and VAT have been applied.
18. **Clinic ID:** The unique identifier of the clinic where the transaction occurred.
19. **Transaction Date:** The timestamp when the transaction was recorded.

## Relationships

*   **Patient:** Each transaction must be linked to a `Patient` via `Patient ID`.
*   **Service:** Each transaction must be linked to a specific `Service` (Procedure, Product, or Lab Test) via `Service ID` and `Service Type`.
*   **Clinic:** Each transaction must be linked to a `Clinic` via `Clinic ID`.

## Data Integrity

*   All monetary values (`Unit Price`, `Total Amount`, `Received Amount`, `Change Amount`, `VAT Amount`, `Discount Amount`, `Total Amount After Everything`) should be stored with appropriate precision (e.g., two decimal places).
*   `Transaction ID` must be unique.
*   `Service Type` should be constrained to predefined values (e.g., `PROCEDURE`, `PRODUCT`, `LAB_TEST`).

This detailed breakdown ensures that all necessary information for comprehensive billing and financial reporting is captured for each transaction.