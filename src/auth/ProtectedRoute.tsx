import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export const ProtectedRoute = ({
  children,
  role,
}: {
  children: JSX.Element;
  role?: "ADMIN";
}) => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" />;

  if (role && user.role !== role)
    return <h2 style={{ color: "red" }}>403 – Forbidden</h2>;

  return children;
};
