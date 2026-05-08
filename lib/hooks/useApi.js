/**
 * useApi Hook
 * Custom hook for managing API calls with loading, error, and data states
 * Easy to use across all components for consistent API handling
 */

import { useState, useCallback } from 'react'

/**
 * Custom hook for API state management
 * @returns {object} API state and handlers
 */
export function useApi() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [data, setData] = useState(null)

  /**
   * Execute API call with automatic state management
   * @param {function} apiFunction - API function to call
   * @param {array} args - Arguments to pass to API function
   * @returns {Promise<object>} Response from API call
   */
  const execute = useCallback(async (apiFunction, ...args) => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await apiFunction(...args)
      setData(response.data || response)
      return response
      
    } catch (err) {
      setError(err.message || 'An error occurred')
      throw err
      
    } finally {
      setLoading(false)
    }
  }, [])

  /**
   * Reset API state
   */
  const reset = useCallback(() => {
    setLoading(false)
    setError(null)
    setData(null)
  }, [])

  return {
    loading,
    error,
    data,
    execute,
    reset
  }
}

/**
 * Hook for handling form submissions with loading states
 * @returns {object} Form submission state and handlers
 */
export function useFormSubmit() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)

  /**
   * Submit form data
   * @param {function} submitFunction - Submit function to call
   * @param {object} formData - Form data to submit
   * @returns {Promise<object>} Response from submission
   */
  const submit = useCallback(async (submitFunction, formData) => {
    setLoading(true)
    setError(null)
    setSuccess(false)
    
    try {
      const response = await submitFunction(formData)
      
      if (response.success) {
        setSuccess(true)
        return response
      } else {
        setError(response.message || 'Submission failed')
        return response
      }
      
    } catch (err) {
      setError(err.message || 'An error occurred')
      throw err
      
    } finally {
      setLoading(false)
    }
  }, [])

  /**
   * Reset form state
   */
  const reset = useCallback(() => {
    setLoading(false)
    setError(null)
    setSuccess(false)
  }, [])

  return {
    loading,
    error,
    success,
    submit,
    reset
  }
}

/**
 * Hook for fetching data with automatic loading and error handling
 * @returns {object} Data fetching state and handler
 */
export function useFetch() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [data, setData] = useState(null)

  /**
   * Fetch data from API
   * @param {function} fetchFunction - Fetch function to call
   * @param {array} args - Arguments to pass to fetch function
   * @returns {Promise<object>} Fetched data
   */
  const fetch = useCallback(async (fetchFunction, ...args) => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetchFunction(...args)
      
      if (response.success) {
        setData(response.data || response)
        return response
      } else {
        setError(response.message || 'Fetch failed')
        return response
      }
      
    } catch (err) {
      setError(err.message || 'An error occurred')
      throw err
      
    } finally {
      setLoading(false)
    }
  }, [])

  /**
   * Reset fetch state
   */
  const reset = useCallback(() => {
    setLoading(false)
    setError(null)
    setData(null)
  }, [])

  return {
    loading,
    error,
    data,
    fetch,
    reset
  }
}
