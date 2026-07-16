import api from "../api/axios";


//get ALL PRODUCT
export const getAllProducts=async(params)=>{
    const res=await api.get("/product/getProducts",{
         params,
    });
    console.log(res);
     return  res.data;
}

//get ONE PRODUCT
export const getOneProduct=async(id)=>{
    const res=await api.get(`/product/${id}`);
    console.log(res);
     return  res.data;
}

//search
export const search=async (params) => {
    const res=await api.get("/",{
        params,
    })
    return res.data;
}

