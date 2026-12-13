const mongoose = require('mongoose');

/**
 * connectDB
 * Connects to MongoDB using the MONGODB_URI environment variable.
 * Call this once when the server starts.
 */
const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/cloudtask';
    await mongoose.connect(uri);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = { connectDB };
