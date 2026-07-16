import React from "react";
import "./Footer.css"
import {FaFacebook,FaInstagram, FaLinkedin ,FaTwitter} from "react-icons/fa"

const Footer = () => {
  return (
    
    <section>
      <hr/>
      <footer >
        <div className="footer">
             <div className="footer-1">
        <h2>ShopEase</h2>
        <p>Your trusted online store for quality products with a smooth shopping experience</p>
       
      </div>


      <div className="footer-2">
        <h2>Quick Links</h2>
        <a href="/">Home</a>
        <a href="/product">Shop</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </div>

      <div className="footer-3">
        <h2>Support</h2>
          <a href="/">FAQ</a>
        <a href="#">Shipping policy</a>
        <a href="#">Return policy</a>
        <a href="#">Privacy policy</a>
      </div>

      <div className="footer-4">
        <h2>LINKS</h2>
            <a href="#"><FaFacebook/> </a>
        <a href="#"> <FaInstagram/></a>
        <a href="#"> <FaLinkedin/></a>
      <a href="#"> <FaTwitter/></a>


      </div>
        </div>
      <div className="footer-bottom">
        <p>@2026 ShopEase.All rights reserved</p>
      </div>
    </footer>
    </section>
  );
};

export default Footer;
