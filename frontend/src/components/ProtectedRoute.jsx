import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, adminOnly = false }) {
  const { user, isAdmin } = useAuth();

  if (adminOnly) {
    if (!user) {
      return <Navigate to="/login" replace />;
    }
    if (!isAdmin) {
      return (
        <div className="container">
          <div style={{ textAlign: "center", marginTop: 50 }}>
            <h2>🚫 Truy cập bị từ chối</h2>
            <p style={{ color: "#666", marginTop: 20 }}>
              Chỉ admin mới có quyền truy cập trang này
            </p>
          </div>
        </div>
      );
    }
  }

  return children;
}

export default ProtectedRoute;
