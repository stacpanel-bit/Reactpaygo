# ReactPayGo Frontend API Documentation

## Overview

This document explains how the frontend APIs work in ReactPayGo and how to use them throughout the website. The API layer is designed to be easily integrated with a backend when ready.

## Table of Contents

- [Architecture](#architecture)
- [Configuration](#configuration)
- [API Services](#api-services)
- [Custom Hooks](#custom-hooks)
- [Usage Examples](#usage-examples)
- [Integration Guide](#integration-guide)

---

## Architecture

The API layer follows a clean, modular architecture:

```
lib/
├── api/
│   ├── config.js          # API configuration and endpoints
│   ├── client.js          # Base HTTP client
│   ├── contact.js         # Contact form API
│   ├── auth.js            # Authentication API
│   ├── payments.js        # Payment processing API
│   ├── analytics.js       # Analytics API
│   ├── index.js           # Central export point
│   └── README.md          # This documentation
└── hooks/
    └── useApi.js          # Custom React hooks
```

---

## Configuration

### API Base URL

The API base URL is configured in `config.js`:

```javascript
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'
```

**To integrate with backend:**
1. Set environment variable: `NEXT_PUBLIC_API_URL=https://your-backend-api.com/api`
2. Or update the default value in `config.js`

### API Endpoints

All endpoints are organized by feature in `config.js`:

```javascript
export const API_ENDPOINTS = {
  CONTACT: {
    SUBMIT: '/contact/submit',
    GET_INQUIRIES: '/contact/inquiries'
  },
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    // ... more endpoints
  }
  // ... other features
}
```

---

## API Services

### 1. Contact Form API (`contact.js`)

**Purpose:** Handle contact form submissions and inquiries

**Available Functions:**

#### `submitContactForm(formData)`
Submit contact form data to backend.

**Parameters:**
- `formData.name` - User's name
- `formData.email` - User's email
- `formData.company` - Company name (optional)
- `formData.subject` - Message subject
- `formData.message` - Message content

**Returns:**
```javascript
{
  success: true/false,
  message: 'Message sent successfully!',
  data: { /* response data */ }
}
```

#### `getContactInquiries(params)`
Get all contact inquiries (admin only).

**Parameters:**
- `params.page` - Page number
- `params.limit` - Items per page

#### `validateContactForm(formData)`
Validate contact form data before submission.

**Returns:**
```javascript
{
  isValid: true/false,
  errors: { name: 'Error message', ... }
}
```

---

### 2. Authentication API (`auth.js`)

**Purpose:** Handle user authentication and session management

**Available Functions:**

#### `login(email, password)`
Authenticate user with credentials.

**Parameters:**
- `email` - User email
- `password` - User password

**Returns:**
```javascript
{
  success: true,
  user: { /* user data */ },
  token: 'jwt_token_here',
  message: 'Login successful!'
}
```

#### `register(userData)`
Register new user account.

**Parameters:**
- `userData.name` - Full name
- `userData.email` - Email address
- `userData.password` - Password
- `userData.company` - Company name (optional)

#### `logout()`
Logout user and clear session.

#### `refreshToken()`
Refresh expired authentication token.

#### `forgotPassword(email)`
Request password reset email.

#### `resetPassword(token, newPassword)`
Reset password with token from email.

#### `isAuthenticated()`
Check if user is currently authenticated.

#### `getCurrentUser()`
Get current user data from stored token.

---

### 3. Payment Processing API (`payments.js`)

**Purpose:** Handle payment transactions, refunds, and history

**Available Functions:**

#### `processPayment(paymentData)`
Process a new payment transaction.

**Parameters:**
- `paymentData.amount` - Payment amount
- `paymentData.currency` - Currency code (e.g., 'MWK', 'USD')
- `paymentData.description` - Payment description
- `paymentData.customer.email` - Customer email
- `paymentData.customer.name` - Customer name
- `paymentData.metadata` - Additional metadata (optional)

**Returns:**
```javascript
{
  success: true,
  paymentId: 'payment_id_here',
  status: 'pending',
  paymentUrl: 'https://payment-gateway.com/pay/...',
  message: 'Payment initiated successfully!'
}
```

#### `getTransactions(params)`
Get all transactions for a user.

**Parameters:**
- `params.page` - Page number
- `params.limit` - Items per page
- `params.status` - Filter by status (optional)
- `params.startDate` - Filter by start date (optional)
- `params.endDate` - Filter by end date (optional)

#### `getTransaction(transactionId)`
Get details of a specific transaction.

#### `refundPayment(transactionId, amount, reason)`
Request a refund for a transaction.

#### `validatePaymentData(paymentData)`
Validate payment data before processing.

---

### 4. Analytics API (`analytics.js`)

**Purpose:** Handle dashboard analytics and metrics

**Available Functions:**

#### `getDashboardAnalytics(params)`
Get dashboard overview metrics.

**Parameters:**
- `params.startDate` - Start date for analytics period
- `params.endDate` - End date for analytics period

**Returns:**
```javascript
{
  success: true,
  data: { /* analytics data */ },
  metrics: {
    totalRevenue: 1000000,
    totalTransactions: 500,
    activeUsers: 250,
    conversionRate: 0.15
  },
  trends: [ /* trend data */ ]
}
```

#### `getTransactionAnalytics(params)`
Get transaction analytics and breakdown.

#### `getRevenueAnalytics(params)`
Get revenue analytics by period and source.

#### `getUserAnalytics(params)`
Get user analytics and growth metrics.

---

## Custom Hooks

### `useApi()`
Generic hook for API state management.

**Usage:**
```javascript
import { useApi } from '@/lib/api'

const { loading, error, data, execute, reset } = useApi()

// Execute API call
const response = await execute(apiFunction, ...args)
```

**Returns:**
- `loading` - Boolean loading state
- `error` - Error message or null
- `data` - Response data
- `execute()` - Function to execute API call
- `reset()` - Function to reset state

---

### `useFormSubmit()`
Hook for form submissions with loading states.

**Usage:**
```javascript
import { useFormSubmit } from '@/lib/api'

const { loading, error, success, submit, reset } = useFormSubmit()

// Submit form
const response = await submit(submitFunction, formData)
```

**Returns:**
- `loading` - Boolean loading state
- `error` - Error message or null
- `success` - Boolean success state
- `submit()` - Function to submit form
- `reset()` - Function to reset state

---

### `useFetch()`
Hook for data fetching with automatic state management.

**Usage:**
```javascript
import { useFetch } from '@/lib/api'

const { loading, error, data, fetch, reset } = useFetch()

// Fetch data
const response = await fetch(fetchFunction, ...args)
```

**Returns:**
- `loading` - Boolean loading state
- `error` - Error message or null
- `data` - Fetched data
- `fetch()` - Function to fetch data
- `reset()` - Function to reset state

---

## Usage Examples

### Example 1: Contact Form Submission

```javascript
import { submitContactForm, validateContactForm, useFormSubmit } from '@/lib/api'

export default function ContactForm() {
  const { loading, error, success, submit, reset } = useFormSubmit()
  
  const handleSubmit = async (formData) => {
    // Validate form
    const validation = validateContactForm(formData)
    if (!validation.isValid) {
      // Show validation errors
      return
    }
    
    // Submit form
    const response = await submit(submitContactForm, formData)
    
    if (response.success) {
      // Show success message
      // Reset form
      reset()
    }
  }
  
  return (
    // Form JSX
  )
}
```

---

### Example 2: User Login

```javascript
import { login, useApi } from '@/lib/api'

export default function LoginForm() {
  const { loading, error, execute } = useApi()
  
  const handleLogin = async (email, password) => {
    const response = await execute(login, email, password)
    
    if (response.success) {
      // Redirect to dashboard
      // Store user data
    }
  }
  
  return (
    // Login form JSX
  )
}
```

---

### Example 3: Payment Processing

```javascript
import { processPayment, validatePaymentData, useFormSubmit } from '@/lib/api'

export default function PaymentForm() {
  const { loading, error, success, submit } = useFormSubmit()
  
  const handlePayment = async (paymentData) => {
    // Validate payment data
    const validation = validatePaymentData(paymentData)
    if (!validation.isValid) {
      // Show validation errors
      return
    }
    
    // Process payment
    const response = await submit(processPayment, paymentData)
    
    if (response.success && response.paymentUrl) {
      // Redirect to payment gateway
      window.location.href = response.paymentUrl
    }
  }
  
  return (
    // Payment form JSX
  )
}
```

---

### Example 4: Fetching Transactions

```javascript
import { getTransactions, useFetch } from '@/lib/api'

export default function TransactionHistory() {
  const { loading, error, data, fetch } = useFetch()
  
  useEffect(() => {
    // Fetch transactions on component mount
    fetch(getTransactions, { page: 1, limit: 10 })
  }, [])
  
  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>
  
  return (
    <div>
      {data?.transactions?.map(transaction => (
        <div key={transaction.id}>
          {/* Transaction details */}
        </div>
      ))}
    </div>
  )
}
```

---

### Example 5: Dashboard Analytics

```javascript
import { getDashboardAnalytics, useFetch } from '@/lib/api'

export default function Dashboard() {
  const { loading, error, data, fetch } = useFetch()
  
  useEffect(() => {
    // Fetch analytics on component mount
    const params = {
      startDate: '2024-01-01',
      endDate: '2024-12-31'
    }
    fetch(getDashboardAnalytics, params)
  }, [])
  
  if (loading) return <div>Loading analytics...</div>
  
  return (
    <div>
      <h1>Total Revenue: {data?.metrics?.totalRevenue}</h1>
      <h2>Total Transactions: {data?.metrics?.totalTransactions}</h2>
      {/* More metrics */}
    </div>
  )
}
```

---

## Integration Guide

### Step 1: Configure API Base URL

Update the API base URL in `lib/api/config.js` or set environment variable:

```bash
# .env.local
NEXT_PUBLIC_API_URL=https://your-backend-api.com/api
```

### Step 2: Import Required APIs

```javascript
import { 
  submitContactForm, 
  login, 
  register,
  processPayment,
  getDashboardAnalytics 
} from '@/lib/api'
```

### Step 3: Use Custom Hooks for State Management

```javascript
import { useFormSubmit, useFetch, useApi } from '@/lib/api'
```

### Step 4: Implement in Components

Use the APIs in your components following the examples above.

### Step 5: Handle Authentication

For protected routes, use the authentication functions:

```javascript
import { isAuthenticated, getCurrentUser } from '@/lib/api'

// Check if user is authenticated
if (!isAuthenticated()) {
  // Redirect to login
}

// Get current user
const user = getCurrentUser()
```

---

## Error Handling

All API functions return consistent error responses:

```javascript
{
  success: false,
  message: 'Error message here',
  error: Error object
}
```

Custom hooks automatically handle loading states and errors:

```javascript
const { loading, error, data, execute } = useApi()

if (loading) return <div>Loading...</div>
if (error) return <div>Error: {error}</div>
```

---

## Authentication Flow

### Login Flow:
1. User enters credentials
2. Call `login(email, password)`
3. Store returned token (automatic)
4. Use token for subsequent API calls (automatic)

### Protected API Calls:
Authentication token is automatically included in headers when using `getAuthHeaders()`:

```javascript
import { getAuthHeaders } from '@/lib/api'

const headers = {
  ...getAuthHeaders(),
  'Content-Type': 'application/json'
}
```

---

## Best Practices

1. **Always validate data** before API calls using validation functions
2. **Use custom hooks** for consistent state management
3. **Handle loading states** to improve user experience
4. **Display error messages** to users when API calls fail
5. **Reset form states** after successful submissions
6. **Use environment variables** for API configuration
7. **Implement proper error boundaries** for API failures

---

## Backend Integration

When backend is ready:

1. Update `API_BASE_URL` in `config.js`
2. Ensure backend endpoints match the defined structure
3. Test each API endpoint with backend
4. Update error messages if needed
5. Add any additional endpoints to `config.js`

---

## File Structure Summary

```
lib/
├── api/
│   ├── config.js          # API configuration (update for backend)
│   ├── client.js          # HTTP client (no changes needed)
│   ├── contact.js         # Contact API (no changes needed)
│   ├── auth.js            # Auth API (no changes needed)
│   ├── payments.js        # Payments API (no changes needed)
│   ├── analytics.js       # Analytics API (no changes needed)
│   ├── index.js           # Export point (no changes needed)
│   └── README.md          # This documentation
└── hooks/
    └── useApi.js          # Custom hooks (no changes needed)
```

---

## Support

For questions or issues with the API layer, refer to the inline comments in each file or contact the development team.

---

## Version History

- **v1.0.0** - Initial implementation with all core APIs and hooks
