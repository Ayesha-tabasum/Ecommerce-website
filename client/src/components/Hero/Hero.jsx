
import "./Hero.css"
import React from 'react'

const Hero = () => {
  return (
    <section className="hero-section">
        <div className="hero-content">
               <h1>DISCOVER Your Next Favorite Product</h1>
               <p>
                Shop the latest collections with amazing deals,fast delivery and trusted quality
               </p>
               <button >SHOP NOW</button>
        </div>
        <div className="hero-img">
           <img src="/imgs/hero-section img.png" alt="img" />
        </div>
    </section>
  )
}

export default Hero