import { useState,useEffect } from 'react'
import React from 'react'
import { getCart } from '../../services/cart'
import { updateCart } from '../../services/cart'
import { Link } from 'react-router-dom'
import "./GetCart.css"



const GetCart = () => {
  const[cart,setCart]=useState([]);
  

     const handleIncrease = async (item) => {
  try {
    await updateCart(item.product._id,item.quantity+1);
    await fetchCart();
  } catch (err) {
    console.log(err);
  }
};


const handleDecrease=async (item) => {
   if (item.quantity === 1) return;
  try {
    await updateCart(item.product._id,item.quantity-1)
    await fetchCart()
  } catch (error) {
    console.log(error)
  }
}
  useEffect(()=>{
    fetchCart();
  },[]);

  const fetchCart=async()=>{
    try {
         const res=await getCart();
    console.log(res);
    
    setCart(res.data.items)
    } catch (error) {
        console.log(error)
    }
   
  }
 return (
  <section className="cart-section">
    <h1>MY CART</h1>

    {cart.length === 0 ? (
      <h2>YOUR CART IS EMPTY</h2>
    ) : (
      <div className="cart-container">
        {cart.map((item) => {

          console.log("Item:", item);
          console.log("Product:", item.product);
          console.log("Images:", item.product?.images);

          return (
            <div className="cart-card" key={item._id}>

              <div className="product-img">
                <img
                  src={item.product.images?.[0]}
                  alt={item.product?.title}
                />
              </div>

              <div className="product-info">
                <h3>{item.product?.title}</h3>
                <p>{item.product?.description}</p>
                <p>Rs: {item.product?.price}</p>
              </div>

              <div className="cart-quantity">
                <button  onClick={()=>handleIncrease(item)}>+</button>
                <p>{item.quantity}</p>
                <button onClick={()=>handleDecrease(item)}>-</button>
              </div>

              <div className="cart-total">
                Rs: {item.product?.price * item.quantity}
              </div>

              <div className="remove-btn">
                <button>Remove</button>
              </div>

            </div>
          );
        })}

        <div className="cart-summary">
          <h2>
            Total: Rs{" "}
            {cart.reduce((total, item) => {
              return total + item.product.price * item.quantity;
            }, 0)}
          </h2>
        </div>


      <Link to="/order/checkout">
          <button className="checkout-btn">
          Proceed To Checkout
        </button>
        </Link>
       
      </div>
    )}
  </section>
);
}

export default GetCart