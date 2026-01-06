import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    // LOGIN PAGE NAHI HAI → HOME PE REDIRECT
    return <Navigate to="/" replace />;
  }

  return children;
}
