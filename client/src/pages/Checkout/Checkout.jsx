import React from 'react'
import { checkout } from '../../services/checkout'
import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
import "./Checkout.css"

const Checkout = () => {
  const [form,setForm]=useState(({
        name:"",
        Address:"",
        City:"",
        phoneNumber:"",
        paymentMethod:"COD"
    }));

  {/* ----------------handle change----------------*/ }
  const handleChange=(e)=>{
   setForm({...form,[e.target.name] : e.target.value})
}

{/*------------------FORM SUBMIT SITUATION ---------- */}
const submitHandler=async (e) => {
  try{
    const res=await checkout(form);
    toast.success(res.message)
  }catch(error){
    toast.error(error.response?.data?.message)
  }
 
}
  return (
    <section className='checkout-box'>
     
      <div className="checkout-container">
        <div className="checkout-left">
            <h2>Checkout</h2>
          <form className="checkout-form" onSubmit={submitHandler}>
          <input type="text" name="name" placeholder='Enter name' onChange={handleChange}/>
          <textarea type="text" name="address" placeholder='Enter address' onChange={handleChange}/>
          <input type="text" name="city" placeholder='Enter name' onChange={handleChange}/>
          <input type="text" name="phone number" placeholder='Enter phone number' onChange={handleChange}/>
         <select name="payment-method"  onChange={handleChange}>
          <option value="COD">PAYMENT ON DELIVERY</option>
          <option value="Card">CARD</option>
         </select>
       <button type='submit' className='checkout-btn'>PLACE ORDER</button>
         </form>
        </div>
        

        <div className="checkout-right">
          <img src="/imgs/background.svg" alt="img" />
        </div>
      </div>
        
        
      </section>

  )
}

export default Checkout