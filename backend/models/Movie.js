const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    title: String,
    genre: String,
    duration: Number,
    price: Number,
    poster: String,
    description: String,
    isShowing: Boolean,
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    collection: "movies" // ⭐ QUAN TRỌNG
  }
);

module.exports = mongoose.model("Movie", movieSchema);
