/**
 * Analytics API
 * Handles dashboard analytics, transaction analytics, revenue analytics, and user analytics
 * Easy to integrate with backend analytics endpoints
 */

import { get } from './client'
import { API_ENDPOINTS } from './config'

/**
 * Get dashboard analytics
 * @param {object} params - Query parameters
 * @param {string} params.startDate - Start date for analytics period
 * @param {string} params.endDate - End date for analytics period
 * @returns {Promise<object>} Response with dashboard metrics
 */
export async function getDashboardAnalytics(params = {}) {
  try {
    const queryParams = new URLSearchParams(params).toString()
    const endpoint = `${API_ENDPOINTS.ANALYTICS.DASHBOARD}?${queryParams}`
    
    const response = await get(endpoint)
    
    return {
      success: true,
      data: response.data,
      metrics: {
        totalRevenue: response.metrics?.total_revenue || 0,
        totalTransactions: response.metrics?.total_transactions || 0,
        activeUsers: response.metrics?.active_users || 0,
        conversionRate: response.metrics?.conversion_rate || 0
      },
      trends: response.trends || []
    }
    
  } catch (error) {
    return {
      success: false,
      message: error.message || 'Failed to load dashboard analytics.',
      error: error
    }
  }
}

/**
 * Get transaction analytics
 * @param {object} params - Query parameters
 * @param {string} params.startDate - Start date
 * @param {string} params.endDate - End date
 * @param {string} params.groupBy - Group by period (day, week, month)
 * @returns {Promise<object>} Response with transaction analytics
 */
export async function getTransactionAnalytics(params = {}) {
  try {
    const queryParams = new URLSearchParams(params).toString()
    const endpoint = `${API_ENDPOINTS.ANALYTICS.TRANSACTIONS}?${queryParams}`
    
    const response = await get(endpoint)
    
    return {
      success: true,
      data: response.data,
      summary: {
        totalTransactions: response.summary?.total_transactions || 0,
        successfulTransactions: response.summary?.successful_transactions || 0,
        failedTransactions: response.summary?.failed_transactions || 0,
        averageTransactionValue: response.summary?.average_transaction_value || 0
      },
      breakdown: response.breakdown || []
    }
    
  } catch (error) {
    return {
      success: false,
      message: error.message || 'Failed to load transaction analytics.',
      error: error
    }
  }
}

/**
 * Get revenue analytics
 * @param {object} params - Query parameters
 * @param {string} params.startDate - Start date
 * @param {string} params.endDate - End date
 * @param {string} params.currency - Currency code
 * @returns {Promise<object>} Response with revenue analytics
 */
export async function getRevenueAnalytics(params = {}) {
  try {
    const queryParams = new URLSearchParams(params).toString()
    const endpoint = `${API_ENDPOINTS.ANALYTICS.REVENUE}?${queryParams}`
    
    const response = await get(endpoint)
    
    return {
      success: true,
      data: response.data,
      summary: {
        totalRevenue: response.summary?.total_revenue || 0,
        netRevenue: response.summary?.net_revenue || 0,
        grossRevenue: response.summary?.gross_revenue || 0,
        refunds: response.summary?.refunds || 0
      },
      byPeriod: response.by_period || [],
      bySource: response.by_source || []
    }
    
  } catch (error) {
    return {
      success: false,
      message: error.message || 'Failed to load revenue analytics.',
      error: error
    }
  }
}

/**
 * Get user analytics
 * @param {object} params - Query parameters
 * @param {string} params.startDate - Start date
 * @param {string} params.endDate - End date
 * @returns {Promise<object>} Response with user analytics
 */
export async function getUserAnalytics(params = {}) {
  try {
    const queryParams = new URLSearchParams(params).toString()
    const endpoint = `${API_ENDPOINTS.ANALYTICS.USERS}?${queryParams}`
    
    const response = await get(endpoint)
    
    return {
      success: true,
      data: response.data,
      summary: {
        totalUsers: response.summary?.total_users || 0,
        activeUsers: response.summary?.active_users || 0,
        newUsers: response.summary?.new_users || 0,
        churnRate: response.summary?.churn_rate || 0
      },
      growth: response.growth || [],
      demographics: response.demographics || {}
    }
    
  } catch (error) {
    return {
      success: false,
      message: error.message || 'Failed to load user analytics.',
      error: error
    }
  }
}
