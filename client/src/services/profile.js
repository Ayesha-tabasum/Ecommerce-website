
import api from "../api/axios";

const getProfile=async (data) => {
    const res=await api.get("/user/profile",data);
    console.log(res.data);
    return res.data;
}

export default getProfile