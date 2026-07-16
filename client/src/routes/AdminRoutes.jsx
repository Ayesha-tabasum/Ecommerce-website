
import { useAuth } from "../context/AuthContext";
import { Navigate, Outlet } from "react-router-dom";
import Loader from "../components/Loader";

const AdminRoutes = () => {
    const {loading,user}=useAuth();
    if(loading){
        return <Loader/>
    }

    if (!user) {
    return <Navigate to="/login" replace />;
  }
    if(user.role!=="admin"){
        <Navigate to="/" replace/>
    }
  return (
    <Outlet/>
  )
}

export default AdminRoutes
