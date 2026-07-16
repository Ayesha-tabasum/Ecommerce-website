import {
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory
} from "../../services/categories";


import "./Category.css"
import React from 'react'

import { useState } from 'react'
import { useEffect } from 'react';
import { toast } from 'react-toastify';

const Categories = () => {
  const [category,setCategory]=useState([]);
  const [form,setForm]=useState({name: "",image: ""})
  const [editingId,setEditingId]=useState(null)
    const token=localStorage.getItem("token")
  //get category
  
       const fetchCategory=async () => {
        try {
           let res=await getCategory();
           console.log(res);
        setCategory(res.data)
        } catch (error) {
          console.log(error)
        }
       }
       useEffect(()=>{
           fetchCategory();
       },[])

  //------------------------handle change------------------//
  const handleChange=(e)=>{
    setForm({...form,[e.target.name]: e.target.value})
  }


  //---------------------submit handler
const submitHandler=async(e)=>{
  e.preventDefault();
  try {
    if(editingId){
        await updateCategory(form,editingId,token)
        toast.success("CATEGORY UPDATED SUCCESSFULLY")
}else{
  await createCategory(form,token)
   toast.success("CATEGORY Created SUCCESSFULLY")
}
        setForm({name: "",image: ""})
        setEditingId(null);
        fetchCategory();
  } catch (error) {
    toast.error(error.response?.data?.message|| "ERROR")
  }
   
}

  //------------------update category----------------------//

  const editCategory=(category)=>{
         setForm({name: category.name,image: category.image});
         setEditingId(category._id);
  }

  //------------------delete category---------------------//

  const removeCategory=async(id)=>{
    const confirmDelete = window.confirm("Are you sure you want to delete this category?");

    if (!confirmDelete) return;
    try {
       await deleteCategory(id,token);
        toast.success("Category deleted successfully");
        fetchCategory();
       }
       catch (error) {
       console.log(error)
    }
   
  }
  return (
   
    <section className='category-section'>
      <hr />
      <h2>SHOP B CATEGORY</h2>
       <div className="categories" >
        <form onSubmit={submitHandler}>
          <input type="text" name="name"  value={form.name} placeholder='Enter name' onChange={handleChange}/>
          <input type="text" name="image"  value={form.image} placeholder='Enter img url' onChange={handleChange}/>
          <button type="submit">{editingId? "Update category" : "Create new category"}</button>
        </form>
        <hr/>
        <div className='category'>
        {
          category.length>0  ? (
                  category.map((c)=>(
               <div  className="category-card" key={c._id}>
          <img src={c.image} alt={c.name}/>
          <h2>{c.name}</h2>
          <div className="btn">
                    <button  type="submit" onClick={()=>editCategory(c)}>EDIT</button>
          <button type="submit" onClick={()=>removeCategory(c._id)}>DELETE</button>
          </div>
          
          </div>
        )
          
        )
          )  : (
            <div className="no-category">
          <h4>NO CATEGORIES AVAILABLE</h4>
            </div>
            
          )
        
        }  
        </div> 
       </div>
    </section>
  )
}

export default Categories