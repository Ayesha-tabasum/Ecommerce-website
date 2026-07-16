
import api from "../api/axios";

//create category

export const  createCategory=async(data,token)=>{
    return await api.post("/category/createCategory",data,{
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    

}

//get category

export const  getCategory=async(data)=>{
    let res=await api.get("/category/getCategory",data);
    console.log(res.data)
    return res.data;

}

//update category

export const  updateCategory=async(data,id,token)=>{
    return await api.put(`/category/updateCategory/${id}`,data,{
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
   

}

//delete category

export const  deleteCategory=async(id,token)=>{
    return await api.delete(`/category/deleteCategory/${id}`,{
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    

}