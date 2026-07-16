
import { createContext, useContext, useEffect, useState  } from "react";
import { getCurrentUser } from "../services/authServices";
import { Navigate } from "react-router-dom";
 
//create authentication context
const authContext=createContext();

export const AuthProvider = ({children}) => {

    const [user,setUser]=useState(null);
    const [loading,setLoading]=useState(true);

    //login user 
    const login=(userData)=>{
        setUser(userData);
    }

    //logout user
     const logout=()=>{
        setUser(null);
        localStorage.removeItem("token");
       
    }

    //get current user
    useEffect(()=>{
     
       const getUser = async () => {
  try {
    setLoading(true);

    let res = await getCurrentUser();
    console.log("ME API:", res);

    setUser(res.data.user);
  } catch (err) {
    console.log("ME API ERROR:", err.response?.data || err);
    setUser(null);
  } finally {
    setLoading(false);
  }
};
        getUser();

    },[])
  return (
    <authContext.Provider value={{user,setUser,login,logout,loading,setLoading}}>{children}</authContext.Provider>
  )
}

export const useAuth=()=>{
    return useContext(authContext)
}

