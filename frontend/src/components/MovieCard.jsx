import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img
        src={movie.poster}
        alt={movie.title}
        className="movie-poster"
      />

      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-meta">🎭 {movie.genre}</p>
        <p className="movie-meta">⏱ {movie.duration} phút</p>
        <p className="movie-price">💰 {movie.price?.toLocaleString()} VND</p>

        <Link to={`/movie/${movie._id}`}>
          <button className="btn btn-primary">Xem chi tiết</button>
        </Link>
      </div>
    </div>
  );
}

export default MovieCard;
