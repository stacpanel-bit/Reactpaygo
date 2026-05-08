/**
 * Payment Processing API
 * Handles payment transactions, refunds, and transaction history
 * Easy to integrate with backend payment endpoints
 */

import { post, get } from './client'
import { API_ENDPOINTS } from './config'

/**
 * Process a payment
 * @param {object} paymentData - Payment details
 * @param {number} paymentData.amount - Payment amount
 * @param {string} paymentData.currency - Currency code (e.g., 'MWK', 'USD')
 * @param {string} paymentData.description - Payment description
 * @param {object} paymentData.customer - Customer details
 * @param {string} paymentData.customer.email - Customer email
 * @param {string} paymentData.customer.name - Customer name
 * @param {object} paymentData.metadata - Additional metadata (optional)
 * @returns {Promise<object>} Response with payment status and details
 */
export async function processPayment(paymentData) {
  try {
    const response = await post(API_ENDPOINTS.PAYMENTS.PROCESS, {
      amount: paymentData.amount,
      currency: paymentData.currency || 'MWK',
      description: paymentData.description,
      customer: {
        email: paymentData.customer.email,
        name: paymentData.customer.name
      },
      metadata: paymentData.metadata || {}
    })
    
    return {
      success: true,
      paymentId: response.payment_id,
      status: response.status,
      paymentUrl: response.payment_url,
      message: response.message || 'Payment initiated successfully!'
    }
    
  } catch (error) {
    return {
      success: false,
      message: error.message || 'Payment processing failed.',
      error: error
    }
  }
}

/**
 * Get all transactions for a user
 * @param {object} params - Query parameters
 * @param {number} params.page - Page number
 * @param {number} params.limit - Items per page
 * @param {string} params.status - Filter by status (optional)
 * @param {string} params.startDate - Filter by start date (optional)
 * @param {string} params.endDate - Filter by end date (optional)
 * @returns {Promise<object>} Response with transactions list
 */
export async function getTransactions(params = {}) {
  try {
    const queryParams = new URLSearchParams(params).toString()
    const endpoint = `${API_ENDPOINTS.PAYMENTS.GET_TRANSACTIONS}?${queryParams}`
    
    const response = await get(endpoint)
    
    return {
      success: true,
      transactions: response.transactions,
      pagination: response.pagination,
      summary: response.summary
    }
    
  } catch (error) {
    return {
      success: false,
      message: error.message || 'Failed to load transactions.',
      error: error
    }
  }
}

/**
 * Get transaction details by ID
 * @param {string} transactionId - Transaction ID
 * @returns {Promise<object>} Response with transaction details
 */
export async function getTransaction(transactionId) {
  try {
    const endpoint = API_ENDPOINTS.PAYMENTS.GET_TRANSACTION.replace(':id', transactionId)
    const response = await get(endpoint)
    
    return {
      success: true,
      transaction: response.transaction,
      message: 'Transaction loaded successfully!'
    }
    
  } catch (error) {
    return {
      success: false,
      message: error.message || 'Failed to load transaction.',
      error: error
    }
  }
}

/**
 * Request a refund for a transaction
 * @param {string} transactionId - Transaction ID to refund
 * @param {number} amount - Amount to refund (optional, defaults to full amount)
 * @param {string} reason - Refund reason
 * @returns {Promise<object>} Response with refund status
 */
export async function refundPayment(transactionId, amount = null, reason = '') {
  try {
    const response = await post(API_ENDPOINTS.PAYMENTS.REFUND, {
      transaction_id: transactionId,
      amount: amount,
      reason: reason
    })
    
    return {
      success: true,
      refundId: response.refund_id,
      status: response.status,
      message: response.message || 'Refund initiated successfully!'
    }
    
  } catch (error) {
    return {
      success: false,
      message: error.message || 'Refund request failed.',
      error: error
    }
  }
}

/**
 * Validate payment data
 * @param {object} paymentData - Payment data to validate
 * @returns {object} Validation result with errors
 */
export function validatePaymentData(paymentData) {
  const errors = {}
  
  // Amount validation
  if (!paymentData.amount || paymentData.amount <= 0) {
    errors.amount = 'Amount must be greater than 0'
  }
  
  // Currency validation
  if (!paymentData.currency || paymentData.currency.length !== 3) {
    errors.currency = 'Please enter a valid currency code (e.g., MWK, USD)'
  }
  
  // Description validation
  if (!paymentData.description || paymentData.description.trim().length < 5) {
    errors.description = 'Description must be at least 5 characters'
  }
  
  // Customer email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!paymentData.customer?.email || !emailRegex.test(paymentData.customer.email)) {
    errors.customerEmail = 'Please enter a valid email address'
  }
  
  // Customer name validation
  if (!paymentData.customer?.name || paymentData.customer.name.trim().length < 2) {
    errors.customerName = 'Name must be at least 2 characters'
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}
