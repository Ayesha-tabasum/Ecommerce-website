
import api from "../api/axios";

export const checkout=async (data) => {
    const res=await api.post("/order/checkout",data)
    return res.data;
}