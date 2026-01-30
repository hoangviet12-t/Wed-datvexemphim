import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function UserProfile() {
  const { user, isInitialized, login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [activeTab, setActiveTab] = useState("profile"); // profile or password

  // Profile form
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    avatar: "👤",
    birthDate: "",
    gender: "other",
  });

  // Password form
  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  useEffect(() => {
    // Wait for auth to initialize
    if (!isInitialized) return;

    // Redirect to login if not authenticated
    if (!user || !user._id) {
      navigate("/login");
      return;
    }

    // Load user data
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
        avatar: user.avatar || "👤",
        birthDate: user.birthDate ? new Date(user.birthDate).toISOString().slice(0,10) : "",
        gender: user.gender || "other",
      });
    }
  }, [isInitialized, user, navigate]);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.name.trim()) {
      setError("❌ Tên không được để trống");
      return;
    }

    // Client-side phone validation
    const phoneRegex = /^(\+?\d{7,15})$/;
    if (formData.phone && !phoneRegex.test(formData.phone.trim())) {
      setError("❌ Số điện thoại không hợp lệ");
      return;
    }

    // Birthdate validation
    if (formData.birthDate) {
      const bd = new Date(formData.birthDate);
      const today = new Date();
      if (isNaN(bd.getTime())) {
        setError("❌ Ngày sinh không hợp lệ");
        return;
      }
      if (bd > today) {
        setError("❌ Ngày sinh không thể ở tương lai");
        return;
      }
      const age = today.getFullYear() - bd.getFullYear() - (today < new Date(today.getFullYear(), bd.getMonth(), bd.getDate()) ? 1 : 0);
      if (age < 13) {
        setError("❌ Người dùng phải từ 13 tuổi trở lên");
        return;
      }
    }

    setLoading(true);

    try {
      const res = await api.put(`/users/${user._id}/profile`, {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        avatar: formData.avatar,
        birthDate: formData.birthDate || null,
        gender: formData.gender || "other",
      });

      // Update user in context
      login({
        ...user,
        ...res.data.user
      });

      setSuccess("✅ Cập nhật profile thành công!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("❌ " + (err.response?.data?.message || "Không thể cập nhật"));
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!passwordData.oldPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      setError("❌ Vui lòng nhập đầy đủ thông tin");
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setError("❌ Mật khẩu mới ít nhất 6 ký tự");
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError("❌ Mật khẩu không trùng khớp");
      return;
    }

    setLoading(true);

    try {
      await api.post(`/users/${user._id}/change-password`, {
        oldPassword: passwordData.oldPassword,
        newPassword: passwordData.newPassword,
        confirmPassword: passwordData.confirmPassword,
      });

      setSuccess("✅ Đổi mật khẩu thành công!");
      setPasswordData({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("❌ " + (err.response?.data?.message || "Không thể đổi mật khẩu"));
    } finally {
      setLoading(false);
    }
  };

  const avatarOptions = ["👤", "😊", "😎", "🤓", "😍", "🎬", "🎭", "🎪"];

  return (
    <div className="container">
      <h1 className="page-title">👤 Quản Lý Tài Khoản</h1>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div style={{ marginBottom: "30px" }}>
        <div style={{
          display: "flex",
          gap: "10px",
          borderBottom: "2px solid #ddd",
          marginBottom: "20px",
        }}>
          <button
            onClick={() => setActiveTab("profile")}
            style={{
              padding: "10px 20px",
              border: "none",
              background: activeTab === "profile" ? "#667eea" : "transparent",
              color: activeTab === "profile" ? "white" : "#333",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "bold",
              borderRadius: "5px 5px 0 0",
            }}
          >
            📋 Thông Tin Cá Nhân
          </button>
          <button
            onClick={() => setActiveTab("password")}
            style={{
              padding: "10px 20px",
              border: "none",
              background: activeTab === "password" ? "#667eea" : "transparent",
              color: activeTab === "password" ? "white" : "#333",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "bold",
              borderRadius: "5px 5px 0 0",
            }}
          >
            🔒 Đổi Mật Khẩu
          </button>
        </div>

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <form onSubmit={handleUpdateProfile} style={{
            backgroundColor: "#f9f9f9",
            padding: "20px",
            borderRadius: "8px",
            maxWidth: "500px",
          }}>
            <div style={{ marginBottom: "20px" }}>
              <label style={{ fontWeight: "bold", display: "block", marginBottom: "10px" }}>
                Chọn Avatar:
              </label>
              <div style={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap",
              }}>
                {avatarOptions.map(emoji => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => setFormData(prev => ({
                      ...prev,
                      avatar: emoji
                    }))}
                    style={{
                      fontSize: "30px",
                      padding: "10px",
                      border: formData.avatar === emoji ? "3px solid #667eea" : "2px solid #ddd",
                      borderRadius: "8px",
                      cursor: "pointer",
                      background: formData.avatar === emoji ? "#e8eaf6" : "white",
                      transition: "all 0.3s",
                    }}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Họ Tên: {formData.avatar}</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleProfileChange}
                placeholder="Nhập họ tên"
              />
            </div>

            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                value={formData.email}
                disabled
                style={{ backgroundColor: "#e0e0e0", cursor: "not-allowed" }}
              />
              <small style={{ color: "#999" }}>Email không thể thay đổi</small>
            </div>

            <div className="form-group">
              <label>Số Điện Thoại:</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleProfileChange}
                placeholder="Nhập số điện thoại"
              />
            </div>

            <div className="form-group">
              <label>Địa Chỉ:</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleProfileChange}
                placeholder="Nhập địa chỉ"
                rows="3"
                style={{
                  width: "100%",
                  padding: "8px",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                  fontFamily: "inherit",
                }}
              />
            </div>

            <div className="form-group">
              <label>Ngày Sinh:</label>
              <input
                type="date"
                name="birthDate"
                value={formData.birthDate}
                onChange={handleProfileChange}
              />
            </div>

            <div className="form-group">
              <label>Giới Tính:</label>
              <select name="gender" value={formData.gender} onChange={handleProfileChange}>
                <option value="male">Nam</option>
                <option value="female">Nữ</option>
                <option value="other">Khác</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{ width: "100%" }}
            >
              {loading ? "⏳ Đang cập nhật..." : "💾 Lưu Thay Đổi"}
            </button>
          </form>
        )}

        {/* Password Tab */}
        {activeTab === "password" && (
          <form onSubmit={handleChangePassword} style={{
            backgroundColor: "#f9f9f9",
            padding: "20px",
            borderRadius: "8px",
            maxWidth: "500px",
          }}>
            <div className="form-group">
              <label>Mật Khẩu Hiện Tại:</label>
              <input
                type="password"
                name="oldPassword"
                value={passwordData.oldPassword}
                onChange={handlePasswordChange}
                placeholder="Nhập mật khẩu hiện tại"
              />
            </div>

            <div className="form-group">
              <label>Mật Khẩu Mới:</label>
              <input
                type="password"
                name="newPassword"
                value={passwordData.newPassword}
                onChange={handlePasswordChange}
                placeholder="Nhập mật khẩu mới"
              />
              <small style={{ color: "#999" }}>Ít nhất 6 ký tự</small>
            </div>

            <div className="form-group">
              <label>Xác Nhận Mật Khẩu Mới:</label>
              <input
                type="password"
                name="confirmPassword"
                value={passwordData.confirmPassword}
                onChange={handlePasswordChange}
                placeholder="Nhập lại mật khẩu mới"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{ width: "100%" }}
            >
              {loading ? "⏳ Đang xử lý..." : "🔒 Đổi Mật Khẩu"}
            </button>
          </form>
        )}
      </div>

      {/* User Info Summary */}
      <div style={{
        backgroundColor: "#f0f4ff",
        padding: "20px",
        borderRadius: "8px",
        border: "2px solid #667eea",
        marginTop: "30px",
      }}>
        <h3 style={{ marginTop: 0, color: "#667eea" }}>📊 Thông Tin Tài Khoản</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
          <div>
            <strong>Tên:</strong> {formData.avatar} {formData.name}
          </div>
          <div>
            <strong>Email:</strong> {formData.email}
          </div>
          <div>
            <strong>Số ĐT:</strong> {formData.phone || "Chưa cập nhật"}
          </div>
          <div>
            <strong>Ngày sinh:</strong> {formData.birthDate || "Chưa cập nhật"}
          </div>
          <div>
            <strong>Giới tính:</strong> {formData.gender === "male" ? "Nam" : formData.gender === "female" ? "Nữ" : "Khác"}
          </div>
          <div>
            <strong>Địa chỉ:</strong> {formData.address || "Chưa cập nhật"}
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
