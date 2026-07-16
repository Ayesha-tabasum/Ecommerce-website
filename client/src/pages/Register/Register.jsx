

import { useState } from "react"
import { registerUser } from "../../services/authServices"
import {useNavigate} from "react-router-dom"
import { toast} from "react-toastify"

import "./Register.css";


const Register = () => {

  const [form,setForm]=useState({name: "",email:"",password:""});
  const navigate=useNavigate();


  //handle change input
  const handleChange=(e)=>{
    setForm({ ...form,[e.target.name]: e.target.value } )
  }

  //handle submit of login
  const submitHandler=async (e) => {
    e.preventDefault();
    if(!form.name ||!form.email || !form.password){
      toast.error("ALL FIELDS REQUIRED"); 
      return;
    }
    try {
       
       let response=await registerUser(form);
       console.log(response);
      
       toast.success("USER REGISTERED SUCCESSFULLY ");
       navigate("/auth/login")
       
    } catch (error) {
      console.log(error);
       toast.error(error.response?.data?.message|| error.message)
    }
  }
  

  return (
    <div className="container">
      <div className="form">
           <form onSubmit={submitHandler} >
            <h1> REGISTER FORM </h1>
            <label htmlFor="name">Name :</label>
        <input type="text" placeholder="Name" name="name" value={form.name} onChange={handleChange}/>
         <label htmlFor="name">Email : </label>
        <input type="email" placeholder="Email" name="email" value={form.email} onChange={handleChange}/>
         <label htmlFor="name">Password: </label>
         <input type="password" placeholder="Password" name="password" value={form.password} onChange={handleChange}/>
         <button type="submit">REGISTER NOW</button>
      </form>
      </div>
      
      <div className="image">
            <img src="/imgs/background.svg" alt="img" />
      </div>
     
     
      
    </div>
  )
}


export default Register
