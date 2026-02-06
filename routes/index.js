const express = require('express');
const router = express.Router();

// GET home page / API info
router.get('/', (req, res) => {
  res.json({
    message: 'Welcome to API Server',
    version: '1.0.0',
    endpoints: {
      products: '/api/products',
      users: '/api/users',
      categories: '/api/v1/categories'
    }
  });
});

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({ 
    status: 'OK',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
