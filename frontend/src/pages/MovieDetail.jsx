import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState({});
  const [showtimes, setShowtimes] = useState([]);
  const [selectedShowtime, setSelectedShowtime] = useState("");
  const [seats, setSeats] = useState(1);

  useEffect(() => {
    api.get(`/movies/${id}`).then(res => setMovie(res.data));
    api.get(`/showtimes?movieId=${id}`).then(res => setShowtimes(res.data));
  }, [id]);

  const addToCart = () => {
    if (!selectedShowtime) {
      alert("Vui lòng chọn suất chiếu");
      return;
    }

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
      movieTitle: movie.title,
      showtime: selectedShowtime,
      price: movie.price,
      seats,
      total: movie.price * seats,
    });

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
    alert("✅ Đã thêm vào giỏ vé!");
    navigate("/cart");
  };

  return (
    <div className="container">
      <div style={{ display: "flex", gap: 40, marginTop: 30, flexWrap: "wrap" }} className="movie-detail">
        {/* Poster */}
        <div style={{ flex: "0 0 300px", display: "flex", justifyContent: "center" }} className="movie-poster">
          <img 
            src={movie.poster} 
            alt={movie.title}
            style={{ width: "100%", maxWidth: "300px", borderRadius: 8, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
          />
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: "250px" }}>
          <h1 style={{ fontSize: 36, marginBottom: 20, wordBreak: "break-word" }}>{movie.title}</h1>

          <div style={{ marginBottom: 30 }}>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: "#555", marginBottom: 15 }}>
              {movie.description}
            </p>
          </div>

          <div style={{ background: "#f0f4ff", padding: 20, borderRadius: 8, marginBottom: 30 }}>
            <p style={{ marginBottom: 10 }}>🎭 <strong>Thể loại:</strong> {movie.genre}</p>
            <p style={{ marginBottom: 10 }}>⏱ <strong>Thời lượng:</strong> {movie.duration} phút</p>
            <p style={{ fontSize: 24, color: "#667eea", fontWeight: "bold" }}>
              💰 Giá: {movie.price?.toLocaleString()} VND
            </p>
          </div>

          {/* Showtimes */}
          <div className="form-container" style={{ marginLeft: 0, marginRight: 0 }}>
            <h3>🎬 Chọn Suất Chiếu</h3>
            
            <div style={{ marginBottom: 20, maxHeight: 300, overflowY: "auto" }}>
              {showtimes.length === 0 ? (
                <p>Chưa có suất chiếu</p>
              ) : (
                showtimes.map(s => (
                  <label key={s._id} style={{ display: "block", marginBottom: 10, cursor: "pointer", padding: 10, borderRadius: 4, border: selectedShowtime === `${s.date} ${s.time} - ${s.room}` ? "2px solid #667eea" : "1px solid #ddd", background: selectedShowtime === `${s.date} ${s.time} - ${s.room}` ? "#f0f4ff" : "white" }}>
                    <input
                      type="radio"
                      name="showtime"
                      value={`${s.date} ${s.time} - ${s.room}`}
                      onChange={e => setSelectedShowtime(e.target.value)}
                      style={{ marginRight: 10 }}
                    />
                    📅 {s.date} | ⏰ {s.time} | 🚪 Phòng {s.room}
                  </label>
                ))
              )}
            </div>

            <div className="form-group">
              <label>Số vé:</label>
              <input
                type="number"
                min="1"
                max="10"
                value={seats}
                onChange={e => setSeats(Number(e.target.value))}
              />
            </div>

            <div style={{ background: "#f0f4ff", padding: 15, borderRadius: 4, marginBottom: 20 }}>
              <p style={{ fontSize: 18, fontWeight: "bold", color: "#667eea" }}>
                Tổng cộng: {(movie.price * seats)?.toLocaleString()} VND
              </p>
            </div>

            <button onClick={addToCart} className="btn btn-success">
              🎟 Thêm Vào Giỏ Vé
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;
