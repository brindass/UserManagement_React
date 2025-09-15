import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const auth = useSelector((state) => state.auth);

  // Not logged in → send to login
  if (!auth.user) {
    return <Navigate to="/" replace />;
  }

  // Admin only route
  if (adminOnly && !auth.user.is_admin) {
    return <Navigate to="/home" replace />;
  }

  return children;
}
