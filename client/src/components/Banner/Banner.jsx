import React from 'react'
import { Link } from 'react-router-dom'


import "./Banner.css"
const Banner = () => {
  return (
    <section className='banner'>
    <h1>BIG SALE IS HERE!</h1>
    <p>
      Get Amazing Discounts on Your favorite products
    </p>
    <Link to={"/product"}>
    <button>SHOP NOW</button>
    </Link>
    
    </section>
  )
}

export default Banner