const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI); // Connects to MongoDB 
    //process.env.MONGO_URI → secure connection string stored in environment variable
    console.log('MongoDB Connected');
  } catch (error) {
    console.log(error.message);
    process.exit(1); //stops server if DB fails
  }
};

module.exports = connectDB;