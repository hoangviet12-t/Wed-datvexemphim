import { useEffect, useState } from "react";
import api from "../services/api";
import MovieCard from "../components/MovieCard";

function Home({ searchQuery }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("Tất cả");
  const [filterExpanded, setFilterExpanded] = useState(false);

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

  // Get unique genres with trimmed and lowercase names to avoid duplicates
  const genres = ["Tất cả", ...new Set(movies.map(m => m.genre?.trim().toLowerCase()).filter(Boolean))].map((g, idx) => 
    idx === 0 ? g : g.charAt(0).toUpperCase() + g.slice(1)
  );

  // Filter movies by search query and genre
  const filteredMovies = movies.filter(movie => {
    const matchSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movie.genre?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchGenre = selectedGenre === "Tất cả" || movie.genre?.trim().toLowerCase() === selectedGenre.toLowerCase();
    
    return matchSearch && matchGenre;
  });

  if (loading) return <div className="loading">⏳ Đang tải phim...</div>;
  if (error) return <div className="alert alert-error">{error}</div>;

  return (
    <div className="container">
      <h1 className="page-title">🎥 Phim Đang Chiếu</h1>

      {/* Genre Filter */}
      <div className={`genre-filter ${filterExpanded ? 'expanded' : 'collapsed'}`}>
        <button 
          className="filter-toggle"
          onClick={() => setFilterExpanded(!filterExpanded)}
        >
          <span>📂 Danh mục</span>
          <span className={`toggle-icon ${filterExpanded ? 'open' : ''}`}>▼</span>
        </button>

        {filterExpanded && (
          <div className="genre-filter-content">
            <p className="filter-label">Chọn thể loại:</p>
            <div className="genre-buttons">
              {genres.map((genre) => (
                <button
                  key={genre}
                  className={`genre-btn ${selectedGenre === genre ? "active" : ""}`}
                  onClick={() => setSelectedGenre(genre)}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {filteredMovies.length === 0 && searchQuery && (
        <div className="alert alert-info">
          Không tìm thấy phim: "{searchQuery}"
        </div>
      )}

      {filteredMovies.length === 0 && !searchQuery && (
        <p style={{ textAlign: "center", color: "#666" }}>Chưa có phim nào</p>
      )}

      {/* Display all movies in single grid or by selected genre */}
      <div className="movie-grid">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie._id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Home;
