/**
 * Authentication API
 * Handles user authentication, registration, and session management
 * Easy to integrate with backend auth endpoints
 */

import { post, get } from './client'
import { setAuthToken, getAuthToken, removeAuthToken } from './client'
import { API_ENDPOINTS } from './config'

/**
 * User login
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<object>} Response with user data and token
 */
export async function login(email, password) {
  try {
    const response = await post(API_ENDPOINTS.AUTH.LOGIN, {
      email,
      password
    })
    
    // Store token for future requests
    if (response.token) {
      setAuthToken(response.token)
    }
    
    return {
      success: true,
      user: response.user,
      token: response.token,
      message: 'Login successful!'
    }
    
  } catch (error) {
    return {
      success: false,
      message: error.message || 'Login failed. Please check your credentials.',
      error: error
    }
  }
}

/**
 * User registration
 * @param {object} userData - User registration data
 * @param {string} userData.name - Full name
 * @param {string} userData.email - Email address
 * @param {string} userData.password - Password
 * @param {string} userData.company - Company name (optional)
 * @returns {Promise<object>} Response with user data and token
 */
export async function register(userData) {
  try {
    const response = await post(API_ENDPOINTS.AUTH.REGISTER, {
      name: userData.name,
      email: userData.email,
      password: userData.password,
      company: userData.company || ''
    })
    
    // Store token for future requests
    if (response.token) {
      setAuthToken(response.token)
    }
    
    return {
      success: true,
      user: response.user,
      token: response.token,
      message: 'Registration successful!'
    }
    
  } catch (error) {
    return {
      success: false,
      message: error.message || 'Registration failed. Please try again.',
      error: error
    }
  }
}

/**
 * User logout
 * @returns {Promise<object>} Response with logout status
 */
export async function logout() {
  try {
    await post(API_ENDPOINTS.AUTH.LOGOUT, {})
    
    // Remove token from storage
    removeAuthToken()
    
    return {
      success: true,
      message: 'Logout successful!'
    }
    
  } catch (error) {
    // Even if API call fails, remove token locally
    removeAuthToken()
    
    return {
      success: true,
      message: 'Logged out successfully'
    }
  }
}

/**
 * Refresh authentication token
 * @returns {Promise<object>} Response with new token
 */
export async function refreshToken() {
  try {
    const currentToken = getAuthToken()
    if (!currentToken) {
      throw new Error('No token found')
    }
    
    const response = await post(API_ENDPOINTS.AUTH.REFRESH_TOKEN, {
      token: currentToken
    })
    
    // Update stored token
    if (response.token) {
      setAuthToken(response.token)
    }
    
    return {
      success: true,
      token: response.token
    }
    
  } catch (error) {
    // Remove invalid token
    removeAuthToken()
    
    return {
      success: false,
      message: 'Session expired. Please login again.',
      error: error
    }
  }
}

/**
 * Request password reset
 * @param {string} email - User email
 * @returns {Promise<object>} Response with reset status
 */
export async function forgotPassword(email) {
  try {
    const response = await post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, {
      email
    })
    
    return {
      success: true,
      message: response.message || 'Password reset email sent!'
    }
    
  } catch (error) {
    return {
      success: false,
      message: error.message || 'Failed to send reset email.',
      error: error
    }
  }
}

/**
 * Reset password with token
 * @param {string} token - Reset token from email
 * @param {string} newPassword - New password
 * @returns {Promise<object>} Response with reset status
 */
export async function resetPassword(token, newPassword) {
  try {
    const response = await post(API_ENDPOINTS.AUTH.RESET_PASSWORD, {
      token,
      new_password: newPassword
    })
    
    return {
      success: true,
      message: response.message || 'Password reset successful!'
    }
    
  } catch (error) {
    return {
      success: false,
      message: error.message || 'Failed to reset password.',
      error: error
    }
  }
}

/**
 * Check if user is authenticated
 * @returns {boolean} Authentication status
 */
export function isAuthenticated() {
  return !!getAuthToken()
}

/**
 * Get current user from token
 * @returns {object|null} User data or null
 */
export function getCurrentUser() {
  const token = getAuthToken()
  if (!token) return null
  
  try {
    // Decode JWT token (simplified - use proper JWT library in production)
    const base64Url = token.split('.')[1]
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
    }).join(''))
    
    return JSON.parse(jsonPayload)
    
  } catch (error) {
    return null
  }
}
