import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function PublicRoute({ children }) {
  const { user } = useContext(AuthContext);

  // If already logged in → dashboard
  return user ? <Navigate to="/dashboard" /> : children;
}
