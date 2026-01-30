const Movie = require("../models/Movie");

// GET all movies
exports.getMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET movie by id
exports.getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ error: "Phim không tồn tại" });
    res.json(movie);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST create movie
exports.createMovie = async (req, res) => {
  try {
    const { title, genre, duration, price, poster, description } = req.body;
    if (!title || !genre || !price) {
      return res.status(400).json({ error: "Thiếu thông tin phim" });
    }
    const movie = new Movie({
      ...req.body,
      isShowing: true,
    });
    await movie.save();
    res.status(201).json(movie);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT update movie
exports.updateMovie = async (req, res) => {
  try {
    const movie = await Movie.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!movie) return res.status(404).json({ error: "Phim không tồn tại" });
    res.json(movie);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE movie
exports.deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) return res.status(404).json({ error: "Phim không tồn tại" });
    res.json({ message: "Xóa phim thành công" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
