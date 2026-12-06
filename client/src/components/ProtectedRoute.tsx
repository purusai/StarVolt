import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function ProtectedRoute({ role }: { role?: "owner" | "technician" }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="page-center">Loading your workspace…</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to={user.role === "owner" ? "/dashboard" : "/technician"} replace />;
  return <Outlet />;
}
