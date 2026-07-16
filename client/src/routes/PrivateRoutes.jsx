
import { useAuth } from "../context/AuthContext";
import { Navigate, Outlet } from "react-router-dom";
import Login from "../pages/Login/Login";
import Loader from "../components/Loader";

const PrivateRoutes = () => {
  const { user, loading } = useAuth();
  console.log("User:", user);
console.log("Loading:", loading);

  if (loading) return <Loader />;  
  return user ? <Outlet /> : <Navigate to="/auth/login" />;
}

export default PrivateRoutes
