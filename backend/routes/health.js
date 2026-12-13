const express = require('express');
const router = express.Router();

// Simple health check endpoint
router.get('/', (req, res) => {
  res.json({
    success: true,
    status: 'OK',
    message: 'CloudTask backend is running',
  });
});

module.exports = router;
