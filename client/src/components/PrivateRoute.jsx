import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import Skeleton from "./ui/Skeleton.jsx";

export default function PrivateRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl space-y-4 px-4 py-16">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-48 w-full rounded-xl" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}
