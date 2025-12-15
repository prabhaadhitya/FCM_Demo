const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://prabhaadhitya01_db_user:2wlK6oJtMZyrM0ec@cluster0.god0jcg.mongodb.net/");
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  } 
};

module.exports = connectDB;

