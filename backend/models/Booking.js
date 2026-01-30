const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: false, // Optional for guests
  },
  customerName: String,
  phone: String,
  movieTitle: String,
  showtime: String,
  seats: Number,
  total: Number,
  status: {
    type: String,
    default: "pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
},
{
  collection: "bookings"
});

module.exports = mongoose.model("Booking", bookingSchema);
