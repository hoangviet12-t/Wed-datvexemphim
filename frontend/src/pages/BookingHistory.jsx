import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function BookingHistory() {
  const { user, isInitialized } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = "";
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    // Wait for auth to initialize
    if (!isInitialized) return;

    // Redirect to login if not authenticated
    if (!user || !user._id) {
      navigate("/login");
      return;
    }

    fetchBookingHistory();
  }, [isInitialized, user?._id, navigate]);

  const fetchBookingHistory = async () => {
    try {
      setError("");
      setLoading(true);
      const res = await api.get(`/bookings/user/${user._id}`);
      setBookings(res.data);
    } catch (err) {
      console.error(err);
      setError("❌ Không thể tải lịch sử đặt vé: " + (err.response?.data?.error || "Lỗi server"));
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("vi-VN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: "#ff9800",
      confirmed: "#4caf50",
      completed: "#2196f3",
      cancelled: "#f44336",
    };
    return colors[status] || "#999";
  };

  if (loading) {
    return <div className="loading">⏳ Đang tải lịch sử đặt vé...</div>;
  }

  // Modal chi tiết vé
  if (selectedBooking) {
    return (
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}>
        <div style={{
          backgroundColor: "white",
          borderRadius: "16px",
          padding: "40px 30px",
          maxWidth: "600px",
          width: "90%",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
          position: "relative",
        }}>
          {/* Ticket perforation effect */}
          <div style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
            height: "2px",
            backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 10px, #ddd 10px, #ddd 20px)",
            pointerEvents: "none",
          }}></div>

          {/* Close button */}
          <button
            onClick={() => setSelectedBooking(null)}
            style={{
              position: "absolute",
              top: "15px",
              right: "15px",
              background: "none",
              border: "none",
              fontSize: "28px",
              cursor: "pointer",
              color: "#999",
              padding: "0",
            }}
          >
            ✕
          </button>

          {/* Ticket Content */}
          <div style={{ position: "relative", zIndex: 1 }}>
            {/* Header */}
            <div style={{
              textAlign: "center",
              marginBottom: "30px",
            }}>
              <h2 style={{
                margin: "0 0 10px 0",
                fontSize: "28px",
                color: "#333",
              }}>
                🎫 Vé Xem Phim
              </h2>
              <div style={{
                backgroundColor: getStatusColor(selectedBooking.status),
                color: "white",
                padding: "6px 16px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: "bold",
                display: "inline-block",
              }}>
                {selectedBooking.status}
              </div>
            </div>

            {/* Movie Title */}
            <div style={{
              marginBottom: "20px",
              padding: "20px",
              backgroundColor: "#f0f4ff",
              borderRadius: "8px",
              textAlign: "center",
            }}>
              <h3 style={{
                margin: "0",
                fontSize: "22px",
                color: "#667eea",
                fontWeight: "bold",
              }}>
                🎬 {selectedBooking.movieTitle}
              </h3>
            </div>

            {/* Details */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
              marginBottom: "20px",
            }}>
              <div style={{
                backgroundColor: "#fff8f0",
                padding: "15px",
                borderRadius: "8px",
                textAlign: "center",
              }}>
                <p style={{
                  margin: "0 0 8px 0",
                  fontSize: "12px",
                  color: "#666",
                  textTransform: "uppercase",
                }}>
                  ⏰ Suất Chiếu
                </p>
                <p style={{
                  margin: "0",
                  fontSize: "18px",
                  fontWeight: "bold",
                  color: "#333",
                }}>
                  {selectedBooking.showtime}
                </p>
              </div>

              <div style={{
                backgroundColor: "#f0fff4",
                padding: "15px",
                borderRadius: "8px",
                textAlign: "center",
              }}>
                <p style={{
                  margin: "0 0 8px 0",
                  fontSize: "12px",
                  color: "#666",
                  textTransform: "uppercase",
                }}>
                  🎫 Số Vé
                </p>
                <p style={{
                  margin: "0",
                  fontSize: "18px",
                  fontWeight: "bold",
                  color: "#333",
                }}>
                  {selectedBooking.seats} vé
                </p>
              </div>
            </div>

            {/* Customer Info */}
            <div style={{
              marginBottom: "20px",
              padding: "15px",
              backgroundColor: "#f5f5f5",
              borderRadius: "8px",
            }}>
              <p style={{ margin: "0 0 8px 0", fontSize: "12px", color: "#666" }}>
                <span style={{ fontWeight: "bold" }}>👤 Tên khách:</span>
              </p>
              <p style={{ margin: "0", fontSize: "16px", fontWeight: "bold", color: "#333" }}>
                {selectedBooking.customerName}
              </p>
            </div>

            <div style={{
              marginBottom: "20px",
              padding: "15px",
              backgroundColor: "#f5f5f5",
              borderRadius: "8px",
            }}>
              <p style={{ margin: "0 0 8px 0", fontSize: "12px", color: "#666" }}>
                <span style={{ fontWeight: "bold" }}>📱 Số điện thoại:</span>
              </p>
              <p style={{ margin: "0", fontSize: "16px", fontWeight: "bold", color: "#333" }}>
                {selectedBooking.phone}
              </p>
            </div>

            {/* Price */}
            <div style={{
              marginBottom: "20px",
              padding: "15px",
              backgroundColor: "#fff3e0",
              borderRadius: "8px",
              textAlign: "center",
            }}>
              <p style={{
                margin: "0 0 8px 0",
                fontSize: "12px",
                color: "#666",
                textTransform: "uppercase",
              }}>
                💰 Tổng Tiền
              </p>
              <p style={{
                margin: "0",
                fontSize: "24px",
                fontWeight: "bold",
                color: "#ff6b6b",
              }}>
                {selectedBooking.total.toLocaleString("vi-VN")} ₫
              </p>
            </div>

            {/* Booking Date */}
            <div style={{
              marginBottom: "20px",
              padding: "15px",
              backgroundColor: "#f5f5f5",
              borderRadius: "8px",
              textAlign: "center",
              fontSize: "12px",
              color: "#999",
            }}>
              📅 Đặt vào: {formatDate(selectedBooking.createdAt)}
            </div>

            {/* Close button */}
            <button
              onClick={() => setSelectedBooking(null)}
              style={{
                width: "100%",
                padding: "12px 20px",
                backgroundColor: "#667eea",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: "bold",
                cursor: "pointer",
                marginTop: "20px",
              }}
            >
              ← Quay Lại
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main list view
  return (
    <div className="container">
      <h1 className="page-title">📋 Lịch Sử Đặt Vé</h1>

      {error && <div className="alert alert-error">{error}</div>}

      {bookings.length === 0 && !error && (
        <div className="alert alert-info" style={{ textAlign: "center", padding: "40px 20px" }}>
          <p style={{ fontSize: 20, marginBottom: 10 }}>🎬 Chưa có đặt vé nào</p>
          <p style={{ color: "#999" }}>Hãy chọn một bộ phim và đặt vé để xem lịch sử</p>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "24px", marginTop: "30px" }}>
        {bookings.map((booking) => (
          <div
            key={booking._id}
            onClick={() => setSelectedBooking(booking)}
            style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              borderRadius: "16px",
              padding: "24px",
              color: "white",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
              position: "relative",
              overflow: "hidden",
              minHeight: "350px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow = "0 12px 30px rgba(102, 126, 234, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.1)";
            }}
          >
            {/* Decorative element */}
            <div style={{
              position: "absolute",
              top: "-50%",
              right: "-50%",
              width: "200px",
              height: "200px",
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              borderRadius: "50%",
              pointerEvents: "none",
            }}></div>

            {/* Status Badge */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "start",
              marginBottom: "16px",
              position: "relative",
              zIndex: 1,
            }}>
              <span style={{
                fontSize: "28px",
                fontWeight: "bold",
              }}>
                🎫
              </span>
              <span style={{
                backgroundColor: "rgba(255, 255, 255, 0.3)",
                color: "white",
                padding: "4px 12px",
                borderRadius: "20px",
                fontSize: "11px",
                fontWeight: "bold",
                textTransform: "uppercase",
              }}>
                {booking.status}
              </span>
            </div>

            {/* Movie Title */}
            <div style={{
              position: "relative",
              zIndex: 1,
              marginBottom: "12px",
            }}>
              <h3 style={{
                margin: "0 0 8px 0",
                fontSize: "20px",
                fontWeight: "bold",
                lineHeight: "1.3",
                color: "white",
              }}>
                {booking.movieTitle}
              </h3>
              <p style={{
                margin: "0",
                fontSize: "13px",
                color: "rgba(255, 255, 255, 0.9)",
                fontWeight: "500",
              }}>
                👤 {booking.customerName}
              </p>
            </div>

            {/* Details Grid */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "12px",
              marginBottom: "16px",
              position: "relative",
              zIndex: 1,
              fontSize: "13px",
              color: "rgba(255, 255, 255, 0.95)",
            }}>
              <div>
                <span style={{ display: "block", fontSize: "11px", opacity: 0.8, marginBottom: "4px" }}>
                  Suất Chiếu
                </span>
                <span style={{ fontWeight: "bold", fontSize: "14px" }}>
                  ⏰ {booking.showtime}
                </span>
              </div>
              <div>
                <span style={{ display: "block", fontSize: "11px", opacity: 0.8, marginBottom: "4px" }}>
                  Số Vé
                </span>
                <span style={{ fontWeight: "bold", fontSize: "14px" }}>
                  🎫 {booking.seats} vé
                </span>
              </div>
            </div>

            {/* Divider */}
            <div style={{
              height: "1px",
              backgroundColor: "rgba(255, 255, 255, 0.3)",
              margin: "12px 0",
              position: "relative",
              zIndex: 1,
            }}></div>

            {/* Price and Click */}
            <div style={{
              position: "relative",
              zIndex: 1,
            }}>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "12px",
              }}>
                <span style={{ fontSize: "12px", opacity: 0.9 }}>Giá:</span>
                <span style={{
                  fontSize: "18px",
                  fontWeight: "bold",
                  color: "#ffd700",
                }}>
                  {booking.total.toLocaleString("vi-VN")} ₫
                </span>
              </div>
              <div style={{
                fontSize: "12px",
                color: "rgba(255, 255, 255, 0.7)",
                textAlign: "right",
              }}>
                📅 {new Date(booking.createdAt).toLocaleDateString("vi-VN")}
              </div>
            </div>

            {/* Click to View */}
            <div style={{
              marginTop: "16px",
              position: "relative",
              zIndex: 1,
              textAlign: "center",
              paddingTop: "16px",
              borderTop: "1px solid rgba(255, 255, 255, 0.3)",
              fontSize: "12px",
              color: "rgba(255, 255, 255, 0.8)",
              fontWeight: "500",
            }}>
              👉 Bấm để xem chi tiết
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookingHistory;
