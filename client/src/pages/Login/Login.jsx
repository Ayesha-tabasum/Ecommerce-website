
import { useState } from "react"
import { useAuth } from "../../context/AuthContext"
import { loginUser } from "../../services/authServices"
import {useNavigate} from "react-router-dom"
import { toast} from "react-toastify"
import { Link } from "react-router-dom"
import Profile from "../Profile/Profile"
import "./Login.css"

const Login = () => {

  const [form,setForm]=useState({email:"",password:""});
  const navigate=useNavigate();
  const {login}=useAuth();


  //handle change input
  const handleChange=(e)=>{
    setForm({ ...form,[e.target.name]: e.target.value } )
  }

  //handle submit of login
  const submitHandler=async (e) => {
    e.preventDefault();
    if(!form.email || !form.password){
      toast.error("ALL FIELDS REQUIRED"); 
      return;
    }
    try {
      
       let response=await loginUser(form);
       const { user, token } = response.data;  
      
       console.log("Response:", response);
       localStorage.setItem("token",token);
       login(user);
       toast.success("USER LOGGED IN SUCCESSFULLY ");
      
       navigate("/profile")
    } catch (error) {
       toast.error(error.message)
    }
  }
  

  return (
    <div className="container">
      <div className="form">
               <form onSubmit={submitHandler}>
                <h1>WELCOME BACK</h1>
                <label htmlFor="email">Email</label>
        <input type="email" placeholder="Email" name="email" value={form.email} onChange={handleChange}/>
        <label htmlFor="password">Password</label>
         <input type="password" placeholder="Password" name="password" value={form.password} onChange={handleChange}/>
         <button type="submit">LOGIN NOW</button>
         <p>
          Don't have an account? <Link to="/auth/register">Create now</Link>
         </p>
      </form>
      </div>
       <div className="image">
            <img src="/imgs/background.svg" alt="img" />
      </div>
      
    </div>
  )
}


export default Login