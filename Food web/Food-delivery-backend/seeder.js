const mongoose = require("mongoose");
require("dotenv").config();
const connectDB = require("./db");
const Burger = require("./models/Burger");
const Review = require("./models/Review");
const { burgers, reviews } = require("./data/mockData");

// Connect to DB
connectDB();

// Import data into DB
const importData = async () => {
  try {
    await Burger.deleteMany(); // Clear existing data
    await Review.deleteMany();
    
    await Burger.insertMany(burgers);
    await Review.insertMany(reviews);
    
    console.log("Data Imported Successfully!");
    process.exit();
  } catch (error) {
    console.error("Error importing data:", error);
    process.exit(1);
  }
};

// Delete all data from DB
const deleteData = async () => {
  try {
    await Burger.deleteMany();
    await Review.deleteMany();
    
    console.log("Data Deleted Successfully!");
    process.exit();
  } catch (error) {
    console.error("Error deleting data:", error);
    process.exit(1);
  }
};

// Run based on command
if (process.argv[2] === "-i") {
  importData();
} else if (process.argv[2] === "-d") {
  deleteData();
}