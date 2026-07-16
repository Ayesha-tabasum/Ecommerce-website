import api from "../api/axios";

export const addToCart=async (productId,quantity) => {
    let res=await api.post("/cart/addToCart",{productId,quantity});
    console.log(res);
    return res.data;
}

export const getCart=async()=>{
    let res=await api.get("/cart/getCart",getCart);
    return res.data;
}

export const updateCart=async (productId,quantity) => {
    return await api.put(`/cart/updateCart/${productId}`,{
        quantity,
    })
}