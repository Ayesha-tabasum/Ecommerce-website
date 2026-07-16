import React from 'react'
import { useAuth } from '../../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'
import "./Navbar.css"


const Navbar = () => {
    const {logout,user}=useAuth();
    const navigate=useNavigate();
    const handleLogout=()=>{
        logout();
        navigate("/auth/login")
    }
  return (
    <header className='navbar'>
      
   <Link to="/">Home</Link>
   <Link to="/product">Product</Link>
   {
    user ? (<>

     <Link to="/user/profile">Profile</Link>
   <Link to="/cart/getCart">Cart</Link>
   <Link to="/order/checkout">Checkout</Link>
   <button onClick={handleLogout}>Logout</button>
    </>         
     ) :(
        <>
          <Link to="/auth/register">Register</Link>
   <Link to="/auth/login">Login</Link>

        </>
)
   }
    </header>
  )
}

export default Navbar
