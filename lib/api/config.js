/**
 * API Configuration
 * Central configuration for all API calls
 * Easy to modify when integrating with backend
 */

// API Base URL - Update this when backend is deployed
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

// API Endpoints - Organized by feature
export const API_ENDPOINTS = {
  // Contact Form Endpoints
  CONTACT: {
    SUBMIT: '/contact/submit',
    GET_INQUIRIES: '/contact/inquiries'
  },
  
  // Authentication Endpoints
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH_TOKEN: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password'
  },
  
  // Payment Processing Endpoints
  PAYMENTS: {
    PROCESS: '/payments/process',
    GET_TRANSACTIONS: '/payments/transactions',
    GET_TRANSACTION: '/transactions/:id',
    REFUND: '/payments/refund',
    WEBHOOK: '/payments/webhook'
  },
  
  // User Management Endpoints
  USERS: {
    PROFILE: '/users/profile',
    UPDATE_PROFILE: '/users/profile',
    DELETE_ACCOUNT: '/users/account'
  },
  
  // Analytics Endpoints
  ANALYTICS: {
    DASHBOARD: '/analytics/dashboard',
    TRANSACTIONS: '/analytics/transactions',
    REVENUE: '/analytics/revenue',
    USERS: '/analytics/users'
  },
  
  // Resources Endpoints
  RESOURCES: {
    BLOG: '/resources/blog',
    WEBINARS: '/resources/webinars',
    CASE_STUDIES: '/resources/case-studies',
    PRESS_RELEASES: '/resources/press-releases'
  }
}

// Default request configuration
export const DEFAULT_CONFIG = {
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000 // 30 seconds
}

// Error messages for better user experience
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  UNAUTHORIZED: 'Unauthorized. Please login.',
  FORBIDDEN: 'Access denied.',
  NOT_FOUND: 'Resource not found.',
  VALIDATION_ERROR: 'Please check your input.',
  TIMEOUT: 'Request timeout. Please try again.',
  UNKNOWN: 'An unexpected error occurred.'
}
