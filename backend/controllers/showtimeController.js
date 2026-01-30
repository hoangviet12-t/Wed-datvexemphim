const Showtime = require("../models/Showtime");

// GET showtimes by movie
exports.getShowtimes = async (req, res) => {
  try {
    const { movieId } = req.query;
    if (!movieId) {
      return res.status(400).json({ error: "Cần movieId" });
    }
    const showtimes = await Showtime.find({ movieId });
    res.json(showtimes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST create showtime
exports.createShowtime = async (req, res) => {
  try {
    const { movieId, room, date, time, availableSeats } = req.body;
    if (!movieId || !room || !date || !time || !availableSeats) {
      return res.status(400).json({ error: "Thiếu thông tin suất chiếu" });
    }
    const showtime = new Showtime(req.body);
    await showtime.save();
    res.status(201).json(showtime);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE showtime
exports.deleteShowtime = async (req, res) => {
  try {
    const showtime = await Showtime.findByIdAndDelete(req.params.id);
    if (!showtime) return res.status(404).json({ error: "Suất chiếu không tồn tại" });
    res.json({ message: "Xóa suất chiếu thành công" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
