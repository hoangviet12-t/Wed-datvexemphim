import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/users/login", { email, password });
      login(response.data.user);
      alert("✅ Đăng nhập thành công!");
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Lỗi đăng nhập");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="form-container" style={{
        maxWidth: "400px",
        margin: "60px auto",
        padding: "30px",
        backgroundColor: "#f0f4ff",
        borderRadius: "8px",
        border: "3px solid #667eea"
      }}>
        <h2 style={{ color: "#667eea", textAlign: "center", marginBottom: "30px" }}>
          🔓 Đăng Nhập
        </h2>
        
        {error && <div className="alert alert-error">{error}</div>}
        
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>📧 Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label>🔑 Mật khẩu:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              disabled={loading}
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading} style={{
            width: "100%",
            fontSize: "16px",
            fontWeight: "bold"
          }}>
            {loading ? "⏳ Đang xử lý..." : "🔓 Đăng Nhập"}
          </button>
        </form>

        <div style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: "#fff",
          borderRadius: "4px",
          fontSize: "14px",
          color: "#666",
          textAlign: "center",
          border: "1px solid #667eea"
        }}>
          Chưa có tài khoản? <Link to="/register" style={{ color: "#2196f3", textDecoration: "underline", fontWeight: "bold" }}>Đăng ký tại đây</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
