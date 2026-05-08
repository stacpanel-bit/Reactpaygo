/**
 * API Client
 * Base HTTP client for all API calls
 * Handles authentication, errors, and common configurations
 */

import { API_BASE_URL, DEFAULT_CONFIG, ERROR_MESSAGES } from './config'

/**
 * Generic API request handler
 * @param {string} endpoint - API endpoint path
 * @param {object} options - Fetch options (method, headers, body)
 * @returns {Promise<object>} Response data
 */
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`
  
  // Merge default config with provided options
  const config = {
    ...DEFAULT_CONFIG,
    ...options,
    headers: {
      ...DEFAULT_CONFIG.headers,
      ...options.headers
    }
  }

  try {
    const response = await fetch(url, config)
    
    // Handle non-OK responses
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.message || ERROR_MESSAGES[response.status] || ERROR_MESSAGES.UNKNOWN)
    }

    // Return JSON response
    return await response.json()
    
  } catch (error) {
    // Handle network errors
    if (error.name === 'TypeError' && error.message === 'Failed to fetch') {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR)
    }
    
    // Re-throw custom errors
    throw error
  }
}

/**
 * GET request
 * @param {string} endpoint - API endpoint
 * @param {object} options - Additional options
 * @param {boolean} options.skipCache - Skip cache for this request
 */
export async function get(endpoint, options = {}) {
  return apiRequest(endpoint, {
    method: 'GET',
    ...options
  })
}

/**
 * Clear cache for specific endpoint or all cache
 * @param {string} endpoint - Optional endpoint to clear
 */
export function clearCache(endpoint) {
  if (endpoint) {
    // Clear all cache entries matching the endpoint
    for (const key of cache.keys()) {
      if (key.startsWith(endpoint)) {
        cache.delete(key)
      }
    }
  } else {
    // Clear all cache
    cache.clear()
  }
}

/**
 * POST request
 * @param {string} endpoint - API endpoint
 * @param {object} data - Request body data
 * @param {object} options - Additional options
 */
export async function post(endpoint, data, options = {}) {
  return apiRequest(endpoint, {
    method: 'POST',
    body: JSON.stringify(data),
    ...options
  })
}

/**
 * PUT request
 * @param {string} endpoint - API endpoint
 * @param {object} data - Request body data
 * @param {object} options - Additional options
 */
export async function put(endpoint, data, options = {}) {
  return apiRequest(endpoint, {
    method: 'PUT',
    body: JSON.stringify(data),
    ...options
  })
}

/**
 * DELETE request
 * @param {string} endpoint - API endpoint
 * @param {object} options - Additional options
 */
export async function del(endpoint, options = {}) {
  return apiRequest(endpoint, {
    method: 'DELETE',
    ...options
  })
}

/**
 * Set authentication token
 * @param {string} token - JWT token
 */
export function setAuthToken(token) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('authToken', token)
  }
}

/**
 * Get authentication token
 * @returns {string|null} JWT token
 */
export function getAuthToken() {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('authToken')
  }
  return null
}

/**
 * Remove authentication token
 */
export function removeAuthToken() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('authToken')
  }
}

/**
 * Get headers with authentication
 * @returns {object} Headers object with auth token
 */
export function getAuthHeaders() {
  const token = getAuthToken()
  const headers = {}
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }
  
  return headers
}
