// Load environment variables from .env file (if present)
require('dotenv').config();

// Express app setup
const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // parse JSON request bodies

// Routes
app.use('/api/health', require('./routes/health'));
app.use('/api/tasks', require('./routes/tasks'));

// Connect to MongoDB
const { connectDB } = require('./config/db');
connectDB();

// Global error handler for unhandled errors
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
