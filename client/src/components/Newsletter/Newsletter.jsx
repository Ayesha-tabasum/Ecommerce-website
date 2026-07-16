import React, { useState } from 'react'
import "./Newsletter.css"
import { toast } from 'react-toastify'

const Newsletter = () => {

  const [email,setEmail]=useState("");

  //handle change
  const handleChange=(e)=>{
    setEmail(e.target.value)
  }

//handle submit

const submitHandler=(e)=>{
  e.preventDefault();
  if(!email){
    toast.error("Please enter your email");
    return;
  }
  const emailRegex=/^[^\s@]+@[^\s@]+@[^\s@]+$/;
  if(!emailRegex.test(email)){
    toast.error("Please enter valid email")
    return;
  }
 toast.success("SUBSCRIBED SUCCESSFULLY");
 setEmail("");
}
  return (
    <section className='newsletter'>
      <div className="newsletter-content">
           <h2>Subscribe to Our Newsletter</h2>
      <p>Get updated about our products,offers and discounts</p>
      </div>
      

     <form onSubmit={submitHandler}>
      <input type="email" placeholder='Enter your email' value={email} onChange={handleChange}/>
      <button type='submit'>Subscribe</button>
     </form>

     
      </section>
  )
}

export default Newsletter