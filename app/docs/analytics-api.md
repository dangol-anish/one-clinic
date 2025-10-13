# Analytics API

## Get Orders Frequency

This endpoint provides the frequency of orders for lab tests, procedures, and products over the months for a specific clinic.

*   **URL:** `/api/analytics/orders-frequency/:clinicId`
*   **Method:** `GET`
*   **Auth required:** Yes

### URL Parameters

*   `clinicId` (required): The ID of the clinic.

### Headers

*   `Authorization`: `Bearer <your_auth_token>`

### Example Request

```bash
curl -X GET http://localhost:3000/api/analytics/orders-frequency/1 \
-H "Authorization: Bearer <your_auth_token>"
```

### Example Success Response

```json
{
  "data": {
    "data": {
      "labTests": [
        {
          "month": "2025-10",
          "count": 5
        }
      ],
      "procedures": [
        {
          "month": "2025-10",
          "count": 2
        }
      ],
      "products": [
        {
          "month": "2025-10",
          "count": 12
        }
      ]
    },
    "message": "SUCCESS"
  }
}
```

### Error Response

If an error occurs, the response will have a non-200 status code and a body like this:

```json
{
  "success": false,
  "message": "Internal Server Error"
}
```
