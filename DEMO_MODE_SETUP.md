# Demo Mode Setup

## Overview
This project has been configured for demo purposes without requiring a backend server. All authentication and validation have been bypassed to allow seamless demonstration to clients.

## Changes Made

### 1. **Register Page** (`src/app/(auth)/register/page.jsx`)
- ✅ Removed backend API calls
- ✅ Accepts any input as valid (basic client-side validation still works)
- ✅ Creates a demo user with the entered information
- ✅ Navigates directly to `/chat` after registration
- ✅ Saves demo token and user data to localStorage

### 2. **Login Page** (`src/app/(auth)/login/page.jsx`)
- ✅ Removed backend API calls
- ✅ Accepts any email/password combination
- ✅ Creates a demo user session
- ✅ Navigates directly to `/chat` after login
- ✅ Saves demo token and user data to localStorage

### 3. **Middleware** (`middleware.ts`)
- ✅ Disabled server-side route protection
- ✅ Allows all routes to be accessible
- ✅ Auth checking now happens on the client side

### 4. **Pages Layout** (`src/app/(pages)/layout.jsx`)
- ✅ Added client-side authentication check
- ✅ Redirects to `/login` if user is not authenticated
- ✅ Checks localStorage for demo token

### 5. **Auth Layout** (`src/app/(auth)/layout.jsx`)
- ✅ Added client-side authentication check
- ✅ Redirects to `/chat` if user is already authenticated
- ✅ Prevents logged-in users from accessing login/register pages

## How It Works

### Registration Flow:
1. User enters any data in the registration form
2. Client-side validation ensures fields are filled correctly
3. On submit, a demo user is created with a unique token
4. User is immediately redirected to `/chat`

### Login Flow:
1. User enters any email and password
2. On submit, a demo session is created
3. User is immediately redirected to `/chat`

### Route Protection:
- **Protected Routes** (chat, wallet, settings, etc.): Require authentication
  - If not authenticated → Redirect to `/login`
- **Auth Routes** (login, register): Only for unauthenticated users
  - If already authenticated → Redirect to `/chat`

## Demo User Data Structure
```javascript
{
  id: <timestamp>,
  name: "User's Full Name",
  email: "user@example.com",
  phone: "0555555555",
  role: "customer",
  isAccountVerified: true,
  profileComplete: true
}
```

## Testing the Demo

### To test registration:
1. Navigate to `/register`
2. Fill in any data (must pass basic validation)
3. Submit the form
4. You'll be redirected to `/chat` immediately

### To test login:
1. Navigate to `/login`
2. Enter any email and password
3. Submit the form
4. You'll be redirected to `/chat` immediately

### To test route protection:
1. Clear localStorage (Application tab in DevTools)
2. Try to access `/chat` directly
3. You'll be redirected to `/login`
4. After logging in, try to access `/login` again
5. You'll be redirected to `/chat`

## Reverting to Production Mode

When the backend is ready, you'll need to:
1. Restore the original API calls in `register/page.jsx` and `login/page.jsx`
2. Restore the middleware logic in `middleware.ts`
3. Update the route protection to use actual backend authentication
4. Remove or comment out the demo mode code

## Notes
- All demo data is stored in localStorage
- Each registration/login creates a unique timestamp-based token
- The OTP page is bypassed in this demo setup
- Form validation (email format, password length, etc.) still works
