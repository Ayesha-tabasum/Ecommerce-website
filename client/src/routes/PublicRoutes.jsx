
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";



const PublicRoutes = () => {
    const {user,loading}=useAuth();
    if(loading){
        return <Loader/>
    }
    if(user){
        return <Navigate to="/profile" replace/>
    }
  return <Outlet/>
}

export default PublicRoutes

