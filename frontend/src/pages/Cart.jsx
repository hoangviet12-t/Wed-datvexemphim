import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function Cart() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("cart")) || []);
    // Auto-fill customer name if user is logged in
    if (user && user.name) {
      setCustomerName(user.name);
    }
  }, [user]);

  const removeItem = index => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const totalMoney = cart.reduce((sum, item) => sum + item.total, 0);

  const submitBooking = async () => {
    setError("");
    
    // Validation
    if (!customerName || !phone) {
      setError("❌ Vui lòng nhập đầy đủ thông tin");
      return;
    }

    if (phone.length < 10) {
      setError("❌ Số điện thoại không hợp lệ");
      return;
    }

    if (cart.length === 0) {
      setError("❌ Giỏ vé trống");
      return;
    }

    setLoading(true);

    try {
      // Tạo booking cho từng vé, thêm userId nếu user đã đăng nhập
      for (const item of cart) {
        await api.post("/bookings", {
          userId: user ? user._id : null,
          customerName,
          phone,
          movieTitle: item.movieTitle,
          showtime: item.showtime,
          seats: item.seats,
          total: item.total,
        });
      }

      alert("🎉 Đặt vé thành công (pending)");
      localStorage.removeItem("cart");
      setCart([]);
      setCustomerName("");
      setPhone("");
      window.dispatchEvent(new Event("cartUpdated"));
      
      // Redirect về Home sau 1.5s
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      setError("❌ Lỗi: " + (err.response?.data?.error || "Không thể đặt vé"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1 className="page-title">🛒 Giỏ Vé</h1>

      {error && <div className="alert alert-error">{error}</div>}

      {cart.length === 0 && !error && (
        <div className="alert alert-info" style={{ textAlign: "center", padding: "40px 20px" }}>
          <p style={{ fontSize: 24, marginBottom: 10 }}>🎬 Giỏ vé trống</p>
          <p style={{ color: "#999" }}>Hãy chọn một bộ phim để tiếp tục</p>
        </div>
      )}

      {cart.map((item, index) => (
        <div key={index} className="cart-item">
          <div className="cart-item-header">
            <span className="cart-item-title">🎬 {item.movieTitle}</span>
            <button 
              onClick={() => removeItem(index)} 
              className="btn btn-danger btn-sm"
            >
              ❌ Xóa
            </button>
          </div>
          <p className="cart-item-meta">⏰ {item.showtime}</p>
          <p className="cart-item-meta">🎟 {item.seats} vé</p>
          <p className="cart-item-meta" style={{ fontSize: 16, fontWeight: "bold", color: "#667eea" }}>
            💰 {item.total.toLocaleString()} VND
          </p>
        </div>
      ))}

      {cart.length > 0 && (
        <>
          <div className="cart-summary">
            <h2>💳 Tổng tiền: {totalMoney.toLocaleString()} VND</h2>
          </div>

          <div className="cart-form-section">
            <h3>👤 Thông Tin Khách Hàng</h3>
            <div className="form-group">
              <label>Họ tên:</label>
              <input
                placeholder="Nguyễn Văn A"
                value={customerName}
                onChange={e => setCustomerName(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Số điện thoại:</label>
              <input
                placeholder="0987654321"
                value={phone}
                onChange={e => setPhone(e.target.value)}
              />
            </div>
            <button 
              onClick={submitBooking}
              disabled={loading}
              className="btn btn-primary"
            >
              {loading ? "⏳ Đang xử lý..." : "✅ Xác Nhận Đặt Vé"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
