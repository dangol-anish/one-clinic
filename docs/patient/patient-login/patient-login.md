Endpoint: `POST /patients/authenticate`

Purpose: Authenticates a patient using their mobile number and
account PIN.

Request Body:

- mobileNumber: string (required)
- accountPin: string (required)

Possible Responses:

1.  Successful Login (HTTP 200 OK):

1 {
2 "success": true,
3 "data": {
4 "userExists": true,
5 "authenticated": true,
6 "token": "YOUR_AUTH_TOKEN",
7 "patient": { /_ patient data _/ }
8 }
9 }

2.  Invalid Credentials (HTTP 400 Bad Request): \* Occurs if the provided accountPin does not match the
    registered PIN for the mobileNumber.
    1 {
    2 "success": false,
    3 "message": "Invalid Credential"
    4 }

3.  Patient Doesn't Exist (HTTP 400 Bad Request): \* Occurs if no patient is found with the provided
    mobileNumber.
    1 {
    2 "success": false,
    3 "message": "Patient doesn't exist",
    4 "flag": "No User"
    5 }

4.  Validation Error (HTTP 400 Bad Request):
    - Occurs if the request body is missing required fields
      (mobileNumber, accountPin) or if their format is incorrect.

1 {
2 "success": false,
3 "message": "Error details from validation" // e.g.,
"mobileNumber is required"
4 }

5.  Internal Server Error (HTTP 500 Internal Server Error):
    - An unexpected error occurred on the server.

1 {
2 "success": false,
3 "message": "Internal Server Error"
4 }
