import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

function Navbar({ searchQuery, onSearch, cartCount }) {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    if (window.confirm("Bạn chắc chắn muốn đăng xuất?")) {
      logout();
      window.location.href = "/";
    }
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
        🎬 Galaxy Movie Studio 
      </Link>

      <div className="navbar-search">
        <input
          type="text"
          placeholder="🔍 Tìm phim..."
          value={searchQuery}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>

      <button 
        className="mobile-menu-btn"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        ☰
      </button>

      <div className={`navbar-links ${mobileMenuOpen ? "mobile-open" : ""}`}>
        <Link to="/cart" onClick={closeMobileMenu}>
          🛒 Giỏ vé {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>

        {user?.role === "admin" && (
          <Link to="/admin" onClick={closeMobileMenu} style={{ background: "rgba(255,0,0,0.1)", borderLeft: "3px solid #ff6b6b" }}>
            🔐 Admin
          </Link>
        )}

        {user ? (
          <>
            <Link to="/profile" onClick={closeMobileMenu} style={{ fontWeight: "bold", display: "inline-block", marginRight: 10 }}>👤 {user.name || user.email}</Link>
            <button
              onClick={() => {
                handleLogout();
                closeMobileMenu();
              }}
            >
              🚪 Đăng xuất
            </button>
          </>
        ) : (
          <>
            <Link to="/login" onClick={closeMobileMenu}>🔓 Đăng nhập</Link>
            <Link to="/register" onClick={closeMobileMenu}>📝 Đăng ký</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
