import { useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

export default function AddMovie() {
  const navigate = useNavigate();
  const [movie, setMovie] = useState({
    title: "",
    genre: "",
    duration: "",
    price: "",
    poster: "",
    description: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMovie({ 
      ...movie, 
      [name]: name === "duration" || name === "price" ? Number(value) : value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate
    if (!movie.title || !movie.genre || !movie.duration || !movie.price) {
      setError("Vui lòng điền đầy đủ thông tin");
      return;
    }

    setLoading(true);
    setError("");
    
    try {
      await api.post("/movies", movie);
      alert("✅ Thêm phim thành công!");
      setMovie({
        title: "",
        genre: "",
        duration: "",
        price: "",
        poster: "",
        description: ""
      });
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      setError(err.response?.data?.error || "Lỗi khi thêm phim");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="form-container" style={{ maxWidth: 600, marginTop: 30 }}>
        <h2 className="page-title">🎬 Thêm phim mới</h2>

        {error && <p className="alert alert-error">⚠️ {error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Tên phim *</label>
            <input 
              name="title" 
              placeholder="Nhập tên phim" 
              value={movie.title}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Thể loại *</label>
            <input 
              name="genre" 
              placeholder="Nhập thể loại (vd: Hành động, Tình cảm)" 
              value={movie.genre}
              onChange={handleChange}
              required
            />
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 15 }}>
            <div className="form-group">
              <label>Thời lượng (phút) *</label>
              <input 
                name="duration" 
                type="number"
                placeholder="120" 
                value={movie.duration}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Giá vé (VND) *</label>
              <input 
                name="price" 
                type="number"
                placeholder="100000" 
                value={movie.price}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          
          <div className="form-group">
            <label>Link Poster</label>
            <input 
              name="poster" 
              placeholder="https://..." 
              value={movie.poster}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group">
            <label>Mô tả phim</label>
            <textarea 
              name="description" 
              placeholder="Nhập mô tả chi tiết về phim" 
              value={movie.description}
              onChange={handleChange}
              rows="4"
            />
          </div>
          
          <button type="submit" disabled={loading} className="btn btn-success">
            {loading ? "⏳ Đang thêm..." : "➕ Thêm phim"}
          </button>
        </form>
      </div>
    </div>
  );
}
