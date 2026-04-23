const Burger = require("../models/Burger");

// Get all burgers
const getAllBurgers = async (req, res) => {
  try {
    const burgers = await Burger.find();
    
    res.status(200).json({
      success: true,
      count: burgers.length,
      data: burgers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message
    });
  }
};

// Get single burger by ID
const getBurgerById = async (req, res) => {
  try {
    const burger = await Burger.findOne({ id: req.params.id });
    
    if (!burger) {
      return res.status(404).json({
        success: false,
        message: "Burger not found"
      });
    }
    
    res.status(200).json({
      success: true,
      data: burger
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message
    });
  }
};

// Add new burger
const addBurger = async (req, res) => {
  try {
    const { id, title, paragraph, rating, price, image } = req.body;
    
    // Check if burger with same ID already exists
    const existingBurger = await Burger.findOne({ id });
    if (existingBurger) {
      return res.status(400).json({
        success: false,
        message: "Burger with this ID already exists"
      });
    }
    
    // Create new burger
    const burger = await Burger.create({
      id,
      title,
      paragraph,
      rating,
      price,
      image
    });
    
    res.status(201).json({
      success: true,
      message: "Burger added successfully",
      data: burger
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to add burger",
      error: error.message
    });
  }
};

// Update burger
const updateBurger = async (req, res) => {
  try {
    const burger = await Burger.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      {
        new: true,
        runValidators: true
      }
    );
    
    if (!burger) {
      return res.status(404).json({
        success: false,
        message: "Burger not found"
      });
    }
    
    res.status(200).json({
      success: true,
      message: "Burger updated successfully",
      data: burger
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to update burger",
      error: error.message
    });
  }
};

// Delete burger
const deleteBurger = async (req, res) => {
  try {
    const burger = await Burger.findOneAndDelete({ id: req.params.id });
    
    if (!burger) {
      return res.status(404).json({
        success: false,
        message: "Burger not found"
      });
    }
    
    res.status(200).json({
      success: true,
      message: "Burger deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete burger",
      error: error.message
    });
  }
};

module.exports = {
  getAllBurgers,
  getBurgerById,
  addBurger,
  updateBurger,
  deleteBurger
};