const express = require("express");
const router = express.Router();
const {
  getAllBurgers,
  getBurgerById,
  addBurger,
  updateBurger,
  deleteBurger
} = require("../controllers/menuController");

// GET all burgers - /api/menu
router.get("/", getAllBurgers);

// GET single burger by ID - /api/menu/:id
router.get("/:id", getBurgerById);

// POST new burger - /api/menu
router.post("/", addBurger);

// PUT update burger - /api/menu/:id
router.put("/:id", updateBurger);

// DELETE burger - /api/menu/:id
router.delete("/:id", deleteBurger);

module.exports = router;