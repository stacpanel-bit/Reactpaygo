/**
 * Contact Form API
 * Handles contact form submissions and inquiries
 * Easy to integrate with backend contact endpoints
 */

import { post, get } from './client'
import { API_ENDPOINTS } from './config'

/**
 * Submit contact form
 * @param {object} formData - Contact form data
 * @param {string} formData.name - User's name
 * @param {string} formData.email - User's email
 * @param {string} formData.company - Company name (optional)
 * @param {string} formData.subject - Message subject
 * @param {string} formData.message - Message content
 * @returns {Promise<object>} Response with success status and message
 */
export async function submitContactForm(formData) {
  try {
    const response = await post(API_ENDPOINTS.CONTACT.SUBMIT, {
      name: formData.name,
      email: formData.email,
      company: formData.company || '',
      subject: formData.subject,
      message: formData.message
    })
    
    return {
      success: true,
      message: response.message || 'Message sent successfully!',
      data: response.data
    }
    
  } catch (error) {
    return {
      success: false,
      message: error.message || 'Failed to send message. Please try again.',
      error: error
    }
  }
}

/**
 * Get all contact inquiries (admin only)
 * @param {object} params - Query parameters
 * @param {number} params.page - Page number
 * @param {number} params.limit - Items per page
 * @returns {Promise<object>} Response with inquiries list
 */
export async function getContactInquiries(params = {}) {
  try {
    const queryParams = new URLSearchParams(params).toString()
    const endpoint = `${API_ENDPOINTS.CONTACT.GET_INQUIRIES}?${queryParams}`
    
    const response = await get(endpoint, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    })
    
    return {
      success: true,
      data: response.data,
      pagination: response.pagination
    }
    
  } catch (error) {
    return {
      success: false,
      message: error.message || 'Failed to load inquiries.',
      error: error
    }
  }
}

/**
 * Validate contact form data
 * @param {object} formData - Form data to validate
 * @returns {object} Validation result with errors
 */
export function validateContactForm(formData) {
  const errors = {}
  
  // Name validation
  if (!formData.name || formData.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters'
  }
  
  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!formData.email || !emailRegex.test(formData.email)) {
    errors.email = 'Please enter a valid email address'
  }
  
  // Subject validation
  if (!formData.subject || formData.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters'
  }
  
  // Message validation
  if (!formData.message || formData.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters'
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}
