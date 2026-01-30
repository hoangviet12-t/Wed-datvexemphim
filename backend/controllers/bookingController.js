const Booking = require("../models/Booking");
const mongoose = require("mongoose");

// POST booking
exports.createBooking = async (req, res) => {
  try {
    const { customerName, phone, movieTitle, showtime, seats, total, userId } = req.body;
    
    if (!customerName || !phone || !movieTitle || !showtime || !seats || !total) {
      return res.status(400).json({ error: "Thiếu thông tin đặt vé" });
    }
    
    // Convert userId to ObjectId if it exists
    let userIdToSave = null;
    if (userId) {
      try {
        userIdToSave = new mongoose.Types.ObjectId(userId);
      } catch (e) {
        userIdToSave = userId;
      }
    }
    
    const booking = new Booking({
      userId: userIdToSave,
      customerName,
      phone,
      movieTitle,
      showtime,
      seats,
      total,
    });
    await booking.save();
    res.status(201).json(booking);
  } catch (err) {
    console.error("❌ ERROR createBooking:", err);
    res.status(500).json({ error: err.message });
  }
};

// GET all bookings (admin)
exports.getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET user's booking history
exports.getMyBookings = async (req, res) => {
  try {
    const { userId } = req.params;
    
    if (!userId) {
      return res.status(400).json({ error: "Cần userId" });
    }
    
    // Convert string userId to MongoDB ObjectId
    let objectId;
    try {
      objectId = new mongoose.Types.ObjectId(userId);
    } catch (e) {
      return res.status(400).json({ error: "Invalid userId format" });
    }
    
    const bookings = await Booking.find({ userId: objectId }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    console.error("❌ ERROR getMyBookings:", err);
    res.status(500).json({ error: err.message });
  }
};

// UPDATE booking status
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ error: "Cần status" });
    }
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!booking) return res.status(404).json({ error: "Đặt vé không tồn tại" });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE booking details (admin edit)
exports.updateBooking = async (req, res) => {
  try {
    const { customerName, phone, seats, total } = req.body;
    if (!customerName || !phone || !seats || !total) {
      return res.status(400).json({ error: "Thiếu thông tin đặt vé" });
    }
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { customerName, phone, seats, total },
      { new: true }
    );
    if (!booking) return res.status(404).json({ error: "Đặt vé không tồn tại" });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE booking
exports.deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) return res.status(404).json({ error: "Đặt vé không tồn tại" });
    res.json({ message: "Xóa đặt vé thành công" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
