import { useEffect, useState } from "react";
import api from "../services/api";
import MovieCard from "../components/MovieCard";

function Home({ searchQuery }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await api.get("/movies");
        setMovies(res.data);
      } catch (err) {
        console.error(err);
        setError("Không tải được danh sách phim");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  // Filter movies by search query
  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    movie.genre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <div className="loading">⏳ Đang tải phim...</div>;
  if (error) return <div className="alert alert-error">{error}</div>;

  return (
    <div className="container">
      <h1 className="page-title">🎥 Phim Đang Chiếu</h1>

      {filteredMovies.length === 0 && searchQuery && (
        <div className="alert alert-info">
          Không tìm thấy phim: "{searchQuery}"
        </div>
      )}

      {filteredMovies.length === 0 && !searchQuery && (
        <p style={{ textAlign: "center", color: "#666" }}>Chưa có phim nào</p>
      )}

      <div className="movie-grid">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie._id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Home;
