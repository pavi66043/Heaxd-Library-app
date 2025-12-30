import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Books from "../pages/Books";
import Admin from "../pages/Admin";
import { ProtectedRoute } from "../auth/ProtectedRoute";

export default function RoutesConfig() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Books />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <ProtectedRoute role="ADMIN">
            <Admin />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
