/**
 * Utility functions for the application
 */

// Validate email format
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate required fields
const validateRequiredFields = (data, requiredFields) => {
  const missingFields = [];
  
  requiredFields.forEach(field => {
    if (!data[field]) {
      missingFields.push(field);
    }
  });
  
  return {
    isValid: missingFields.length === 0,
    missingFields
  };
};

// Format response
const formatResponse = (success, data = null, message = null, error = null) => {
  const response = { success };
  
  if (data) response.data = data;
  if (message) response.message = message;
  if (error) response.error = error;
  
  return response;
};

// Paginate data
const paginate = (data, page = 1, limit = 10) => {
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  
  const results = {};
  
  if (endIndex < data.length) {
    results.next = {
      page: page + 1,
      limit: limit
    };
  }
  
  if (startIndex > 0) {
    results.previous = {
      page: page - 1,
      limit: limit
    };
  }
  
  results.data = data.slice(startIndex, endIndex);
  results.total = data.length;
  results.totalPages = Math.ceil(data.length / limit);
  results.currentPage = page;
  
  return results;
};

// Generate unique ID (for demo purposes)
const generateId = () => {
  return Date.now() + Math.floor(Math.random() * 1000);
};

module.exports = {
  isValidEmail,
  validateRequiredFields,
  formatResponse,
  paginate,
  generateId
};
