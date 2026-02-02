# Forgot Password & Reset Password Implementation

## Overview
This document outlines the implementation of the forgot password and reset password functionality for the Space Vision application.

## API Endpoints

### 1. Forgot Password
**Endpoint:** `/api/auth/forgot-password`

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Success Response:**
```json
{
  "success": true,
  "message": "Password reset link has been sent to your email address."
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "User does not exist with this email address."
}
```

### 2. Reset Password
**Endpoint:** `/api/auth/reset-password`

**Request Body:**
```json
{
  "token": "d4c48ed1c90066e454114a42e6b18d1bd78d84962c493fb3f78903713de2239f",
  "newPassword": "newSecurePassword123"
}
```

**Success Response:**
```json
{
  "success": true,
  "message": "Password has been reset successfully. You can now login with your new password."
}
```

## Implementation Details

### Files Modified

#### 1. `/src/@types/auth.ts`
- Added `ForgotPasswordResponse` type
- Added `ResetPasswordResponse` type

```typescript
export type ForgotPasswordResponse = {
    success: boolean
    message: string
}

export type ResetPasswordResponse = {
    success: boolean
    message: string
}
```

#### 2. `/src/services/AuthService.ts`
- Updated `apiForgotPassword()` to properly type the response
- Updated `apiResetPassword()` to send only `token` and `newPassword` to the API
- Added proper error handling for both functions

```typescript
export async function apiForgotPassword(data: ForgotPassword): Promise<ForgotPasswordResponse>
export async function apiResetPassword(data: ResetPassword): Promise<ResetPasswordResponse>
```

#### 3. `/src/app/(auth-pages)/forgot-password/_components/ForgotPasswordClient.tsx`
- Updated to handle the API response properly
- Shows the success message from the API response
- Improved error handling with proper type checking

#### 4. `/src/app/(auth-pages)/reset-password/_components/ResetPasswordClient.tsx`
- Added token validation before making the API call
- Updated to send only required fields (`token` and `newPassword`) to the API
- Improved error handling with proper type checking

## User Flow

### Forgot Password Flow
1. User navigates to `/forgot-password`
2. User enters their email address
3. System sends a POST request to `/api/auth/forgot-password`
4. If successful, user sees a success notification and a message to check their email
5. User receives an email with a reset password link (e.g., `http://localhost:3000/reset-password?token=...`)

### Reset Password Flow
1. User clicks the reset password link from their email
2. User is redirected to `/reset-password?token=...`
3. User enters their new password and confirms it
4. System sends a POST request to `/api/auth/reset-password` with the token and new password
5. If successful, user sees a success message and can continue to sign in
6. User is redirected to the sign-in page

## Security Considerations

1. **Token Validation**: The reset password page validates that a token is present before allowing the user to submit
2. **Password Confirmation**: The form validates that both password fields match before submission
3. **Error Messages**: Error messages are displayed to the user without exposing sensitive information
4. **Token Expiration**: The backend should implement token expiration (handled on the server side)

## Testing

To test the implementation:

1. **Forgot Password:**
   - Navigate to `/forgot-password`
   - Enter a valid email address
   - Verify the API call is made with correct payload
   - Verify success/error messages are displayed correctly

2. **Reset Password:**
   - Access `/reset-password?token=VALID_TOKEN`
   - Enter and confirm a new password
   - Verify the API call is made with correct payload (token and newPassword only)
   - Verify success message and redirection to sign-in page

## Notes

- The UI components (`ForgotPassword` and `ResetPassword`) were already implemented and only required connection to the API
- The form validation is handled by the existing form components using Zod schema validation
- Error messages from the API are properly displayed to users
- Success notifications use the toast system for better UX
