import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Restricts access to specific roles
 * @param {Array} roles - allowed roles
 * @param {JSX.Element} children - component to render if authorized
 */
function RoleProtectedRoute({ roles, children }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!roles.includes(user.role)) {
    // redirect unauthorized users
    return <Navigate to={`/${user.role}`} replace />;
  }

  return children;
}

export default RoleProtectedRoute;
