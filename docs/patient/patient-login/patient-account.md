Endpoint Documentation for Frontend Developers

Endpoint: GET /patients/:id/account

Purpose: Retrieves basic account details for an authenticated
patient.

Authorization:

- This endpoint requires authentication.
- A valid JWT token must be included in the Authorization header
  as Bearer <token>.
- Only users with the patient role are authorized to access this
  endpoint.

Request:

- Method: GET
- URL Parameters:
  - :id (required): The unique identifier of the patient whose
    account details are being requested. This ID should
    correspond to the authenticated patient's ID.
- Headers:
  - Authorization: Bearer <your_patient_jwt_token>

Response (Success - HTTP 200 OK):

If the request is successful and the patient is found, the
backend will respond with:

    1 {
    2   "success": true,
    3   "data": {
    4     "fullName": "John Doe",
    5     "age": 30,
    6     "gender": "male",
    7     "bloodGroup": "A+",
    8     "mobileNumber": "1234567890"
    9   }

10 }

Explanation of `data` fields:

- fullName: string - The full name of the patient.
- age: number - The age of the patient.
- gender: string - The gender of the patient (e.g., "male",
  "female", "other").
- bloodGroup: string - The blood group of the patient (e.g., "A+,
  "O-").
- mobileNumber: string - The mobile number of the patient.

Response (Error):

1.  Unauthorized (HTTP 401 Unauthorized):
    - Occurs if no token is provided, the token is invalid,
      expired, or the host/userAgent in the token does not match
      the request.

1 {
2 "success": false,
3 "message": "Unauthorized"
4 }

2.  Patient Not Found (HTTP 400 Bad Request): \* Occurs if the id provided in the URL path does not
    correspond to an existing patient, or if the authenticated
    patient tries to access another patient's account.
    1 {
    2 "success": false,
    3 "message": "Patient not found"
    4 }

3.  Internal Server Error (HTTP 500 Internal Server Error): \* An unexpected error occurred on the server.
    1 {
    2 "success": false,
    3 "message": "Internal Server Error"
    4 }
