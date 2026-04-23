const mongoose = require("mongoose");

const burgerSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true
    },
    title: {
      type: String,
      required: [true, "Please add a burger title"],
      trim: true
    },
    paragraph: {
      type: String,
      required: [true, "Please add a description"]
    },
    rating: {
      type: Number,
      required: true,
      min: 0,
      max: 5,
      default: 0
    },
    price: {
      type: Number,
      required: [true, "Please add a price"]
    },
    image: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Burger", burgerSchema);