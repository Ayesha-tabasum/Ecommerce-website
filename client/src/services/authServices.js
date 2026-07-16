
import api from "../api/axios";


//login user
export const loginUser=async(data)=>{

    let response=await api.post("/auth/login",data);
    return response.data;
}

//register user

export const registerUser=async (data) => {
    const res=await api.post("/auth/register", data);
    return res.data;
}


//get current logged in user as page loads

export const getCurrentUser=async()=>{
    let response=await api.get("/auth/me");
      return response.data;
}
