const Review = require("../models/Review");

// Get all reviews
const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message
    });
  }
};

// Add new review
const addReview = async (req, res) => {
  try {
    const { name, review, rating, image } = req.body;
    
    // Create new review
    const newReview = await Review.create({
      name,
      review,
      rating,
      image: image || "default-user.jpg"
    });
    
    res.status(201).json({
      success: true,
      message: "Review added successfully",
      data: newReview
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to add review",
      error: error.message
    });
  }
};

// Delete review (optional)
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    
    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found"
      });
    }
    
    res.status(200).json({
      success: true,
      message: "Review deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete review",
      error: error.message
    });
  }
};

module.exports = {
  getAllReviews,
  addReview,
  deleteReview
};