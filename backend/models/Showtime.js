const mongoose = require("mongoose");

const showtimeSchema = new mongoose.Schema({
  movieId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Movie",
  },
  room: String,
  date: String,
  time: String,
  availableSeats: Number,
  createdAt: {
    type: Date,
    default: Date.now,
  },
},
{
  collection: "showtimes"
});

module.exports = mongoose.model("Showtime", showtimeSchema);
