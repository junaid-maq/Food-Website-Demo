const express = require("express");
const router = express.Router();
const {
  getAllReviews,
  addReview,
  deleteReview
} = require("../controllers/reviewController");

// GET all reviews - /api/reviews
router.get("/", getAllReviews);

// POST new review - /api/reviews
router.post("/", addReview);

// DELETE review - /api/reviews/:id
router.delete("/:id", deleteReview);

module.exports = router;